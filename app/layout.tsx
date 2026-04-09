import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/site/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nexus Club — Venture Investments in Uzbekistan",
  description:
    "Nexus Club, by Nexus Capital Management, connects vetted Uzbek investors with high-conviction global startups — from due diligence to successful exit.",
  applicationName: "Nexus Club",
  authors: [{ name: "Nexus Capital Management" }],
};

export const viewport: Viewport = {
  themeColor: "#07111f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-background text-foreground antialiased">
        {children}
        <Footer />
      </body>
    </html>
  );
}
