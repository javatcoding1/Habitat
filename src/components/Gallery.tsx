"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2574&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2574&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2574&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2670&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=2670&auto=format&fit=crop",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-olive font-semibold tracking-wider uppercase text-sm mb-4 block">Vibe Check</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee mb-6">Gallery</h2>
          <p className="text-coffee/70 text-lg max-w-2xl mx-auto font-light">
            A glimpse into the warmth, comfort, and aesthetic of Habitat Cafe.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-sm overflow-hidden shadow-md break-inside-avoid"
            >
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                width={800}
                height={600}
                className="w-full h-auto hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
