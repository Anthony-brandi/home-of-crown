"use client";

import { useState } from "react";
import { Lock, LogOut, RefreshCw, Mail, Phone, MapPin, Wrench } from "lucide-react";

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  service: string | null;
  property_type: string | null;
  message: string | null;
  created_at: string;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [savedPassword, setSavedPassword] = useState("");

  const fetchLeads = async (pw: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/leads", {
        headers: { "x-admin-password": pw },
      });
      if (res.status === 401) {
        setError("Incorrect password");
        setAuthed(false);
        return;
      }
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setLeads(data.leads ?? []);
      setAuthed(true);
      setSavedPassword(pw);
    } catch {
      setError("Could not load leads. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    fetchLeads(password);
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-navy flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-navy/5 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-7 h-7 text-navy" />
            </div>
            <h1 className="text-2xl font-bold text-navy">Admin Access</h1>
            <p className="text-gray-400 text-sm mt-1">Home of Crown Services</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold"
              />
            </div>
            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full justify-center disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-navy shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-gold text-xl">♛</span>
            <div>
              <p className="text-white font-bold text-sm leading-tight">Home of Crown</p>
              <p className="text-gold text-xs tracking-widest uppercase">Admin Panel</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchLeads(savedPassword)}
              disabled={loading}
              className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={() => { setAuthed(false); setSavedPassword(""); setLeads([]); }}
              className="flex items-center gap-1.5 text-white/70 hover:text-red-400 text-sm transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Leads", value: leads.length },
            { label: "Residential", value: leads.filter((l) => l.property_type === "residential").length },
            { label: "Commercial", value: leads.filter((l) => l.property_type === "commercial").length },
            {
              label: "This Week",
              value: leads.filter((l) => {
                const d = new Date(l.created_at);
                const week = new Date();
                week.setDate(week.getDate() - 7);
                return d >= week;
              }).length,
            },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
              <p className="text-3xl font-black text-navy">{s.value}</p>
              <p className="text-gray-400 text-xs mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Leads table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-navy">All Leads</h2>
            <span className="text-gray-400 text-sm">{leads.length} total</span>
          </div>

          {leads.length === 0 ? (
            <div className="py-20 text-center text-gray-400">
              <p className="text-lg">No leads yet.</p>
              <p className="text-sm mt-1">They&apos;ll appear here once customers submit the quote form.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide">Date</th>
                    <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide">Contact</th>
                    <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide">Property</th>
                    <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide">Service</th>
                    <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wide">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4 text-gray-400 whitespace-nowrap">
                        {new Date(lead.created_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                        <br />
                        <span className="text-xs">
                          {new Date(lead.created_at).toLocaleTimeString("en-US", {
                            hour: "numeric",
                            minute: "2-digit",
                          })}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-navy">{lead.name}</p>
                        <a href={`mailto:${lead.email}`} className="flex items-center gap-1 text-blue-600 hover:underline text-xs mt-0.5">
                          <Mail className="w-3 h-3" />
                          {lead.email}
                        </a>
                        {lead.phone && (
                          <a href={`tel:${lead.phone}`} className="flex items-center gap-1 text-gray-400 hover:text-navy text-xs mt-0.5 transition-colors">
                            <Phone className="w-3 h-3" />
                            {lead.phone}
                          </a>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {lead.address && (
                          <div className="flex items-start gap-1 text-gray-600 text-xs">
                            <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0" />
                            {lead.address}
                          </div>
                        )}
                        {lead.property_type && (
                          <span className="mt-1.5 inline-block text-xs bg-navy/5 text-navy px-2 py-0.5 rounded-full capitalize">
                            {lead.property_type}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        {lead.service ? (
                          <div className="flex items-center gap-1.5 text-xs">
                            <Wrench className="w-3 h-3 text-gold" />
                            <span className="text-gray-700">{lead.service}</span>
                          </div>
                        ) : (
                          <span className="text-gray-300 text-xs">—</span>
                        )}
                      </td>
                      <td className="px-6 py-4 max-w-xs">
                        <p className="text-gray-500 text-xs line-clamp-2">
                          {lead.message || "—"}
                        </p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
