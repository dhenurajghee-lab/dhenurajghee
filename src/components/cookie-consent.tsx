import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";

import { needsAnswer, onConsentChange, readChoice, saveChoices } from "@/lib/consent";

type ConsentMode = "notice" | "settings";

export function CookieSettingsTrigger() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>
      Cookie settings
    </button>
  );
}

export function CookieConsent() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<ConsentMode>("notice");
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);
  const [globalPrivacyControl, setGlobalPrivacyControl] = useState(false);
  const policyPanelRef = useRef<HTMLElement | null>(null);
  const isPolicyPage = pathname === "/privacy";

  useEffect(() => {
    let active = true;

    const syncConsent = () => {
      setAnalyticsAllowed(readChoice("analytics") === "granted");
      void needsAnswer(["analytics"]).then((required) => {
        if (active && !required) setIsOpen(false);
      });
    };

    const openSettings = () => {
      setMode("settings");
      setAnalyticsAllowed(readChoice("analytics") === "granted");
      setGlobalPrivacyControl(
        (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
      );
      setIsOpen(true);
    };

    setGlobalPrivacyControl(
      (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true,
    );
    setAnalyticsAllowed(readChoice("analytics") === "granted");
    void needsAnswer(["analytics"]).then((required) => {
      if (active) setIsOpen(required);
    });

    const unsubscribe = onConsentChange(syncConsent);
    window.addEventListener("open-cookie-settings", openSettings);
    return () => {
      active = false;
      unsubscribe();
      window.removeEventListener("open-cookie-settings", openSettings);
    };
  }, [pathname]);

  useEffect(() => {
    const panel = policyPanelRef.current;
    if (!isOpen || !isPolicyPage || !panel) return;

    const updateBottomSpace = () => {
      document.documentElement.style.setProperty(
        "--consent-panel-space",
        `${panel.getBoundingClientRect().height + 32}px`,
      );
    };

    updateBottomSpace();
    const observer = new ResizeObserver(updateBottomSpace);
    observer.observe(panel);
    return () => {
      observer.disconnect();
      document.documentElement.style.removeProperty("--consent-panel-space");
    };
  }, [isOpen, isPolicyPage, mode]);

  function decide(choice: "granted" | "denied") {
    saveChoices({ analytics: choice });
    setAnalyticsAllowed(choice === "granted");
    setIsOpen(false);
    setMode("notice");
  }

  function saveSettings() {
    saveChoices({
      analytics: globalPrivacyControl ? "denied" : analyticsAllowed ? "granted" : "denied",
    });
    setIsOpen(false);
    setMode("notice");
  }

  const panel = (
    <div className="consent-panel__inner">
      {mode === "notice" ? (
        <>
          <div className="consent-copy">
            <p className="eyebrow eyebrow--small">Your privacy matters</p>
            <h2>Help us make this site better</h2>
            <p>
              We count visits without identifying you. If you accept, we also measure clicks. This
              helps us improve the site.
            </p>
            <Link to="/privacy" className="consent-policy-link">
              Read our privacy policy
            </Link>
          </div>
          <div className="consent-actions">
            <div className="consent-actions__choices">
              <button
                className="button consent-choice"
                type="button"
                onClick={() => decide("denied")}
              >
                Reject all
              </button>
              <button
                className="button consent-choice"
                type="button"
                onClick={() => decide("granted")}
              >
                Accept all
              </button>
            </div>
            <button
              className="consent-settings-link"
              type="button"
              onClick={() => {
                setAnalyticsAllowed(readChoice("analytics") === "granted");
                setMode("settings");
              }}
            >
              Cookie settings
            </button>
          </div>
        </>
      ) : (
        <div className="consent-settings">
          <p className="eyebrow eyebrow--small">Your privacy matters</p>
          <h2>Cookie settings</h2>
          <p className="consent-settings__intro">
            Choose whether analytics can help us understand visits and clicks on this site.
          </p>
          {globalPrivacyControl && (
            <p className="consent-gpc-note">
              Your browser’s privacy signal applies. Analytics is off and cannot be enabled here.
            </p>
          )}
          <div className="consent-setting-row">
            <div>
              <strong>Necessary</strong>
              <p>Required for the site and your privacy choice to work.</p>
            </div>
            <span className="consent-always-on">Always on</span>
          </div>
          <label className="consent-setting-row consent-setting-row--toggle">
            <span>
              <strong>Analytics, provided by Lovable</strong>
              <small>
                Measures visits and, if enabled, clicks. Google Analytics loads only if Dhanuj Raj
                adds its measurement ID.
              </small>
            </span>
            <input
              aria-label="Analytics"
              role="switch"
              type="checkbox"
              checked={globalPrivacyControl ? false : analyticsAllowed}
              disabled={globalPrivacyControl}
              onChange={(event) => setAnalyticsAllowed(event.currentTarget.checked)}
            />
          </label>
          <div className="consent-settings__actions">
            <button
              className="button button-outline"
              type="button"
              onClick={() => setMode("notice")}
            >
              Back
            </button>
            <button className="button button-primary" type="button" onClick={saveSettings}>
              Save choices
            </button>
          </div>
        </div>
      )}
    </div>
  );

  if (!isOpen) return null;

  if (isPolicyPage) {
    return (
      <section
        ref={policyPanelRef}
        className="consent-panel consent-panel--policy"
        aria-label="Cookie consent choices"
      >
        {panel}
      </section>
    );
  }

  return (
    <Dialog.Root open={isOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="consent-backdrop" />
        <Dialog.Content
          className="consent-panel consent-dialog"
          onEscapeKeyDown={(event) => event.preventDefault()}
          onPointerDownOutside={(event) => event.preventDefault()}
        >
          <Dialog.Title className="sr-only">Cookie consent choices</Dialog.Title>
          <Dialog.Description className="sr-only">
            Choose whether optional analytics can measure visits and clicks.
          </Dialog.Description>
          {panel}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
