import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Barlow, Barlow_Semi_Condensed } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const barlow = Barlow({ weight: ["400", "500", "600", "700"], subsets: ["latin", "latin-ext"], variable: "--font-barlow" });
const semi = Barlow_Semi_Condensed({ weight: ["500", "700"], subsets: ["latin", "latin-ext"], variable: "--font-barlow-semi" });

const image = { url: `${site.url}/og-image.png`, width: 1200, height: 630, alt: "Career of Anurag Mallick drawn as a metro map" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: `${site.url}/` },
  openGraph: { title: site.title, description: site.description, url: `${site.url}/`, siteName: site.name, images: [image], locale: "en_IN", type: "website" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [image.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#12161c" },
  ],
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Product Manager",
  url: `${site.url}/`,
  sameAs: [site.linkedin, site.github],
  description: site.description,
  alumniOf: ["IIM Lucknow", "NIT Nagpur"].map((name) => ({ "@type": "CollegeOrUniversity", name })),
};

// Runs before paint so a saved light or dark choice never flashes.
const themeScript = `try{var m=localStorage.getItem("portfolio-mode");if(m==="light"||m==="dark")document.documentElement.dataset.theme=m}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${semi.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body className="antialiased">
        {children}
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9092007033496792"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
