type ProductCardProps = {
  name: string;
  price: string;
  image?: string;
  description?: string;
};

export default function ProductCard({
  name,
  price,
  image,
  description,
}: ProductCardProps) {
  return (
    <article
      style={{
        background: "#ffffff",
        border: "1px solid #e5eae5",
        borderRadius: "12px",
        overflow: "hidden",
        padding: "16px",
      }}
    >
      <div
        style={{
          height: "180px",
          background: "#edf4ee",
          borderRadius: "8px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {image ? (
          <img
            src={image}
            alt={name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <span style={{ color: "#687368" }}>Image du produit</span>
        )}
      </div>

      <h3 style={{ marginBottom: "8px" }}>{name}</h3>

      {description && (
        <p style={{ color: "#687368", fontSize: "14px" }}>
          {description}
        </p>
      )}

      <p style={{ color: "#168447", fontWeight: "800", fontSize: "18px" }}>
        {price}
      </p>
    </article>
  );
}
