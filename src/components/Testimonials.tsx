"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Sarah K.",
    location: "Pacific Heights, SF",
    rating: 5,
    text: "Home of Crown is the only window cleaning company I'll ever use. They cleaned the exterior of our Victorian and it looked brand new. Absolutely incredible attention to detail.",
    service: "Residential",
  },
  {
    name: "Michael T.",
    location: "Mill Valley, Marin",
    rating: 5,
    text: "Had them do our home and the results were stunning. They were on time, incredibly professional, and left zero streaks. Worth every penny for a premium service.",
    service: "Residential",
  },
  {
    name: "Jennifer R.",
    location: "Palo Alto",
    rating: 5,
    text: "We use them for our commercial property in Palo Alto. Reliable, fast, and the building always looks sharp. Our clients have noticed the difference.",
    service: "Commercial",
  },
  {
    name: "David L.",
    location: "Tiburon",
    rating: 5,
    text: "After they cleaned our solar panels, our energy output went up noticeably. They know exactly what they're doing and the pricing was fair and upfront.",
    service: "Solar Panel Cleaning",
  },
  {
    name: "Amanda C.",
    location: "Berkeley",
    rating: 5,
    text: "I've tried three other window cleaners in the East Bay. None of them come close to Home of Crown. Responsive, thorough, and genuinely nice people.",
    service: "Residential",
  },
  {
    name: "James W.",
    location: "Hayes Valley, SF",
    rating: 5,
    text: "Scheduled online, they showed up exactly on time, cleaned all 28 windows in our building, and I didn't have to chase anyone down. Seamless experience.",
    service: "Commercial",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? "fill-gold text-gold" : "text-gray-300"}`}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const perPage = 3;
  const totalPages = Math.ceil(testimonials.length / perPage);
  const visible = testimonials.slice(page * perPage, page * perPage + perPage);

  return (
    <section id="testimonials" className="py-24 bg-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-gold font-semibold tracking-widest text-sm uppercase mb-2">
            Happy Customers
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            What Bay Area Clients Say
          </h2>
          <p className="text-white/50 mt-3 max-w-2xl mx-auto">
            Hundreds of 5-star reviews from homeowners and businesses across the
            Bay Area.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {visible.map((t) => (
            <div
              key={t.name}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-gold/30 transition-colors"
            >
              <StarRating rating={t.rating} />
              <p className="text-white/80 text-sm leading-relaxed mt-4 mb-6">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.location}</p>
                </div>
                <span className="text-xs bg-gold/10 text-gold border border-gold/20 px-2 py-1 rounded-full">
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:border-gold hover:text-gold transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${
                i === page ? "bg-gold" : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="w-10 h-10 rounded-full border border-white/20 text-white flex items-center justify-center hover:border-gold hover:text-gold transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
