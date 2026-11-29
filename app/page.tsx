import Link from "next/link";

const snowflakes = [
    { left: "6%", size: "18px", duration: "11s", delay: "0s" },
    { left: "16%", size: "24px", duration: "14s", delay: "2s" },
    { left: "27%", size: "15px", duration: "10s", delay: "4s" },
    { left: "38%", size: "22px", duration: "13s", delay: "1s" },
    { left: "51%", size: "19px", duration: "12s", delay: "3.5s" },
    { left: "63%", size: "25px", duration: "15s", delay: "0.5s" },
    { left: "74%", size: "16px", duration: "10.5s", delay: "2.5s" },
    { left: "85%", size: "23px", duration: "13.5s", delay: "4.5s" },
    { left: "93%", size: "17px", duration: "11.5s", delay: "1.5s" },
];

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

export default function Home() {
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
            {snowflakes.map((flake, index) => (
                <span
                    key={index}
                    className="snowflake"
                    aria-hidden="true"
                    style={{
                        left: flake.left,
                        fontSize: flake.size,
                        animationDuration: flake.duration,
                        animationDelay: flake.delay,
                    }}
                >
                    ❄
                </span>
            ))}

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
                    🎄 Зимний выпуск • Лабораторная работа №11 ✨
                </div>

                <h1
                    style={{
                        fontSize: "2.4rem",
                        fontWeight: 800,
                        color: "#0f2c4c",
                        marginBottom: "14px",
                        letterSpacing: "-0.02em",
                    }}
                >
                    ❄️ Web-технологии ❄️
                </h1>

                <p
                    style={{
                        fontSize: "1.25rem",
                        fontWeight: 600,
                        color: "#1d5fa7",
                        marginBottom: "14px",
                    }}
                >
                    Обзорная работа по Next.js
                </p>

                <p
                    style={{
                        fontSize: "1.05rem",
                        lineHeight: 1.65,
                        color: "#3b5875",
                        maxWidth: "520px",
                        margin: "0 auto 30px",
                    }}
                >
                    Разработка современных веб-приложений с использованием React и Next.js.
                </p>

                <nav aria-label="Навигация по разделам">
                    <ul
                        style={{
                            listStyle: "none",
                            display: "flex",
                            justifyContent: "center",
                            gap: "16px",
                            flexWrap: "wrap",
                        }}
                    >
                        <li>
                            <Link
                                href="/about"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    padding: "12px 24px",
                                    borderRadius: "14px",
                                    background: "#ffffff",
                                    color: "#16324f",
                                    textDecoration: "none",
                                    fontWeight: 600,
                                    border: "1.5px solid #b6d8f7",
                                    boxShadow: "0 4px 14px rgba(22, 50, 79, 0.08)",
                                }}
                            >
                                ⛄ О приложении
                            </Link>
                        </li>
                        <li>
                            <Link
                                href="/products"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    padding: "12px 24px",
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
                        </li>
                        <li>
                            <Link
                                href="/contacts"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    padding: "12px 24px",
                                    borderRadius: "14px",
                                    background: "#ffffff",
                                    color: "#16324f",
                                    textDecoration: "none",
                                    fontWeight: 600,
                                    border: "1.5px solid #b6d8f7",
                                    boxShadow: "0 4px 14px rgba(22, 50, 79, 0.08)",
                                }}
                            >
                                🏛️ Контакты
                            </Link>
                        </li>
                    </ul>
                </nav>

                <div
                    style={{
                        marginTop: "32px",
                        paddingTop: "16px",
                        borderTop: "1px dashed #c5dff7",
                        fontSize: "0.9rem",
                        color: "#5c7c99",
                    }}
                >
                    ✨ Навигация через next/link • React &amp; Next.js App Router ✨
                </div>
            </main>
        </div>
    );
}