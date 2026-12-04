import type { Metadata, Viewport } from "next";
import { Cinzel, Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";
import { ArtDefs } from "../components/Art";
import { event } from "../config/event";
import "./globals.css";

const serif = Noto_Serif_Devanagari({ subsets: ["devanagari", "latin"], weight: ["400", "600", "700", "800"], variable: "--font-serif", display: "swap" });
const sans = Noto_Sans_Devanagari({ subsets: ["devanagari", "latin"], weight: ["400", "500", "700"], variable: "--font-sans", display: "swap" });

const display = Cinzel({ subsets: ["latin"], weight: ["500", "700", "900"], variable: "--font-display", display: "swap" });

const base =
  event.siteUrl ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: event.seo.title,
  description: event.seo.description,
  openGraph: {
    title: event.seo.title,
    description: event.seo.description,
    type: "website",
    locale: "hi_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "KRISHVI शुभ नामकरण संस्कार" }],
  },
  twitter: { card: "summary_large_image", title: event.seo.title, description: event.seo.description, images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#762C2C", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi" className={`${serif.variable} ${sans.variable} ${display.variable}`}>
      <body>
        <ArtDefs />
        {children}
      </body>
    </html>
  );
}
