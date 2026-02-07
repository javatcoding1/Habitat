import type { Metadata } from "next";
import { Lato, Playfair_Display } from "next/font/google"; 
import "./globals.css";

const lato = Lato({ 
  subsets: ["latin"], 
  weight: ["300", "400", "700"],
  variable: "--font-lato" 
});

const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  variable: "--font-playfair" 
});

export const metadata: Metadata = {
  title: "Habitat Cafe | Where habits have a home ☕️",
  description: "Experience the best coffee and food in Banjara Hills, Hyderabad. A cozy, aesthetic cafe for conversations and comfort.",
  keywords: ["Habitat Cafe", "Banjara Hills", "Cafe in Hyderabad", "Coffee Shop", "Rooftop Cafe"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${lato.variable} ${playfair.variable} antialiased bg-beige text-coffee selection:bg-olive selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
