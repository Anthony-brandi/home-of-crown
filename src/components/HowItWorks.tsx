import { ClipboardList, CalendarCheck, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Get Your Free Quote",
    description:
      "Fill out our quick form or give us a call. We'll provide a transparent, no-obligation estimate within hours.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "Schedule at Your Convenience",
    description:
      "Pick a date and time that works for you. We offer same-week slots and work around your schedule.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Enjoy Spotless Results",
    description:
      "Our trained crew arrives on time, works efficiently, and leaves your property cleaner than they found it.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-gold font-semibold tracking-widest text-sm uppercase mb-2">
            Simple Process
          </p>
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            Three steps from inquiry to sparkling windows. We keep it simple so
            you can focus on what matters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gold/30" />

          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative flex flex-col items-center text-center">
                {/* Step number + icon */}
                <div className="relative mb-6">
                  <div className="w-32 h-32 rounded-full bg-navy flex items-center justify-center shadow-lg shadow-navy/20">
                    <Icon className="w-12 h-12 text-gold" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gold text-navy text-xs font-black flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 bg-navy rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Ready for crystal-clear windows?
          </h3>
          <p className="text-white/60 mb-8 max-w-lg mx-auto">
            Join hundreds of Bay Area homeowners and businesses who trust Home of
            Crown for spotless results every visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#quote" className="btn-gold">
              Get My Free Quote
            </a>
            <a href="tel:+14156095532" className="btn-outline-gold">
              Call (415) 609-5532
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
