import { Building2, Home, Sun, Wind, Droplets, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Residential",
    description:
      "From single-family homes to luxury estates, we restore brilliance to every pane. Interior & exterior available.",
    features: ["Interior & exterior", "Screen cleaning", "Frame wipe-down"],
  },
  {
    icon: Building2,
    title: "Commercial",
    description:
      "Keep your storefront or office building looking sharp and professional. Flexible scheduling including after-hours.",
    features: ["Storefronts", "Office buildings", "Flexible scheduling"],
  },
  {
    icon: ArrowUpRight,
    title: "High-Rise",
    description:
      "Fully equipped and insured for multi-story buildings. We handle what others won't — safely and efficiently.",
    features: ["Multi-story", "Safety certified", "Rope access capable"],
  },
  {
    icon: Sun,
    title: "Solar Panel Cleaning",
    description:
      "Dirty solar panels lose up to 25% efficiency. Our soft-wash process maximizes your energy output.",
    features: ["Soft-wash method", "Efficiency boost", "No harsh chemicals"],
  },
  {
    icon: Wind,
    title: "Gutter Cleaning",
    description:
      "Clogged gutters cause water damage. We clear debris and flush downspouts to protect your property.",
    features: ["Debris removal", "Downspout flush", "Inspection report"],
  },
  {
    icon: Droplets,
    title: "Pressure Washing",
    description:
      "Driveways, patios, decks, and siding — our pressure washing revives exterior surfaces instantly.",
    features: ["Driveways & patios", "Siding & fences", "Pre-sale prep"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <p className="text-gold font-semibold tracking-widest text-sm uppercase mb-2">
            What We Do
          </p>
          <h2 className="section-title">Services Built for the Bay</h2>
          <p className="section-subtitle">
            Every service is backed by our streak-free guarantee. If it&apos;s
            not perfect, we come back — no questions asked.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="group bg-white border border-gray-100 rounded-2xl p-8 hover:border-gold/40 hover:shadow-xl hover:shadow-navy/5 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center mb-6 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-navy group-hover:text-gold transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {s.description}
                </p>
                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <a href="#quote" className="btn-navy">
            Book Any Service
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
