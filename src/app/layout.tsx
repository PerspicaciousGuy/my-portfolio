import type { Metadata } from "next";
import { Pixelify_Sans, VT323 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/data/site";
import { ThemeProvider } from "@/components/theme-provider";
import { StructuredData } from "@/components/structured-data";
import { THEME_SCRIPT } from "@/lib/theme-script";
import { PixelWorld } from "@/components/pixel/pixel-world";
import { Nav } from "@/components/nav";
import { PixelOnly } from "@/components/pixel-only";
import "./globals.css";

// Pixel display face for headings and labels, pixel mono for everything else.
const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const title = `${site.name} — ${site.role}, Next.js & Node.js`;
const description = `${site.name} is a ${site.role.toLowerCase()} in ${site.location}. ${site.tagline} Next.js, Node.js, TypeScript, PostgreSQL.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description,
  alternates: { canonical: "/", types: { "application/rss+xml": "/rss.xml" } },
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title,
    description,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@obrakar",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${pixelify.variable} ${vt323.variable} dark h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <PixelOnly>
            <PixelWorld />
            <Nav />
          </PixelOnly>
          {children}
        </ThemeProvider>
        <StructuredData />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
