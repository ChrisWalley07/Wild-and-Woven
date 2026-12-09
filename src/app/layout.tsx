import type { Metadata } from "next";
import {
  Instrument_Serif,
  Lato,
  Monsieur_La_Doulaise,
} from "next/font/google";
import { getSiteSettings } from "@/lib/data";
import { absoluteUrl, getSiteUrl } from "@/lib/site";
import "./globals.css";

/** Display — Instrument Serif (Google Fonts, free; matches oliveheirloom.showit.site). */
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

/** Script accents — Monsieur La Doulaise (Google Fonts, free). */
const monsieur = Monsieur_La_Doulaise({
  variable: "--font-monsieur",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/** Body — Lato 300 (Google Fonts, free). */
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteUrl = getSiteUrl();
  const title = settings.defaultSeoTitle || settings.brandName;
  const description = settings.defaultSeoDescription || settings.brandLine;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: `%s | ${settings.brandName}`,
    },
    description,
    alternates: {
      canonical: absoluteUrl("/"),
    },
    openGraph: {
      type: "website",
      locale: "en_ZA",
      url: absoluteUrl("/"),
      siteName: settings.brandName,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrument.variable} ${monsieur.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        {children}
      </body>
    </html>
  );
}
