import Link from "next/link";

const garlandColors = [
  "#e63946",
  "#f4a261",
  "#2a9d8f",
  "#3a86ff",
  "#e63946",
  "#f4a261",
  "#2a9d8f",
  "#3a86ff",
];

export default function ContactsPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 16px",
        position: "relative",
      }}
    >
      <span
        className="snowflake"
        aria-hidden="true"
        style={{ left: "14%", fontSize: "19px", animationDuration: "11.5s", animationDelay: "0s" }}
      >
        ❄
      </span>
      <span
        className="snowflake"
        aria-hidden="true"
        style={{ left: "52%", fontSize: "16px", animationDuration: "13s", animationDelay: "2s" }}
      >
        ❄
      </span>
      <span
        className="snowflake"
        aria-hidden="true"
        style={{ left: "85%", fontSize: "21px", animationDuration: "10.8s", animationDelay: "1.2s" }}
      >
        ❄
      </span>

      <main
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: "680px",
          width: "100%",
          background: "rgba(255, 255, 255, 0.86)",
          backdropFilter: "blur(12px)",
          borderRadius: "24px",
          border: "2px solid #ffffff",
          boxShadow: "0 20px 50px rgba(30, 90, 150, 0.14)",
          padding: "40px 36px",
          textAlign: "center",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "14px",
            marginBottom: "22px",
          }}
        >
          {garlandColors.map((color, idx) => (
            <span
              key={idx}
              className="garland-dot"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 10px ${color}`,
                animationDelay: `${idx * 0.22}s`,
              }}
            />
          ))}
        </div>

        <div
          style={{
            display: "inline-block",
            padding: "6px 16px",
            borderRadius: "999px",
            background: "linear-gradient(135deg, #e3f2fd, #f3e5f5)",
            border: "1px solid #bbdefb",
            color: "#1e5f99",
            fontSize: "14px",
            fontWeight: 600,
            marginBottom: "18px",
          }}
        >
          🏛️ Дополнительный маршрут • /contacts ✨
        </div>

        <h1
          style={{
            fontSize: "2.2rem",
            fontWeight: 800,
            color: "#0f2c4c",
            marginBottom: "16px",
          }}
        >
          ❄️ Контакты библиотеки ❄️
        </h1>

        <div
          style={{
            textAlign: "left",
            background: "#f7fbff",
            border: "1px solid #cce4fa",
            borderRadius: "16px",
            padding: "20px",
            marginBottom: "26px",
            color: "#16324f",
            lineHeight: 1.65,
          }}
        >
          <p style={{ marginBottom: "10px" }}>
            <strong>📍 Адрес:</strong> ул. Зимняя, д. 12, читальный зал № 2
          </p>
          <p style={{ marginBottom: "10px" }}>
            <strong>🕒 Режим работы:</strong> Пн–Пт 09:00–20:00, Сб 10:00–18:00
          </p>
          <p style={{ marginBottom: "10px" }}>
            <strong>✉️ Электронная почта:</strong> winter-library@example.by
          </p>
          <p style={{ margin: 0 }}>
            <strong>📚 Информация:</strong> Бронирование книг из зимнего каталога доступно по читательскому билету.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "14px",
            flexWrap: "wrap",
          }}
        >
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "11px 22px",
              borderRadius: "14px",
              background: "#ffffff",
              color: "#16324f",
              textDecoration: "none",
              fontWeight: 600,
              border: "1.5px solid #b6d8f7",
              boxShadow: "0 4px 14px rgba(22, 50, 79, 0.08)",
            }}
          >
            ❄️ На главную
          </Link>

          <Link
            href="/products"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "11px 22px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #d62828, #b51717)",
              color: "#ffffff",
              textDecoration: "none",
              fontWeight: 600,
              boxShadow: "0 6px 18px rgba(214, 40, 40, 0.28)",
            }}
          >
            🎁 К каталогу книг
          </Link>
        </div>
      </main>
    </div>
  );
}