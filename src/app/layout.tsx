import type { Metadata } from "next";
import { Geist, Inter_Tight } from "next/font/google";
import "./globals.css";
import "./mobile.css";
import "./perf.css";
import "./seo-sections.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import GlobalEnergyLayer from "@/components/site/GlobalEnergyLayer";
import SiteChrome from "@/components/site/SiteChrome";
import Footer from "@/components/site/Footer";
import GoogleAdsTag from "@/components/site/GoogleAdsTag";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/seo/jsonld";

/**
 * Industrial typography stack — engineered, not editorial.
 *
 *   Geist           — display / headlines. Vercel's neo-grotesk. Tight,
 *                     controlled, infrastructural. Used at 700–900 for hero
 *                     and section heads. Line-height 1.04, tracking −0.04em.
 *
 *   Inter Tight     — body text. Slightly condensed Inter with neutral
 *                     warmth. 400–500 for readable UI copy, 1.55–1.65
 *                     line-height, tracking near zero.
 *
 *   Geist Mono      — numbers, telemetry labels, live pills, trust strip.
 *                     Tabular figures turned on for stat count-ups.
 *
 * Together: the Vercel / Linear / Anthropic / Palantir control-panel
 * aesthetic. No serif. No italic. No startup friendliness. Every glyph
 * reads as system output, not marketing.
 */

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "PODOS AI — The New Physical Layer for AI",
  description:
    "PODOS AI builds factory-built modular AI compute pods. 1-MW deployable infrastructure shipped in 90 days, ready to commission at your facility.",
  // www is the canonical host — the apex redirects to it.
  // NOTE: canonicals are set per-page (a layout-level canonical would
  // cascade wrongly onto child routes).
  metadataBase: new URL("https://www.podosai.com"),
  openGraph: {
    title: "PODOS AI",
    description: "The AI economy needs a new physical layer.",
    type: "website",
    url: "https://www.podosai.com",
    siteName: "PODOS AI",
  },
  twitter: {
    card: "summary",
    title: "PODOS AI",
    description: "The AI economy needs a new physical layer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${interTight.variable}`}
    >
      {/* Google Ads tag, in <head> where Google asks for it. It is in every
          page's HTML but loads only on public pages: the script checks the
          path, GPC and time zone itself. What it does is published on
          /privacy and /cookies (src/content/legal.ts). */}
      <head>
        <GoogleAdsTag />
      </head>
      <body>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        {/* GlobalEnergyLayer — site-wide ambient motion (scan beam,
            pulsing grid, brand sparks). Renders behind all content but
            above section backgrounds. Hidden under prefers-reduced-
            motion. See GlobalEnergyLayer.tsx for the full breakdown
            of what it paints and why. */}
        <GlobalEnergyLayer />
        {/* Header for every route except "/" — the homepage mounts its
            own anchor-driven nav inside the hero. Before this, the nav
            and footer lived in app/page.tsx and every other route
            rendered with no site chrome at all. */}
        <SiteChrome />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
        {/* Footer is identical on every page, so it is global. The
            homepage no longer renders its own copy. */}
        <Footer />
      </body>
    </html>
  );
}
