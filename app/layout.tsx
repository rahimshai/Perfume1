import "./globals.css";
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Attar Essence - Luxury Perfumes & Attars",
  description: "Discover our exclusive collection of premium perfumes and traditional attars. Experience luxury fragrances that capture the essence of elegance.",
  keywords: "perfume, attar, luxury fragrance, premium scents, men's perfume, women's perfume, gift sets",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="attar-theme">
      <body className={`${inter.variable} ${playfair.variable} attar-theme min-h-screen`}>
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}