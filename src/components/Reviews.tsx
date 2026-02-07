"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  {
    text: "The best place for coffee in Banjara Hills. Totally in love with the ambience! The rooftop view specifically in the evening is unmatched.",
    rating: 5,
    source: "Google Review"
  },
  {
    text: "Great food and amazing service. The Malaysian Chicken Satay is a must-try. Staff is super friendly and the vibe is perfect for work or dates.",
    rating: 5,
    source: "Google Review"
  },
  {
    text: "Perfect spot for evening tea. The terrace view is stunning and the Rose Latte is unique and delicious. Highly reduced.",
    rating: 4,
    source: "Google Review"
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-olive font-semibold tracking-wider uppercase text-sm mb-4 block">What People Say</span>
          <h2 className="text-4xl md:text-5xl font-bold text-coffee mb-6">Customer Reviews</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-cream p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-beige"
            >
              <div className="flex gap-1 mb-4 text-olive">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < review.rating ? "fill-current" : "text-gray-300"}`} />
                ))}
              </div>
              <p className="text-coffee-light text-lg italic mb-6">"{review.text}"</p>
              <span className="text-xs font-bold text-coffee uppercase tracking-wide opacity-60">- {review.source}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
