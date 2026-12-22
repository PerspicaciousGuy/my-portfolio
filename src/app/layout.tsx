import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { site } from "@/data/site";
import { THEME_SCRIPT } from "@/lib/theme";
import { Nav } from "@/components/nav";
import { SideRails } from "@/components/side-rails";
import { StructuredData } from "@/components/structured-data";
import "./globals.css";

const sans = Source_Sans_3({ variable: "--font-sans-face", subsets: ["latin"], display: "swap" });
const serif = Source_Serif_4({ variable: "--font-serif-face", subsets: ["latin"], style: "italic", display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-mono-face", subsets: ["latin"], display: "swap" });

const title = `${site.name} — ${site.role}, Next.js & Node.js`;
const description = `${site.name} is a ${site.role.toLowerCase()} in ${site.city}, India. ${site.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s — ${site.name}`,
  },
  description,
  alternates: { canonical: "/" },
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
    creator: "@untitled_pg",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a href="#content" className="skip">
          Skip to content
        </a>
        <SideRails />
        <div className="frame">
          <Nav />
          <div id="content">{children}</div>
        </div>
        <StructuredData />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
