export default function Footer() {
  return (
    <footer
      style={{
        background: "#0d6032",
        color: "#ffffff",
        padding: "28px 20px",
        textAlign: "center",
        marginTop: "60px",
      }}
    >
      <p style={{ fontWeight: "700", fontSize: "18px" }}>
        PiMarket Burundi
      </p>

      <p>
        Un marché numérique pour tous.
      </p>

      <p style={{ fontSize: "13px", opacity: 0.85 }}>
        © {new Date().getFullYear()} PiMarket Burundi. Tous droits réservés.
      </p>
    </footer>
  );
}
