"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-beige">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <span className="text-olive font-bold tracking-[0.2em] uppercase text-xs mb-6 block">The Beginning</span>
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 text-coffee leading-tight">
            Hyderabad’s First <br/> <span className="italic text-coffee-light">Sanctuary Cafe</span>
          </h2>
          <div className="space-y-6 text-coffee/80 text-lg font-light leading-relaxed">
            <p>
              Before Habitat, Banjara Hills knew cafes as bustling meeting spots. We envisioned something different—a pause button in the chaos.
            </p>
            <p>
              Opened in 2024, Habitat Coffee House was built on a simple premise: to be a home for your habits. Whether it's your morning brew, your afternoon read, or your evening conversation, we provide the perfect aesthetic backdrop.
            </p>
            <p>
               From our locally sourced beans to our open-air terrace, every element is curated to help you reconnect with yourself.
            </p>
          </div>
          <div className="mt-10">
             <Link href="/about" className="text-coffee font-bold tracking-widest uppercase text-sm border-b border-coffee pb-1 hover:text-olive hover:border-olive transition-colors">
                Read Full Story
             </Link>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[600px] w-full order-1 md:order-2"
        >
          <div className="absolute inset-0 border border-coffee translate-x-4 translate-y-4 rounded-sm z-0" />
          <div className="relative h-full w-full overflow-hidden rounded-sm z-10 shadow-lg grayscale hover:grayscale-0 transition-all duration-700">
             <Image
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2574&auto=format&fit=crop"
                alt="Habitat Cafe Vibe"
                fill
                className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
