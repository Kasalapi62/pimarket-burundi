import Link from "next/link";

export default function Header() {
  return (
    <header
      style={{
        background: "#ffffff",
        borderBottom: "1px solid #e5eae5",
        padding: "16px 24px",
      }}
    >
      <div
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
        <Link
          href="/"
          style={{
            color: "#168447",
            fontSize: "24px",
            fontWeight: "800",
          }}
        >
          PiMarket Burundi
        </Link>

        <nav style={{ display: "flex", gap: "20px" }}>
          <Link href="/">Accueil</Link>
          <Link href="/shops">Boutiques</Link>
          <Link href="/about">À propos</Link>
        </nav>
      </div>
    </header>
  );
}
