import dhenurajLogo from "@/assets/original/dhenuraj-logo.jpeg";

export function BrandMark() {
  return (
    <img
      src={dhenurajLogo}
      alt="Dhenuraj Organic logo"
      className="brand-mark brand-mark--logo"
      width={48}
      height={48}
    />
  );
}

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      aria-hidden="true"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.5l6.3-1.6A12.7 12.7 0 1 0 16 3.2Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M12.1 10.1c.3-.6.7-.7 1.1-.7h.8c.2 0 .5.1.6.5l1 2.4c.1.3.1.5-.1.8l-.8 1c-.2.2-.3.4-.1.7.3.6 1.1 1.7 2.1 2.5 1.1.9 2 1.2 2.6 1.4.3.1.5 0 .7-.2l1-1.2c.2-.3.5-.3.8-.2l2.2 1c.3.1.5.3.5.5 0 .3-.2 1.5-1.1 2.1-.8.6-1.7.8-2.7.6-1-.2-2.4-.8-4-1.8-2.4-1.5-4-3.8-4.4-4.4-.4-.7-1.1-1.9-1.1-3.2 0-1.2.6-1.9.9-2.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
