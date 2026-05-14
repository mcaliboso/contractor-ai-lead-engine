import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Summit Roofing & Restoration | Denver's Trusted Roofers",
  description:
    "Professional roofing services in Denver, CO. Free inspections, roof repairs, replacements, gutters, and 24/7 emergency service. Licensed & insured. 10-year warranty.",
  keywords: "roofing Denver, roof repair Denver CO, roof replacement, Denver roofer, emergency roofing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
