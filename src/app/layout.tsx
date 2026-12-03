import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HideOnHome } from "@/components/layout/hide-on-home";
import { InlineScript } from "@/components/portfolio/inline-script";
import { themeScript } from "@/components/portfolio/theme";
import { siteConfig } from "@/lib/site";
import "./globals.css";
import "./design.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    /**
     * Search results give a title around 60 characters before truncating.
     * `Skills · Isaack Joshua` used 22 of them and said nothing a searcher
     * could match on beyond the name, which the site already ranks for. The
     * role carries the terms someone hiring actually types.
     *
     * Page titles that are already long — post and project names — pass
     * through this template too, so keep the suffix short enough that they
     * survive it.
     */
    template: `%s · ${siteConfig.shortName} — ${siteConfig.role}`,
  },
  description: siteConfig.description,
  keywords: [
    "Isaack Joshua Lukumay",
    "machine learning engineer",
    "ML engineer Tanzania",
    "backend developer",
    "PyTorch",
    "ONNX",
    "FastAPI",
    "Dar es Salaam",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#161826" },
    { media: "(prefers-color-scheme: light)", color: "#f3f2f8" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // The inline theme script sets data-theme on <html> before hydration;
    // suppressHydrationWarning lets React accept that attribute.
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="pf min-h-dvh antialiased">
        <InlineScript html={themeScript} />
        <a href="#main" className="pf-skip">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <HideOnHome>
          <SiteFooter />
        </HideOnHome>
      </body>
    </html>
  );
}
