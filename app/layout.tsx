import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { personal } from "@/data/personalInfo";
import { siteUrl } from "@/lib/site";

// Playfair Display and Inter (Google Fonts files), self-hosted through Next.js font optimization.
const playfair = localFont({
  src: [
    { path: "./fonts/PlayfairDisplay.woff2", style: "normal" },
    { path: "./fonts/PlayfairDisplay-Italic.woff2", style: "italic" },
  ],
  weight: "400 900",
  variable: "--font-playfair",
  display: "swap",
});
const inter = localFont({ src: "./fonts/Inter.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });

const title = "Sagar Kumar Gupta | Personal Portfolio";
const description = "Explore the personal portfolio of Sagar Kumar Gupta, a Grade 11 Management student at Khwopa Secondary School, aspiring to become an ACCA professional.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ["Sagar Kumar Gupta", "Sagar Kumar Gupta Portfolio", "Sagar Kumar Gupta Nepal", "Sagar Kumar Gupta Bhaktapur", "Sagar Kumar Gupta Student Portfolio", "Sagar Kumar Gupta Khwopa Secondary School", "ACCA aspirant Nepal"],
  authors: [{ name: personal.name, url: siteUrl }],
  creator: personal.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: { type: "profile", url: siteUrl, siteName: personal.name, title, description, locale: "en_US", firstName: "Sagar Kumar", lastName: "Gupta", images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Sagar Kumar Gupta, Personal Portfolio" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#14213D" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: title, inLanguage: "en" },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: personal.name,
      url: siteUrl,
      email: `mailto:${personal.email}`,
      description,
      image: `${siteUrl}/og-image.png`,
      homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Bhaktapur", addressCountry: "NP" } },
      affiliation: { "@type": "EducationalOrganization", name: personal.school },
    },
    { "@type": "ProfilePage", "@id": `${siteUrl}/#profile`, url: siteUrl, name: title, mainEntity: { "@id": `${siteUrl}/#person` }, isPartOf: { "@id": `${siteUrl}/#website` } },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <noscript><style>{".site-loader{display:none!important}"}</style></noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
        <Providers>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-gold focus:px-4 focus:py-2 focus:text-navy">Skip to content</a>
          {children}
        </Providers>
      </body>
    </html>
  );
}
