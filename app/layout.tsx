import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { business } from "@/data/business";
import { img } from "@/lib/images";
import { Providers } from "@/components/Providers";
import "./globals.css";

// Bold kondenzovani verzal kao na njihovim plakatima, Barlow za tekst.
const barlowC = Barlow_Condensed({ weight: ["500", "600", "700", "800"], style: ["normal", "italic"], subsets: ["latin", "latin-ext"], variable: "--font-barlow-c", display: "swap" });
const barlow = Barlow({ weight: ["400", "500", "600"], subsets: ["latin", "latin-ext"], variable: "--font-barlow", display: "swap" });

const title = "Flat Burger — Smash burgeri | Dečanska 4, Beograd";
const description =
  "Flat Burger u Dečanskoj 4: dve tanke pljeskavice od junećeg mesa, otopljen sir i domaći sosovi. Pomfrit, batat, onion rings i dostava preko Wolt-a.";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "sr_RS",
    siteName: business.name,
    images: [{ url: img.hero.src, width: img.hero.width, height: img.hero.height, alt: "Četiri Flat burgera u brendiranom omotu" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [img.hero.src] },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1f36c8" };

// Strukturirani podaci — samo verifikovane informacije iz data/business.ts
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: business.name,
  servesCuisine: ["Burgers", "American"],
  telephone: business.phone.e164,
  url: business.siteUrl,
  image: `${business.siteUrl}${img.hero.src}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    postalCode: business.postalCode,
    addressLocality: business.city,
    addressCountry: business.country,
  },
  openingHours: business.hoursSchema,
  sameAs: [business.instagram.url],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn" className={`${barlowC.variable} ${barlow.variable}`}>
      <body className="grain">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
