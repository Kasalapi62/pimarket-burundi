import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ minHeight: "100vh", padding: "32px 20px" }}>
      <header
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <h1 style={{ color: "#168447", fontSize: "28px" }}>
          PiMarket Burundi
        </h1>

        <nav style={{ display: "flex", gap: "18px" }}>
          <Link href="/">Accueil</Link>
          <Link href="/shops">Boutiques</Link>
          <Link href="/about">À propos</Link>
        </nav>
      </header>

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

        <h2 style={{ fontSize: "42px", lineHeight: 1.2 }}>
          Achetez et vendez autrement avec PiMarket Burundi
        </h2>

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

      <footer
        style={{
          textAlign: "center",
          padding: "24px",
          color: "#687368",
          borderTop: "1px solid #e0e7e0",
        }}
      >
        PiMarket Burundi — Un marché numérique pour tous.
      </footer>
    </main>
  );
}
