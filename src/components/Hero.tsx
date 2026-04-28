import { Phone, ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-navy">
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Center-bottom radial glow — breaks up the flat navy */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-[1000px] h-[700px] rounded-full bg-[#1b3d70]/70 blur-[120px]" />
        {/* Top-right soft accent */}
        <div className="absolute top-0 right-0 w-[560px] h-[560px] rounded-full bg-navy-light/40 blur-3xl translate-x-1/3 -translate-y-1/3" />
        {/* Bottom-left gold warmth */}
        <div className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full bg-gold/[0.07] blur-3xl -translate-x-1/4 translate-y-1/4" />
        {/* Diagonal line texture */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)",
            backgroundSize: "28px 28px",
          }}
        />
      </div>

      {/* Content — no vertical padding so flexbox truly centers it */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 text-gold text-sm font-medium px-4 py-1.5 rounded-full mb-8">
          <Star className="w-3.5 h-3.5 fill-gold" />
          Bay Area&apos;s Premier Window Cleaning
          <Star className="w-3.5 h-3.5 fill-gold" />
        </div>

        {/* Headline — Playfair Display serif */}
        <h1
          className="font-bold text-white mb-7 leading-[1.06]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          <span className="block text-6xl sm:text-7xl md:text-8xl">
            Crystal Clear
          </span>
          <span className="block text-6xl sm:text-7xl md:text-8xl text-gold italic">
            Every Time.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-white/75 text-xl sm:text-2xl max-w-2xl mx-auto mb-12 leading-[1.65]">
          Professional window cleaning that transforms your home or business.
          Trusted by hundreds of Peninsula property owners for spotless,
          streak-free results.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          {/* Gold filled — primary */}
          <a
            href="#quote"
            className="bg-gold text-navy font-bold text-base px-10 py-4 rounded-lg hover:bg-gold-light transition-colors duration-200 inline-flex items-center gap-2 shadow-lg shadow-gold/25"
          >
            Get a Free Quote
            <ArrowRight className="w-5 h-5" />
          </a>
          {/* Outline — white text */}
          <a
            href="tel:+14156095532"
            className="border-2 border-gold/60 text-white font-semibold text-base px-10 py-4 rounded-lg hover:border-gold hover:bg-white/5 transition-colors duration-200 inline-flex items-center gap-2"
          >
            <Phone className="w-5 h-5" />
            (415) 609-5532
          </a>
        </div>

        {/* Trust badges — gold checkmarks, higher contrast text */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm">
          {[
            "Licensed & Insured",
            "Eco-Friendly Products",
            "Streak-Free Guarantee",
            "Same-Week Availability",
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 font-medium text-white/65"
            >
              <span className="text-gold font-bold text-base leading-none">✓</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 inset-x-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
