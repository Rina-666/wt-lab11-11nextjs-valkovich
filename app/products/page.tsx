import Link from "next/link";
import ProductCard from "../components/ProductCard";

type Product = {
    id: number;
    name: string;
    price: number;
    category: string;
    description: string;
    isAvailable: boolean;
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

async function getProducts(): Promise<Product[]> {
    const response = await fetch("http://localhost:3000/api/products", {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error("Не удалось загрузить данные из /api/products");
    }

    return response.json();
}

export default async function Products() {
    const products = await getProducts();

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
                    maxWidth: "700px",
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
                    ❄️ Server Component → GET /api/products → HTML ✨
                </div>

                <h1
                    style={{
                        fontSize: "2.2rem",
                        fontWeight: 800,
                        color: "#0f2c4c",
                        marginBottom: "22px",
                    }}
                >
                    🎁 Книги 🎁
                </h1>

                <div style={{ marginBottom: "26px" }}>
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            price={product.price}
                            category={product.category}
                            description={product.description}
                            isAvailable={product.isAvailable}
                        />
                    ))}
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
                        href="/about"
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
                        ⛄ О приложении
                    </Link>

                    <Link
                        href="/contacts"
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
                        🏛️ Контакты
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
                    ✨ Данные получены на сервере из /api/products (cache: &quot;no-store&quot;) ✨
                </div>
            </main>
        </div>
    );
}