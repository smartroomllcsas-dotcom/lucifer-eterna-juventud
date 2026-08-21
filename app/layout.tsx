import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08080A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://lucifereternajuventud.com"),
  title: {
    default: "LUCIFER · Eterna Juventud — La máxima expresión de tu belleza",
    template: "%s · LUCIFER Eterna Juventud",
  },
  description:
    "Práctica única y secreta creada por un profesional de la medicina forense, excampeón de artes marciales y modelo. Preparación física, alimentación para dioses y rutinas hedonistas. Sin esteroides, sin cirugías. Medellín.",
  keywords: [
    "personal trainer Medellín",
    "coach fitness luxury Colombia",
    "meal prep gourmet Medellín",
    "alimentación orgánica premium",
    "entrenamiento estético",
    "rutinas hedonistas",
    "belleza física y mental",
    "eterna juventud",
  ],
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "https://lucifereternajuventud.com",
    siteName: "LUCIFER · Eterna Juventud",
    title: "LUCIFER · La máxima expresión de tu belleza",
    description:
      "Una práctica adictiva. Preparación física, alimentación para dioses y rutinas hedonistas. Medellín.",
    images: [
      {
        url: "/assets/hero-obsidian.webp",
        width: 1536,
        height: 2048,
        alt: "LUCIFER — Escultura clásica en luz dorada divina sobre obsidiana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LUCIFER · Eterna Juventud",
    description: "La máxima expresión de tu belleza — física y mental.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
