import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.birchcreek-dental.com"),
  title: {
    default: "Birch Creek Dental | Family Dentist in Smithfield, Utah",
    template: "%s | Birch Creek Dental",
  },
  description:
    "Your family's dental home in Cache Valley. Dr. Jacob Rounds offers comfortable family dentistry, implants, wisdom teeth removal, and affordable membership plans in Smithfield, UT.",
  keywords: [
    "dentist Smithfield UT",
    "family dentist Cache Valley",
    "dental implants Utah",
    "Birch Creek Dental",
    "Dr. Jacob Rounds",
    "dental membership plan",
  ],
  openGraph: {
    title: "Birch Creek Dental | Your Family's Dental Home In Cache Valley",
    description:
      "Modern dentistry with a personal touch. Family-focused care in Smithfield, Utah.",
    type: "website",
    locale: "en_US",
    siteName: "Birch Creek Dental",
    images: [{ url: "/images/hero.jpg", width: 1920, height: 1280 }],
  },
  icons: {
    icon: "/images/favicon.png",
    apple: "/images/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${dmSerif.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-warm-white text-foreground">
        <JsonLd />
        <Header />
        <main className="flex-1 pb-16 lg:pb-0">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
