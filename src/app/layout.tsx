import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { isDraft } from "@/content/site";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anup Kumar Satpathy — A Journey Defined by Service",
    template: "%s | Anup Kumar Satpathy",
  },
  description:
    "Personal professional portfolio of Anup Kumar Satpathy, documenting a journey shaped by railway operations, institutional leadership and public service.",
  // A draft carries unverified details, so keep it out of search engines.
  robots: isDraft ? { index: false, follow: false } : undefined,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Anup Kumar Satpathy",
    title: "Anup Kumar Satpathy — A Journey Defined by Service",
    description:
      "Personal professional portfolio of Anup Kumar Satpathy, documenting a journey shaped by railway operations, institutional leadership and public service.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f3ec",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorantGaramond.variable} ${manrope.variable}`}
    >
      <body className="antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
