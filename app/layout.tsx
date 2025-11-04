import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "Walogo | Marketplace Bondoukou : Achats en Ligne Sécurisés, Livraison Rapide",
  description:
    "Walogo est la Marketplace panafricaine n°1. Découvrez des millions de produits (Électronique, Mode, Maison) de vendeurs vérifiés. Paiement sécurisé et livraison rapide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`antialiased`}>{children}</body>
    </html>
  );
}
