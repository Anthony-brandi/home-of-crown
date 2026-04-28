"use client";

import { useState } from "react";
import { X } from "lucide-react";

// Placeholder tiles — replace src with real before/after photos
const galleryItems = [
  {
    id: 1,
    label: "Residential — Marin County",
    type: "After",
    bg: "from-blue-100 to-blue-200",
    icon: "🏡",
  },
  {
    id: 2,
    label: "Commercial Storefront — SF",
    type: "After",
    bg: "from-slate-100 to-slate-200",
    icon: "🏢",
  },
  {
    id: 3,
    label: "High-Rise — Downtown Oakland",
    type: "After",
    bg: "from-sky-100 to-sky-200",
    icon: "🏙️",
  },
  {
    id: 4,
    label: "Solar Panels — Palo Alto",
    type: "After",
    bg: "from-yellow-50 to-yellow-100",
    icon: "☀️",
  },
  {
    id: 5,
    label: "Luxury Estate — Tiburon",
    type: "After",
    bg: "from-teal-50 to-teal-100",
    icon: "🌊",
  },
  {
    id: 6,
    label: "Victorian Home — Pacific Heights",
    type: "After",
    bg: "from-purple-50 to-purple-100",
    icon: "🏘️",
  },
];

export default function Gallery() {
  const [selected, setSelected] = useState<(typeof galleryItems)[0] | null>(null);

  return (
    <section id="gallery" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-gold font-semibold tracking-widest text-sm uppercase mb-2">
            Our Work
          </p>
          <h2 className="section-title">Results That Speak</h2>
          <p className="section-subtitle">
            Every job is a showcase. Here&apos;s a glimpse of the transformations
            we deliver across the Bay Area.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item)}
              className={`relative aspect-[4/3] rounded-xl bg-gradient-to-br ${item.bg} flex flex-col items-center justify-center gap-2 group overflow-hidden border border-white hover:border-gold/40 hover:shadow-lg transition-all duration-300`}
            >
              <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </span>
              <div className="absolute bottom-0 inset-x-0 bg-navy/80 backdrop-blur-sm py-2 px-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-medium truncate">{item.label}</p>
                <p className="text-gold text-xs">{item.type}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="https://www.instagram.com/homeofcrownwindowcleaning"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-navy inline-flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            More on Instagram @homeofcrownwindowcleaning
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 bg-navy/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className={`relative w-full max-w-lg aspect-[4/3] rounded-2xl bg-gradient-to-br ${selected.bg} flex flex-col items-center justify-center gap-4`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-navy/50 text-white flex items-center justify-center hover:bg-navy transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <span className="text-8xl">{selected.icon}</span>
            <div className="text-center">
              <p className="text-navy font-bold text-lg">{selected.label}</p>
              <p className="text-gold font-semibold">{selected.type}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
