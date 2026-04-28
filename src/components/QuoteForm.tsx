"use client";

import { useState } from "react";
import { Send, CheckCircle, AlertCircle } from "lucide-react";

const services = [
  "Residential Window Cleaning",
  "Commercial Window Cleaning",
  "High-Rise Window Cleaning",
  "Solar Panel Cleaning",
  "Gutter Cleaning",
  "Pressure Washing",
  "Multiple Services",
];

type Status = "idle" | "loading" | "success" | "error";

export default function QuoteForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorDetails, setErrorDetails] = useState<{ status: number; body: unknown } | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    service: "",
    property_type: "residential",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        console.error("Lead submission failed — status:", res.status);
        console.error("Response body:", JSON.stringify(data, null, 2));
        setErrorDetails({ status: res.status, body: data });
        throw new Error("Submission failed");
      }
      setErrorDetails(null);
      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        address: "",
        service: "",
        property_type: "residential",
        message: "",
      });
    } catch (err) {
      console.error("Quote form exception:", err);
      setStatus("error");
    }
  };

  return (
    <section id="quote" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Left info */}
          <div className="lg:col-span-2">
            <p className="text-gold font-semibold tracking-widest text-sm uppercase mb-2">
              Get Started
            </p>
            <h2 className="section-title mb-4">Request a Free Quote</h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              Tell us about your property and we&apos;ll get back to you within a
              few hours with a transparent, no-obligation estimate.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: "📞",
                  title: "Call or Text",
                  value: "(415) 609-5532",
                  href: "tel:+14156095532",
                },
                {
                  icon: "📷",
                  title: "Instagram",
                  value: "@homeofcrownwindowcleaning",
                  href: "https://www.instagram.com/homeofcrownwindowcleaning",
                },
              ].map((c) => (
                <a
                  key={c.title}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-navy/5 group-hover:bg-gold/10 flex items-center justify-center text-xl transition-colors">
                    {c.icon}
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-medium">{c.title}</p>
                    <p className="text-navy font-semibold text-sm group-hover:text-gold transition-colors">
                      {c.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Form card */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-xl shadow-navy/5 border border-gray-100 p-8">
            {status === "success" ? (
              <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                <CheckCircle className="w-16 h-16 text-green-500" />
                <h3 className="text-xl font-bold text-navy">Quote Sent!</h3>
                <p className="text-gray-500 max-w-sm">
                  We received your request and will be in touch within a few
                  hours. Thank you for choosing Home of Crown!
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="btn-navy mt-4"
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Jane Smith"
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="jane@example.com"
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(415) 555-0100"
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Property Type
                    </label>
                    <select
                      name="property_type"
                      value={form.property_type}
                      onChange={handleChange}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors bg-white"
                    >
                      <option value="residential">Residential</option>
                      <option value="commercial">Commercial</option>
                      <option value="industrial">Industrial</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Property Address
                  </label>
                  <input
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="123 Main St, San Francisco, CA"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors bg-white"
                  >
                    <option value="">Select a service…</option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Additional Notes
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Number of windows, stories, special requirements…"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold transition-colors resize-none"
                  />
                </div>

                {status === "error" && (
                  <div className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg p-3 space-y-1">
                    <div className="flex items-center gap-2 font-medium">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      Submission failed
                      {errorDetails && ` (HTTP ${errorDetails.status})`}
                    </div>
                    {errorDetails && (
                      <pre className="text-xs text-red-700 bg-red-100 rounded p-2 overflow-x-auto whitespace-pre-wrap break-all">
                        {JSON.stringify(errorDetails.body, null, 2)}
                      </pre>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-gold w-full justify-center py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Sending…
                    </>
                  ) : (
                    <>
                      Send My Free Quote Request
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
