type ProductCardProps = {
  name: string;
  price: number;
  category?: string;
  description?: string;
  isAvailable?: boolean;
};

export default function ProductCard({
  name,
  price,
  category = "Художественная литература",
  description = "Издание из зимнего фонда библиотеки",
  isAvailable = true,
}: ProductCardProps) {
  return (
    <article
      style={{
        padding: "18px 20px",
        borderRadius: "16px",
        background: "linear-gradient(135deg, #f8fcff 0%, #eef6ff 100%)",
        border: "1.5px solid #c6e2fb",
        boxShadow: "0 6px 18px rgba(22, 50, 79, 0.06)",
        textAlign: "left",
        marginBottom: "14px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          marginBottom: "8px",
        }}
      >
        <h2
          style={{
            fontSize: "1.2rem",
            fontWeight: 700,
            color: "#0f2c4c",
            margin: 0,
          }}
        >
          📖 {name}
        </h2>

        <span
          style={{
            padding: "4px 12px",
            borderRadius: "999px",
            fontSize: "0.82rem",
            fontWeight: 600,
            background: isAvailable ? "#e6f7ef" : "#fdecea",
            color: isAvailable ? "#1b7a4c" : "#b51717",
            border: `1px solid ${isAvailable ? "#a7e3c5" : "#f5c2c0"}`,
            whiteSpace: "nowrap",
          }}
        >
          {isAvailable ? "❄️ В наличии" : "⏳ Выдана"}
        </span>
      </div>

      <p
        style={{
          fontSize: "0.88rem",
          fontWeight: 600,
          color: "#1d5fa7",
          marginBottom: "6px",
        }}
      >
        🏷️ Жанр: {category}
      </p>

      <p
        style={{
          fontSize: "0.95rem",
          color: "#3b5875",
          lineHeight: 1.5,
          marginBottom: "12px",
        }}
      >
        {description}
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: "10px",
          borderTop: "1px dashed #c5dff7",
        }}
      >
        <p
          style={{
            fontSize: "1.05rem",
            fontWeight: 700,
            color: "#0f2c4c",
            margin: 0,
          }}
        >
          Цена: {price} BYN
        </p>

        <button
          type="button"
          disabled={!isAvailable}
          style={{
            padding: "8px 16px",
            borderRadius: "10px",
            border: "none",
            fontWeight: 600,
            fontSize: "0.9rem",
            cursor: isAvailable ? "pointer" : "not-allowed",
            background: isAvailable
              ? "linear-gradient(135deg, #d62828, #b51717)"
              : "#cbd5e1",
            color: isAvailable ? "#ffffff" : "#64748b",
            boxShadow: isAvailable
              ? "0 4px 12px rgba(214, 40, 40, 0.25)"
              : "none",
          }}
        >
          {isAvailable ? "🎁 Забронировать" : "Недоступно"}
        </button>
      </div>
    </article>
  );
}