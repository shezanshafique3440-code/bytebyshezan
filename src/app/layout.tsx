import type { Metadata, Viewport } from "next";
import { Familjen_Grotesk, Literata } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { homeTitle } from "@/lib/metadata";
import { siteConfig, siteUrl } from "@/site.config";
import "./globals.css";

// "optional" never swaps a font in after the text has been drawn. A late swap rewraps
// the text and makes the page jump. On a very slow first visit the reader sees the
// fallback font instead, and these ones on the next page.
const sans = Familjen_Grotesk({
  subsets: ["latin"],
  display: "optional",
  variable: "--font-sans",
});
const serif = Literata({
  subsets: ["latin"],
  display: "optional",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: homeTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.author.name }],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1730" },
  ],
};

// PRIVACY: before adding an analytics or ad script to this layout, update
// src/app/privacy/page.tsx. The comments there show which section to change.
const applySavedTheme = `try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
