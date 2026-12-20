import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { orderMessage, priceFor, whatsappUrl } from "@/data/store";
import type { Product } from "@/lib/cms-types";
import { useSiteContent } from "@/lib/cms-context";
import { ProductIllustration } from "@/components/product-illustration";
import { WhatsAppIcon } from "@/components/brand";

export function ProductCard({ product }: { product: Product }) {
  const { content } = useSiteContent();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");

  return (
    <article className="product-card">
      <ProductIllustration kind={product.id} src={product.image} alt={product.name} />
      <div className="product-card__body">
        <div className="product-card__heading">
          <div>
            <span className="eyebrow eyebrow--small">{product.category}</span>
            <h3>{product.name}</h3>
          </div>
          <ArrowUpRight aria-hidden="true" className="product-card__arrow" size={19} />
        </div>
        <p className="product-card__description">{product.description}</p>
        <div className="product-card__options">
          <span className="option-label">Choose a size</span>
          <div className="size-options" role="group" aria-label={`${product.name} sizes`}>
            {product.sizes.map((size) => (
              <button
                className={`size-option${selectedSize === size ? " is-selected" : ""}`}
                type="button"
                key={size}
                aria-pressed={selectedSize === size}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
        <div className="product-card__buy-row">
          <span className="product-price">{priceFor(product, selectedSize)}</span>
          <a
            className="button button-whatsapp product-order-button"
            href={whatsappUrl(
              orderMessage(product.name, selectedSize, content.store.name),
              content.store.whatsappNumber
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="button-whatsapp__icon" />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
