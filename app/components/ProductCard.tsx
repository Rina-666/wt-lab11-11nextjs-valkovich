"use client";

import Link from "next/link";
import { useState } from "react";

export type ProductCardProps = {
    id: number;
    name: string;
    price: number;
    category: string;
    description: string;
    isAvailable: boolean;
};

export default function ProductCard({
    id,
    name,
    price,
    category,
    description,
    isAvailable,
}: ProductCardProps) {
    const [booked, setBooked] = useState(false);

    return (
        <article
            style={{
                padding: "18px 20px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, #f8fcff 0%, #eef6ff 100%)",
                border: "1.5px solid #c6e2fb",
                boxShadow: "0 6px 18px rgba(22, 50, 79, 0.06)",
                marginBottom: "14px",
                textAlign: "left",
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
                        background: isAvailable ? "#e6f7ef" : "#fff0eb",
                        color: isAvailable ? "#1b7a4b" : "#b54117",
                        border: isAvailable ? "1px solid #a7e3c5" : "1px solid #f7c2ae",
                        whiteSpace: "nowrap",
                    }}
                >
                    {isAvailable ? "❄️ В наличии" : "⏳ Выдана"}
                </span>
            </div>

            <div
                style={{
                    fontSize: "0.88rem",
                    fontWeight: 600,
                    color: "#1d5fa7",
                    marginBottom: "6px",
                }}
            >
                🏷️ Жанр: {category}
            </div>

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
                    gap: "12px",
                    flexWrap: "wrap",
                    paddingTop: "10px",
                    borderTop: "1px dashed #c5dff7",
                }}
            >
                <span
                    style={{
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        color: "#16324f",
                    }}
                >
                    Цена: {price} BYN
                </span>

                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <Link
                        href={`/products/${id}`}
                        style={{
                            padding: "8px 14px",
                            borderRadius: "10px",
                            background: "#ffffff",
                            color: "#16324f",
                            textDecoration: "none",
                            fontSize: "0.9rem",
                            fontWeight: 600,
                            border: "1.5px solid #b6d8f7",
                        }}
                    >
                        🔍 Подробнее
                    </Link>

                    <button
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => setBooked(true)}
                        style={{
                            padding: "8px 16px",
                            borderRadius: "10px",
                            border: "none",
                            fontWeight: 600,
                            fontSize: "0.9rem",
                            cursor: isAvailable ? "pointer" : "not-allowed",
                            background: !isAvailable
                                ? "#d6e2ec"
                                : booked
                                    ? "#2a9d8f"
                                    : "linear-gradient(135deg, #d62828, #b51717)",
                            color: !isAvailable ? "#6c859e" : "#ffffff",
                        }}
                    >
                        {!isAvailable ? "Недоступно" : booked ? "✓ Забронировано" : "🎄 Забронировать"}
                    </button>
                </div>
            </div>
        </article>
    );
}