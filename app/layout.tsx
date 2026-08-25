import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lumière Dermatology & Aesthetics | Scottsdale, AZ",
  description:
    "Board-certified dermatology and medical aesthetics in Scottsdale, Arizona. Botox, dermal fillers, laser treatments, HydraFacial and microneedling. Book your consultation today.",
  metadataBase: new URL("https://lumiere-dermatology.vercel.app"),
  openGraph: {
    title: "Lumière Dermatology & Aesthetics",
    description:
      "Board-certified dermatology and medical aesthetics in Scottsdale, AZ.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
