"use client";

import { Facebook, Instagram, MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-coffee-dark text-beige py-20 border-t border-beige/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <h3 className="text-3xl font-serif font-bold mb-6">Habitat</h3>
          <p className="text-beige/60 mb-8 text-sm leading-relaxed max-w-xs font-light">
            A sanctuary for coffee lovers in the heart of Banjara Hills. 
          </p>
          <div className="flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-beige/60 hover:text-olive transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="text-beige/60 hover:text-olive transition-colors">
              <Facebook className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Contact Info */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h4 className="font-serif text-lg mb-6 text-olive-light">Visit</h4>
              <ul className="space-y-4 text-beige/70 text-sm font-light">
                <li className="leading-relaxed">
                    Terrace, Vimbri Boulevard,<br/>
                    Road No 4, Green Valley,<br/>
                    Banjara Hills, Hyderabad – 500034
                </li>
                 <li>
                    <a href="https://maps.google.com" target="_blank" className="underline underline-offset-4 hover:text-white">Get Directions</a>
                </li>
              </ul>
            </div>
            <div>
               <h4 className="font-serif text-lg mb-6 text-olive-light">Contact</h4>
               <ul className="space-y-4 text-beige/70 text-sm font-light">
                <li>081216 85645</li>
                <li>hello@habitatcafe.in</li>
                <li className="pt-4">
                    <span className="block text-olive-light text-xs uppercase tracking-widest mb-1">Hours</span>
                    8:00 AM – 1:00 AM (Daily)
                </li>
               </ul>
            </div>
        </div>

        {/* Newsletter / Map placeholder */}
        <div className="md:col-span-1">
            <h4 className="font-serif text-lg mb-6 text-olive-light">Newsletter</h4>
            <p className="text-beige/60 text-sm mb-4 font-light">Join our community for updates.</p>
            <div className="flex border-b border-beige/30 pb-2">
                <input type="email" placeholder="Email Address" className="bg-transparent border-none outline-none text-sm w-full placeholder:text-beige/30 text-beige" />
                <button className="text-xs uppercase tracking-widest hover:text-olive-light">Join</button>
            </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-beige/5 flex flex-col md:flex-row justify-between items-center text-xs text-beige/30 uppercase tracking-widest">
        <span>© {new Date().getFullYear()} Habitat Cafe</span>
        <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-beige/60">Privacy</a>
            <a href="#" className="hover:text-beige/60">Terms</a>
        </div>
      </div>
    </footer>
  );
}
