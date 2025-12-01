import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Animaux Abattus en France",
  description: "Visualisation de la quantité d'animaux abattus en France chaque année",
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

