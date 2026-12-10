import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />

      <main style={{ minHeight: "70vh", padding: "32px 20px" }}>
        <section
          style={{
            maxWidth: "1100px",
            margin: "80px auto",
            textAlign: "center",
          }}
        >
          <p style={{ color: "#168447", fontWeight: "700" }}>
            LE COMMERCE EN LIGNE AU BURUNDI
          </p>

          <h1 style={{ fontSize: "42px", lineHeight: 1.2 }}>
            Achetez et vendez autrement avec PiMarket Burundi
          </h1>

          <p
            style={{
              maxWidth: "700px",
              margin: "20px auto",
              color: "#687368",
              fontSize: "18px",
              lineHeight: 1.7,
            }}
          >
            Une plateforme destinée à rapprocher les acheteurs et les vendeurs
            du Burundi, avec une ambition de commerce moderne et de paiement
            intégré en Pi.
          </p>

          <p style={{ color: "#687368" }}>
            Français • Kirundi • Swahili • English
          </p>

          <div style={{ marginTop: "32px" }}>
            <Link
              href="/shops"
              style={{
                display: "inline-block",
                background: "#168447",
                color: "white",
                padding: "15px 28px",
                borderRadius: "8px",
                fontWeight: "700",
              }}
            >
              Découvrir les boutiques
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
