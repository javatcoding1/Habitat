"use client";

import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import About from "@/components/About";
import MenuHighlights from "@/components/MenuHighlights";
import Gallery from "@/components/Gallery";

export default function Home() {
  return (
    <main className="min-h-screen bg-beige selection:bg-olive selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <MenuHighlights />
      <Gallery />
      <Footer />
    </main>
  );
}
