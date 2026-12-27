import type { Metadata } from "next";
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const priceSans = Plus_Jakarta_Sans({
  variable: "--font-price",
  subsets: ["latin"],
  display: "swap",
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "Niffy Strands | Soft. Premium. Effortless Hair.",
  description: "Premium hair brand that blends beauty, care, and emotional confidence. Shop luxury wigs, bundles, and professional revamp services in Nigeria.",
  keywords: "wig vendor Nigeria, bone straight wig, frontal wig, hair revamp Lagos, Niffy Strands",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

import Navbar from "@/components/Navbar";
import LayoutFooter from "@/components/LayoutFooter";
import IleyaOfferBar from "@/components/IleyaOfferBar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${priceSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body 
        className="min-h-full flex flex-col bg-background text-[#2D2424]"
        suppressHydrationWarning
      >
        <Navbar />
        <IleyaOfferBar />
        {children}
        <LayoutFooter />
      </body>
    </html>
  );
}
