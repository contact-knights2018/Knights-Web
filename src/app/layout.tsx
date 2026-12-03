import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { siteConfig } from "@/data/site";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.fullTitle,
  description: siteConfig.description,
  keywords: [
    "KNIGHTS",
    "KNIGHTS Racing Team",
    "SREC Racing",
    "Sri Ramakrishna Engineering College",
    "Go-Kart Racing India",
    "Coimbatore Go-Kart Team",
    "GKDC",
    "BFKCT",
    "FKDC",
    "SKDC",
    "Student Racing Sponsorship",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: siteConfig.fullTitle,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/images/kart/knights-kart-hero.jpg",
        width: 1920,
        height: 1080,
        alt: "KNIGHTS #05 black and orange go-kart by SREC Motorsports",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.fullTitle,
    description: siteConfig.description,
    images: ["/images/kart/knights-kart-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${bebasNeue.variable} ${inter.variable} dark`}
    >
      <body className="min-h-screen bg-[#080808] text-white antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
