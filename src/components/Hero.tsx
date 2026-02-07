"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Correct import

export default function Hero() {
  const router = useRouter();

  const handleReserveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
        // Correct way to navigate with hash
        router.push("/#contact");
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image - No brown tint, just a dark overlay for readability */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/40" /> {/* Neutral dark overlay */}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto text-cream">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="block text-sm md:text-base tracking-[0.3em] uppercase mb-6 text-beige/90">
            Est. Banjara Hills, 2024
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-bold mb-8 leading-none tracking-tight text-white drop-shadow-lg">
            Habitat
          </h1>
          <p className="text-xl md:text-2xl font-light mb-12 italic text-white/90 max-w-2xl mx-auto font-serif text-shadow-md">
            "A sanctuary for the soul, brewed with passion."
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link 
              href="/menu"
              className="px-10 py-4 bg-white text-coffee hover:bg-beige transition-colors text-sm tracking-widest uppercase font-semibold border-none"
            >
              Order Online
            </Link>
            <a 
              href="#contact"
              onClick={handleReserveClick}
              className="px-10 py-4 bg-transparent border border-white text-white hover:bg-white hover:text-coffee transition-colors text-sm tracking-widest uppercase font-semibold cursor-pointer"
            >
              Our Story (Wait, Reserve)
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
