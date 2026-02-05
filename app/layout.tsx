import type { Metadata } from "next";
import { Bebas_Neue, Barlow } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Leach Construction | Licensed General Contractor | Titusville, PA",
  description:
    "Leach Construction is a licensed and insured general contractor in Titusville, PA. Specializing in home remodeling, additions, new homes, roofing, concrete work, and more. Call (814) 671-5097 for a free estimate.",
  keywords: [
    "construction",
    "remodeling",
    "Titusville PA",
    "general contractor",
    "home additions",
    "roofing",
    "concrete",
    "Leach Construction",
    "Ken Leach",
    "Pennsylvania contractor",
  ],
  openGraph: {
    title: "Leach Construction | Licensed General Contractor | Titusville, PA",
    description:
      "Licensed & insured general contractor serving Titusville, PA and surrounding areas. Home remodeling, additions, new homes, and more.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${barlow.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
