import type { Metadata } from "next";
import { Anton, Fraunces, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "San San — Big Flavor. Endless Possibilities.",
  description: "Chongqing-inspired sauces. One Spoon, Endless Ways. Bold flavor. Effortless cooking.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable} ${anton.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <CartProvider><a className="skip-link" href="#main-content">Skip to content</a><Header /><main id="main-content" className="flex-1">{children}</main><Footer /></CartProvider>
      </body>
    </html>
  );
}
