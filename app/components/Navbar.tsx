"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

// --- Types ---
interface NavItem {
  name: string;
  href: string;
}

const navLinks: NavItem[] = [
  { name: "How we work", href: "#" },
  { name: "About", href: "#" },
  { name: "Pricing", href: "#" },
  { name: "Case studies", href: "#" },
  { name: "Blog", href: "#" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect for a more "pinned" feeling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4 md:p-6 text-black">
      {/* Main Container 
          The 'shiny wave' effect is achieved via the 'before' pseudo-element and keyframes 
      */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`
          relative w-full max-w-7xl flex items-center justify-between px-6 py-3
          rounded-full border border-white/20 shadow-2xl
          bg-white/10 backdrop-blur-md overflow-hidden
          transition-all duration-300
          ${scrolled ? "py-2 bg-white/15" : "py-3"}
        `}
      >
        {/* Subtle Shiny Wave Animation Overlay */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shine" />
        </div>

        {/* Logo */}
        <Link href="/" className="relative z-10 flex items-center gap-2">
          <div className="w-8 h-8 bg-[#00f2aa] rounded-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-black rounded-full border-t-transparent animate-spin-slow" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">
            linkbuilder<span className="text-[#00f2aa]">.io</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00f2aa] transition-all group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-4 relative z-10">
          <Link
            href="/contact"
            className="hidden md:block px-6 py-2.5 bg-white text-black text-sm font-semibold rounded-full hover:bg-[#00f2aa] transition-colors duration-300"
          >
            Get in touch
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white hover:bg-white/10 rounded-full transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="absolute top-full left-0 right-0 mt-4 mx-2 lg:hidden bg-black/90 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="flex flex-col p-6 gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-white/80 hover:text-[#00f2aa] transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-4 bg-[#00f2aa] text-black text-center font-bold rounded-2xl"
                >
                  Get in touch
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </nav>
  );
}