"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Coverage", href: "#coverage" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy shadow-lg py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <span className="text-gold text-2xl font-bold tracking-tight leading-none">
            ♛
          </span>
          <div>
            <p className="text-white font-bold text-base leading-tight">
              Home of Crown
            </p>
            <p className="text-gold text-xs tracking-widest uppercase leading-tight">
              Services
            </p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-white/80 hover:text-gold text-sm font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* CTA + phone */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+14156095532"
            className="flex items-center gap-2 text-white/80 hover:text-gold text-sm transition-colors"
          >
            <Phone className="w-4 h-4" />
            (415) 609-5532
          </a>
          <a href="#quote" className="btn-gold text-sm py-2 px-5">
            Free Quote
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-white p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-navy border-t border-white/10 px-4 pb-4 pt-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-white/80 hover:text-gold text-sm font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-3 flex flex-col gap-2">
            <a
              href="tel:+14156095532"
              className="flex items-center gap-2 text-white/80 text-sm"
            >
              <Phone className="w-4 h-4" />
              (415) 609-5532
            </a>
            <a href="#quote" className="btn-gold text-sm py-2">
              Free Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
