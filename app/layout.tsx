import type { Metadata } from "next";
import { Crimson_Pro, Urbanist } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  variable: "--font-crimson",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kapric — Restoran & Bar, Zadar | Mali hir okusa u starom gradu",
  description:
    "Kapric — restoran i bar u srcu Zadra. Vrhunsko meso s roštilja, svježa riba, birana vina i večeri koje se pamte. Ocjena 4.8 (129 recenzija). Rezervirajte stol.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${crimsonPro.variable} ${urbanist.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
