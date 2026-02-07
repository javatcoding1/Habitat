"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Aisha K.",
    rating: 5,
    text: "The ambience at Habitat is unmatched in Banjara Hills. It’s my go-to spot for work and coffee. The Rose Latte is a must-try!",
    date: "2 weeks ago"
  },
  {
    name: "Rohan M.",
    rating: 5,
    text: "Finally, a place that gets specialty coffee right. The staff is knowledgeable and the pour-over was perfect. Love the greenery.",
    date: "1 month ago"
  },
  {
    name: "Sneha P.",
    rating: 4,
    text: "Great vibes and delicious food. The Malaysian Chicken Satay was flavorful. A bit crowded on weekends, but worth the wait.",
    date: "3 weeks ago"
  },
  {
    name: "Vikram S.",
    rating: 5,
    text: "A hidden gem! The rooftop seating is beautiful, especially in the evenings. Perfect for a date night.",
    date: "2 months ago"
  },
  {
    name: "Priya D.",
    rating: 5,
    text: "Best cheesecake in town! I love coming here with my book. It’s peaceful and the playlist is always on point.",
    date: "1 week ago"
  },
  {
    name: "Arjun R.",
    rating: 4,
    text: "Good coffee, great aesthetics. The service is friendly but can be a bit slow during peak hours. Still, I keep coming back.",
    date: "3 days ago"
  },
   {
    name: "Zara H.",
    rating: 5,
    text: "The Avocado Toast is to die for! Fresh ingredients and lovely presentation. Highly recommend.",
    date: "1 month ago"
  },
  {
    name: "Karthik N.",
    rating: 5,
    text: "Habitat feels like a second home. The staff makes you feel so welcome. Reviewing this while sipping their Hazelnut Cold Coffee!",
    date: "Just now"
  }
];

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-beige selection:bg-olive selection:text-white">
      <Navbar />
      
      <section className="pt-32 pb-16 px-6 bg-coffee text-beige text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
            >
                <div className="flex justify-center gap-1 mb-4 text-olive-light">
                    {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="w-5 h-5" />)}
                </div>
                <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6">Guest Love</h1>
                <p className="text-xl font-light max-w-2xl mx-auto opacity-80">
                    Stories from our community.
                </p>
            </motion.div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
         <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {reviews.map((review, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="break-inside-avoid bg-cream p-8 rounded-sm shadow-sm border border-coffee/5 hover:shadow-md transition-shadow relative"
                >
                    <Quote className="absolute top-6 right-6 text-coffee/10 w-8 h-8" />
                    <div className="flex gap-1 mb-4 text-olive">
                        {[...Array(review.rating)].map((_, i) => <Star key={i} fill="currentColor" className="w-4 h-4" />)}
                    </div>
                    <p className="text-coffee/80 italic mb-6 leading-relaxed font-serif">
                        "{review.text}"
                    </p>
                    <div className="flex justify-between items-end border-t border-coffee/10 pt-4">
                        <span className="font-bold text-coffee text-sm tracking-wide uppercase">{review.name}</span>
                        <span className="text-coffee/40 text-xs">{review.date}</span>
                    </div>
                </motion.div>
            ))}
         </div>
         
         <div className="mt-20 text-center">
            <a 
                href="https://g.page/habitatcafe" 
                target="_blank" 
                className="inline-block px-8 py-4 bg-coffee text-beige hover:bg-olive transition-colors tracking-widest uppercase text-sm font-bold"
            >
                Write a Review on Google
            </a>
         </div>
      </section>

      <Footer />
    </main>
  );
}
