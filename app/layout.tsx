import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Animaux Abattus en France",
  description: "Visualisation de la quantité d'animaux abattus en France chaque année",
  openGraph: {
    title: "Animaux Abattus en France",
    description: "Visualisation de la quantité d'animaux abattus en France chaque année",
    type: "website",
    locale: "fr_FR",
    images: [
      {
        url: "/opengraph-image.svg",
        width: 1200,
        height: 630,
        alt: "Animaux Abattus en France",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Animaux Abattus en France",
    description: "Visualisation de la quantité d'animaux abattus en France chaque année",
    images: ["/opengraph-image.svg"],
  },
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

