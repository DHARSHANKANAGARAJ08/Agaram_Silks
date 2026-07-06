import type { Metadata } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { ShopProvider } from "@/context/ShopContext";

const bodoniModa = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Agaram Silks | Luxury Handwoven Kanchipuram & Bridal Sarees",
  description: "Experience the epitome of South Indian silk heritage. Handcrafted luxury bridal Kanchipuram, Banarasi, and designer silk sarees woven with pure gold zari by master artisans. Quiet luxury and timeless elegance.",
  keywords: [
    "Agaram Silks",
    "Kanchipuram Silk Saree",
    "Bridal Saree",
    "Handwoven Silk Saree",
    "South Indian Silk Heritage",
    "Pure Zari Saree",
    "Luxury Fashion Brand",
    "Silk Mark Certified"
  ],
  authors: [{ name: "Agaram Silks" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${hankenGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-charcoal">
        <ShopProvider>
          {children}
        </ShopProvider>
      </body>
    </html>
  );
}
