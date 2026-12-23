import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import { resume } from "@/lib/data/resume";
import { site } from "@/lib/site";
import "./globals.css";

const text = Red_Hat_Text({ subsets: ["latin", "latin-ext"], variable: "--font-text" });
const display = Red_Hat_Display({ subsets: ["latin", "latin-ext"], variable: "--font-display" });

const image = { url: `${site.url}/og-image.png`, width: 1200, height: 630, alt: "Anurag Mallick, product manager for payroll, logistics and AI" };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: [resume.title, "Senior Product Manager", "Product Manager Bangalore", ...resume.skills.flatMap((s) => s.items)],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: `${site.url}/` },
  openGraph: { title: site.title, description: site.description, url: `${site.url}/`, siteName: site.name, images: [image], locale: "en_IN", type: "profile", firstName: "Anurag", lastName: "Mallick" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [image.url] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#12161c" },
  ],
};

/** Structured data for search engines. Every value also appears on the page or the resume. */
const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${site.url}/`,
  name: site.title,
  mainEntity: {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.name,
    url: `${site.url}/`,
    email: `mailto:${site.email}`,
    jobTitle: resume.title,
    description: resume.summary,
    sameAs: [site.linkedin, site.github],
    address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
    worksFor: { "@type": "Organization", name: resume.experience[0].company },
    hasOccupation: {
      "@type": "Occupation",
      name: resume.title,
      occupationLocation: { "@type": "City", name: "Bengaluru" },
      skills: resume.skills.flatMap((s) => s.items).join(", "),
    },
    knowsAbout: resume.skills.flatMap((s) => s.items),
    alumniOf: resume.education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
    hasCredential: [
      ...resume.education.map((e) => ({ "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: e.degree })),
      ...resume.certifications.map((c) => ({ "@type": "EducationalOccupationalCredential", credentialCategory: "certificate", name: c.name, recognizedBy: { "@type": "Organization", name: c.issuer } })),
    ],
    award: resume.awards,
  },
};

// Runs before paint so a saved light or dark choice never flashes.
const themeScript = `try{var m=localStorage.getItem("portfolio-mode");if(m==="light"||m==="dark")document.documentElement.dataset.theme=m}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${text.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replaceAll("<", "\\u003c") }} />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
