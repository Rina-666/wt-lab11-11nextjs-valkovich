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

export default function About() {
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
            {/* Декоративные снежинки по углам */}
            <span
                className="snowflake"
                aria-hidden="true"
                style={{ left: "10%", fontSize: "20px", animationDuration: "12s", animationDelay: "0s" }}
            >
                ❄
            </span>
            <span
                className="snowflake"
                aria-hidden="true"
                style={{ left: "45%", fontSize: "16px", animationDuration: "10.5s", animationDelay: "2s" }}
            >
                ❄
            </span>
            <span
                className="snowflake"
                aria-hidden="true"
                style={{ left: "82%", fontSize: "22px", animationDuration: "14s", animationDelay: "1s" }}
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
                {/* Новогодняя гирлянда */}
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

                {/* Бейдж маршрута */}
                <div
                    style={{
                        display: "inline-block",
                        padding: "6px 16px",
                        borderRadius: "999px",
                        background: "linear-gradient(135deg, #e3f2fd, #e8f5e9)",
                        border: "1px solid #b6d8f7",
                        color: "#1e5f99",
                        fontSize: "14px",
                        fontWeight: 600,
                        marginBottom: "18px",
                    }}
                >
                    ⛄ Маршрут App Router • /about ✨
                </div>

                {/* Заголовок и тексты из методички */}
                <h1
                    style={{
                        fontSize: "2.2rem",
                        fontWeight: 800,
                        color: "#0f2c4c",
                        marginBottom: "16px",
                    }}
                >
                    🎄 О приложении 🎄
                </h1>

                <p
                    style={{
                        fontSize: "1.12rem",
                        fontWeight: 600,
                        color: "#1d5fa7",
                        lineHeight: 1.6,
                        marginBottom: "12px",
                    }}
                >
                    Это учебное приложение по дисциплине «Web-технологии».
                </p>

                <p
                    style={{
                        fontSize: "1.05rem",
                        color: "#3b5875",
                        lineHeight: 1.65,
                        maxWidth: "520px",
                        margin: "0 auto 28px",
                    }}
                >
                    Приложение разработано с использованием Next.js.
                </p>

                {/* Навигация */}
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
                        🎁 Книги
                    </Link>
                </div>

                <div
                    style={{
                        marginTop: "30px",
                        paddingTop: "14px",
                        borderTop: "1px dashed #c5dff7",
                        fontSize: "0.9rem",
                        color: "#5c7c99",
                    }}
                >
                    ✨ app/about/page.tsx → /about • Зимний стиль ✨
                </div>
            </main>
        </div>
    );
}