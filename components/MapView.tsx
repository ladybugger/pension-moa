"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { Pension } from "@/lib/types";

// Fix default marker icons in Next.js / Leaflet
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapViewProps {
  pensions: Pension[];
  onPensionSelect: (p: Pension) => void;
}

function FlyTo({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 12, { duration: 0.8 });
    }
  }, [center, map]);
  return null;
}

export function MapView({ pensions, onPensionSelect }: MapViewProps) {
  const center: [number, number] = pensions.length > 0
    ? [pensions[0].lat, pensions[0].lng]
    : [36.5, 127.8]; // Korea center

  return (
    <div className="h-[520px] w-full overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm">
      <MapContainer
        center={center}
        zoom={7}
        style={{ height: "100%", width: "100%", background: "#E8E4D9" }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FlyTo center={pensions.length === 1 ? [pensions[0].lat, pensions[0].lng] : null} />

        {pensions.map((p) => (
          <Marker
            key={p.id}
            position={[p.lat, p.lng]}
            icon={icon}
            eventHandlers={{
              click: () => onPensionSelect(p),
            }}
          >
            <Popup>
              <div className="min-w-[210px]">
                <div className="font-semibold text-base">{p.name}</div>
                <div className="text-xs text-[var(--text-muted)]">{p.region}</div>
                <div className="mt-1 text-sm">{p.shortDesc}</div>
                <button
                  onClick={() => onPensionSelect(p)}
                  className="mt-2 w-full rounded-lg bg-[var(--accent)] py-1.5 text-sm font-medium text-white hover:bg-[#0C5F59]"
                >
                  자세히 보기
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
