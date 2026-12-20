import a2Ghee500mlClaypot from "@/assets/original/a2-ghee-500ml-claypot.jpeg";

type ProductIllustrationProps = {
  kind: string;
  src?: string;
  alt?: string;
  compact?: boolean;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

export function ProductIllustration({
  kind,
  src,
  alt = "",
  compact = false,
  loading = "lazy",
  fetchPriority = "auto",
}: ProductIllustrationProps) {
  const imageSrc = src || a2Ghee500mlClaypot;

  return (
    <div
      className={`product-art product-art--photo product-art--${kind}${compact ? " product-art--compact" : ""}`}
      aria-hidden={alt === ""}
    >
      <img
        className="product-art__photo"
        src={imageSrc}
        alt={alt}
        width={1024}
        height={1024}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
      />
    </div>
  );
}
