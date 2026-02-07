"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Coffee } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Only the home page is transparent at the top
  const isHome = pathname === "/";
  const isTransparent = isHome && !isScrolled && !isMobileMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Menu", href: "/menu" },
    { name: "Gallery", href: "/gallery" },
    { name: "Reviews", href: "/reviews" },
  ];

  // If transparent (Home top), text is cream. Otherwise (Scrolled or Inner Pages), text is coffee.
  const textColorClass = isTransparent ? "text-cream" : "text-coffee";
  const hoverColorClass = isTransparent ? "hover:text-gold" : "hover:text-olive";
  const activeColorClass = isTransparent ? "text-gold" : "text-olive";
  const borderColorClass = isTransparent ? "border-cream text-cream hover:bg-cream hover:text-coffee" : "border-coffee text-coffee hover:bg-coffee hover:text-white";

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
    } else {
        window.location.href = "/#contact";
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isTransparent ? "bg-transparent py-6" : "bg-beige/95 backdrop-blur-md shadow-sm py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-start md:items-center">
        {/* Mobile Toggle */}
        <button
          className={`md:hidden mt-1 ${textColorClass}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>

        {/* Logo */}
        <Link href="/" className={`group flex flex-col items-center md:items-start mx-auto md:mx-0 transition-colors ${textColorClass}`}>
            <div className="flex items-center gap-2">
                <Coffee className={`w-8 h-8 ${isTransparent ? 'text-gold' : 'text-olive'} transition-colors`} strokeWidth={1.5} />
                <span className="font-serif text-3xl font-bold tracking-tight">Habitat</span>
            </div>
           <span className={`text-xs font-sans font-light tracking-[0.3em] uppercase block mt-1 ml-1 ${isTransparent ? 'text-cream/80' : 'text-olive-light'}`}>
             COFFEE HOUSE
           </span>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-sm font-medium tracking-wide uppercase transition-colors relative ${
                pathname === link.href ? activeColorClass : `${isTransparent ? "text-cream/80" : "text-coffee/70"} ${hoverColorClass}`
              }`}
            >
              {link.name}
              {pathname === link.href && (
                <motion.div
                  layoutId="underline"
                  className={`absolute left-0 top-full mt-1 h-[1px] w-full ${isTransparent ? "bg-gold" : "bg-olive"}`}
                />
              )}
            </Link>
          ))}
          <a
            href="#contact"
            onClick={handleContactClick}
            className={`px-6 py-2 border transition-all text-sm tracking-wide ${borderColorClass}`}
          >
            RESERVE
          </a>
        </div>
        
        {/* Mobile Placeholder for Balance */}
         <div className="w-8 md:hidden"></div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100vh" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-beige fixed top-[80px] left-0 right-0 bottom-0 z-40 overflow-y-auto border-t border-coffee/10"
          >
            <div className="flex flex-col p-8 gap-8 text-center mt-10">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-2xl font-serif text-coffee hover:text-olive transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="#contact"
                onClick={handleContactClick}
                className="px-8 py-4 border border-coffee text-coffee hover:bg-coffee hover:text-white transition-all w-max mx-auto tracking-widest text-sm"
              >
                RESERVE A TABLE
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
