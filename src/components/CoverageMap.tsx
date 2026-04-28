"use client";

import { useEffect, useRef } from "react";

// Peninsula coverage zones: [lat, lng, city, tier]
// tier: 1 = primary, 2 = secondary
const coverageAreas = [
  [37.5630, -122.0361, "Mountain View", 1],
  [37.4419, -122.1430, "Menlo Park", 1],
  [37.4418, -122.1430, "Palo Alto", 1],
  [37.5741, -122.0574, "Los Altos", 1],
  [37.4785, -122.2477, "Redwood City", 1],
  [37.5050, -122.2606, "San Carlos", 1],
  [37.5201, -122.2758, "Belmont", 1],
  [37.5485, -122.3021, "San Mateo", 1],
  [37.5841, -122.3651, "Burlingame", 1],
  [37.5716, -122.3558, "Hillsborough", 1],
] as const;

export default function CoverageMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<ReturnType<typeof import("leaflet").map> | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;
    let mounted = true;

    import("leaflet").then((L) => {
      if (!mounted || !mapRef.current) return;

      // Guard against "Map container is already initialized" in strict mode / HMR
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((mapRef.current as any)._leaflet_id) return;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapRef.current, {
        center: [37.52, -122.25],
        zoom: 11,
        zoomControl: true,
        scrollWheelZoom: false,
      });

      mapInstanceRef.current = map;

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
        {
          attribution:
            '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> © <a href="https://carto.com/">CARTO</a>',
          maxZoom: 19,
        }
      ).addTo(map);

      const primaryIcon = L.divIcon({
        className: "",
        html: `<div style="width:14px;height:14px;border-radius:50%;background:#C9A84C;border:2px solid #0E2240;box-shadow:0 2px 6px rgba(14,34,64,0.4)"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      const secondaryIcon = L.divIcon({
        className: "",
        html: `<div style="width:10px;height:10px;border-radius:50%;background:#0E2240;border:2px solid #C9A84C;box-shadow:0 2px 4px rgba(14,34,64,0.3)"></div>`,
        iconSize: [10, 10],
        iconAnchor: [5, 5],
      });

      coverageAreas.forEach(([lat, lng, city, tier]) => {
        const icon = tier === 1 ? primaryIcon : secondaryIcon;
        L.marker([lat as number, lng as number], { icon })
          .addTo(map)
          .bindPopup(
            `<b style="color:#0E2240">${city}</b><br/><span style="color:#666;font-size:12px">${
              tier === 1 ? "Primary Service Area" : "Extended Coverage"
            }</span>`,
            { closeButton: false }
          );
      });
    });

    return () => {
      mounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <section id="coverage" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-gold font-semibold tracking-widest text-sm uppercase mb-2">
            Where We Work
          </p>
          <h2 className="section-title">Bay Area Coverage</h2>
          <p className="section-subtitle">
            From Marin to the Peninsula and across the East Bay — we cover the
            entire Bay Area. Not sure if we reach you? Just call.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          {/* Legend + city list */}
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="font-bold text-navy mb-4">Service Areas</h3>
              <div className="space-y-3 mb-5">
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-3.5 h-3.5 rounded-full bg-gold border-2 border-navy flex-shrink-0" />
                  <span className="text-gray-700 font-medium">Primary Area</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-navy border-2 border-gold flex-shrink-0" />
                  <span className="text-gray-700 font-medium">Extended Coverage</span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-1">
                {[
                  "Marin County",
                  "San Francisco",
                  "East Bay",
                  "Peninsula",
                  "South Bay",
                ].map((region) => (
                  <div key={region} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-gold">✓</span>
                    {region}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-navy rounded-2xl p-6 text-white">
              <p className="font-bold mb-2">Outside our zone?</p>
              <p className="text-white/70 text-sm mb-4">
                We may still be able to help. Give us a call and we&apos;ll
                work something out.
              </p>
              <a href="tel:+14156095532" className="btn-gold text-sm py-2 w-full justify-center">
                (415) 609-5532
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-2">
            <div
              ref={mapRef}
              className="w-full h-[450px] rounded-2xl border border-gray-200 shadow-md overflow-hidden"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
