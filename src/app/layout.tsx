import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PiMarket Burundi",
  description: "La plateforme de commerce en ligne du Burundi, avec paiement en Pi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
