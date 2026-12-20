import { describe, expect, it } from "vitest";

import { PRODUCTS, orderMessage, priceFor, whatsappUrl } from "@/data/store";

describe("Dhenuraj Organic product ordering", () => {
  it("keeps the A2 Gir Cow Ghee packs and package sizes editable in one place", () => {
    expect(PRODUCTS.map((product) => [product.name, product.sizes])).toEqual([
      ["Dhenuraj A2 Gir Cow Ghee", ["500 ml", "1 L"]],
      ["A2 Gir Cow Ghee — Farm Fresh Batch", ["500 ml", "1 L"]],
      ["A2 Gir Cow Ghee — Certified Family Pack", ["1 L", "2 L"]],
    ]);
  });

  it("prefills every product and selected size in its WhatsApp order message", () => {
    for (const product of PRODUCTS) {
      for (const size of product.sizes) {
        const message = orderMessage(product.name, size);
        const url = new URL(whatsappUrl(message));

        expect(url.hostname).toBe("wa.me");
        expect(url.searchParams.get("text")).toBe(message);
        expect(message).toContain(`${product.name} (${size})`);
        expect(message).toContain("Please share price and delivery details.");
      }
    }
  });

  it("shows price on WhatsApp until a real price is supplied", () => {
    const ghee = PRODUCTS[0];
    expect(ghee).toBeDefined();
    if (ghee) expect(priceFor(ghee, "500 ml")).toBe("Price shared on WhatsApp");
  });
});
