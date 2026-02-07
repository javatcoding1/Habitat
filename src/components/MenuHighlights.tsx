"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const menuItems = [
  { name: "Malaysian Chicken Satay", image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?q=80&w=2070&auto=format&fit=crop" },
  { name: "Rose Latte", image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=2574&auto=format&fit=crop" },
  { name: "Avocado Toast", image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=2574&auto=format&fit=crop" },
  { name: "New York Chicken Burger", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2598&auto=format&fit=crop" },
  { name: "Hazelnut Cold Coffee", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=2669&auto=format&fit=crop" },
  { name: "Pancakes", image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=2580&auto=format&fit=crop" },
  { name: "Tiramisu Cappuccino", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=2635&auto=format&fit=crop" },
  { name: "Cheese Balls", image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=2070&auto=format&fit=crop" },
];

export default function MenuHighlights() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-coffee text-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-beige/20 pb-8">
           <div>
              <span className="text-olive-light font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Curated Selection</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-beige">Menu Highlights</h2>
           </div>
           <Link href="/menu" className="hidden md:block text-beige hover:text-olive-light transition-colors tracking-widest uppercase text-sm border-b border-beige/50 hover:border-olive-light pb-1">
              View Full Menu
           </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {menuItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-sm mb-6 bg-beige/5">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>
              <h3 className="text-xl font-serif font-medium text-beige group-hover:text-olive-light transition-colors">
                {item.name}
              </h3>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center md:hidden">
             <Link href="/menu" className="inline-block px-8 py-3 border border-beige text-beige hover:bg-beige hover:text-coffee transition-colors uppercase tracking-widest text-sm font-semibold">
                View Full Menu
             </Link>
        </div>
      </div>
    </section>
  );
}
