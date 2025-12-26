import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Direct Title Loans | Fast Cash Using Your Vehicle Title | CA & FL",
  description: "Get title loans in California and Florida. Fast approval, same-day funding, keep driving your car. Bad credit OK. Licensed lender with 15+ years experience.",
  keywords: ["title loans", "car title loans", "fast cash", "bad credit loans", "California", "Florida"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
