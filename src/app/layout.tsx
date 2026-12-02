import type { Metadata, Viewport } from "next";
import { Manrope, Noto_Serif } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/site-data";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const notoSerif = Noto_Serif({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F7F4ED",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Think Move — шахматна академия в Плевен и онлайн",
    template: "%s | Think Move",
  },
  description:
    "Шахматно обучение за деца и възрастни според възрастта, нивото и целите — в Плевен и онлайн.",
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  openGraph: {
    title: "Think Move — следващият правилен ход",
    description:
      "Пробна оценка, подходяща програма и ясен план за развитие в шахмата.",
    siteName: "Think Move",
    locale: "bg_BG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Think Move — следващият правилен ход",
    description:
      "Пробна оценка, подходяща програма и ясен план за развитие в шахмата.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bg" className={`${manrope.variable} ${notoSerif.variable}`}>
      <body>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: SITE_CONFIG.legalName,
            url: SITE_CONFIG.url,
            telephone: SITE_CONFIG.phone,
            email: SITE_CONFIG.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: "пл. „Възраждане“ 7",
              addressLocality: "Плевен",
              addressCountry: "BG",
            },
            areaServed: ["Плевен", "България (онлайн)"],
          }}
        />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
