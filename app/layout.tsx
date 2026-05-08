import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fred Realtors | Premium Real Estate in Lagos",
  description:
    "Fred Realtors is Lagos's trusted real estate agency. We help you buy, sell, rent and invest in premium properties across Lekki, Ikoyi, Victoria Island, Banana Island and Ajah.",
  keywords:
    "Lagos real estate, Lekki properties, Ikoyi houses for sale, Victoria Island apartments, property Nigeria, Fred Realtors",
  openGraph: {
    title: "Fred Realtors | Premium Real Estate in Lagos",
    description:
      "Buy, sell, rent and invest in premium Lagos properties with Fred Realtors.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="bg-charcoal text-off-white font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
