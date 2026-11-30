import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  isAvailable: boolean;
};

type PageProps = {
  params: Promise<{ id: string }>;
};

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

async function getProductById(id: string): Promise<Product | null> {
  const h = await headers();
  const host = h.get("host") || "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";

  const response = await fetch(`${protocol}://${host}/api/products`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Не удалось загрузить данные книги");
  }

  const products: Product[] = await response.json();
  const numericId = Number(id);

  if (!Number.isInteger(numericId)) {
    return null;
  }

  return products.find((item) => item.id === numericId) ?? null;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const book = await getProductById(id);

  if (!book) {
    notFound();
  }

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
        style={{ left: "12%", fontSize: "19px", animationDuration: "11.5s", animationDelay: "0s" }}
      >
        ❄
      </span>
      <span
        className="snowflake"
        aria-hidden="true"
        style={{ left: "50%", fontSize: "16px", animationDuration: "13s", animationDelay: "2.2s" }}
      >
        ❄
      </span>
      <span
        className="snowflake"
        aria-hidden="true"
        style={{ left: "86%", fontSize: "21px", animationDuration: "10.8s", animationDelay: "1.1s" }}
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
          📖 Карточка издания • ID #{book.id} ✨
        </div>

        <h1
          style={{
            fontSize: "2.1rem",
            fontWeight: 800,
            color: "#0f2c4c",
            marginBottom: "18px",
          }}
        >
          {book.name}
        </h1>

        <div
          style={{
            textAlign: "left",
            background: "#f7fbff",
            border: "1.5px solid #c6e2fb",
            borderRadius: "16px",
            padding: "20px",
            marginBottom: "26px",
            color: "#16324f",
          }}
        >
          <p style={{ marginBottom: "10px", fontWeight: 600, color: "#1d5fa7" }}>
            🏷️ Жанр: {book.category}
          </p>
          <p style={{ marginBottom: "12px", color: "#3b5875", lineHeight: 1.6 }}>
            {book.description}
          </p>
          <p style={{ marginBottom: "10px", fontWeight: 700, fontSize: "1.1rem" }}>
            Стоимость: {book.price} BYN
          </p>
          <p style={{ margin: 0, fontWeight: 600 }}>
            Статус: {book.isAvailable ? "❄️ В наличии" : "⏳ Выдана"}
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
            href="/products"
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
            ← Назад к списку книг
          </Link>

          <Link
            href="/"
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
            ❄️ На главную
          </Link>
        </div>
      </main>
    </div>
  );
}import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  isAvailable: boolean;
};

type PageProps = {
  params: Promise<{ id: string }>;
};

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

async function getProductById(id: string): Promise<Product | null> {
  const h = await headers();
  const host = h.get("host") || "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";

  const response = await fetch(`${protocol}://${host}/api/products`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Не удалось загрузить данные книги");
  }

  const products: Product[] = await response.json();
  const numericId = Number(id);

  if (!Number.isInteger(numericId)) {
    return null;
  }

  return products.find((item) => item.id === numericId) ?? null;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const book = await getProductById(id);

  if (!book) {
    notFound();
  }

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
        style={{ left: "12%", fontSize: "19px", animationDuration: "11.5s", animationDelay: "0s" }}
      >
        ❄
      </span>
      <span
        className="snowflake"
        aria-hidden="true"
        style={{ left: "50%", fontSize: "16px", animationDuration: "13s", animationDelay: "2.2s" }}
      >
        ❄
      </span>
      <span
        className="snowflake"
        aria-hidden="true"
        style={{ left: "86%", fontSize: "21px", animationDuration: "10.8s", animationDelay: "1.1s" }}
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
          📖 Карточка издания • ID #{book.id} ✨
        </div>

        <h1
          style={{
            fontSize: "2.1rem",
            fontWeight: 800,
            color: "#0f2c4c",
            marginBottom: "18px",
          }}
        >
          {book.name}
        </h1>

        <div
          style={{
            textAlign: "left",
            background: "#f7fbff",
            border: "1.5px solid #c6e2fb",
            borderRadius: "16px",
            padding: "20px",
            marginBottom: "26px",
            color: "#16324f",
          }}
        >
          <p style={{ marginBottom: "10px", fontWeight: 600, color: "#1d5fa7" }}>
            🏷️ Жанр: {book.category}
          </p>
          <p style={{ marginBottom: "12px", color: "#3b5875", lineHeight: 1.6 }}>
            {book.description}
          </p>
          <p style={{ marginBottom: "10px", fontWeight: 700, fontSize: "1.1rem" }}>
            Стоимость: {book.price} BYN
          </p>
          <p style={{ margin: 0, fontWeight: 600 }}>
            Статус: {book.isAvailable ? "❄️ В наличии" : "⏳ Выдана"}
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
            href="/products"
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
            ← Назад к списку книг
          </Link>

          <Link
            href="/"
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
            ❄️ На главную
          </Link>
        </div>
      </main>
    </div>
  );
}