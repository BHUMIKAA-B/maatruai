"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const locations = [
  { lat: 16.2076, lng: 77.3463, name: "Raichur District Hospital", type: "hospital" },
  { lat: 16.2120, lng: 77.3500, name: "Community Health Center", type: "phc" },
  { lat: 16.2050, lng: 77.3420, name: "Maatru Clinic", type: "hospital" },
  { lat: 16.2090, lng: 77.3440, name: "Jan Aushadhi Pharmacy", type: "pharmacy" },
  { lat: 16.2150, lng: 77.3550, name: "108 Ambulance Station", type: "ambulance" },
  { lat: 16.2000, lng: 77.3600, name: "Arogya PHC", type: "phc" },
];

const iconColors: Record<string, string> = {
  hospital: "#EF4444",
  phc: "#10B981",
  pharmacy: "#8B5CF6",
  ambulance: "#F59E0B",
};

function createIcon(type: string) {
  const color = iconColors[type] || "#2563EB";
  return L.divIcon({
    className: "",
    html: `<div style="width:32px;height:32px;border-radius:50%;background:${color};border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center;">
      <div style="width:8px;height:8px;border-radius:50%;background:white;"></div>
    </div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

export default function MapView() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current).setView([16.2076, 77.3463], 14);
    mapInstance.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    // User location marker
    const userIcon = L.divIcon({
      className: "",
      html: `<div style="width:20px;height:20px;border-radius:50%;background:#2563EB;border:4px solid white;box-shadow:0 0 0 4px rgba(37,99,235,0.3), 0 2px 8px rgba(0,0,0,0.3);"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });
    L.marker([16.2076, 77.3463], { icon: userIcon }).addTo(map).bindPopup("<b>You are here</b>");

    // Add facility markers
    locations.forEach((loc) => {
      L.marker([loc.lat, loc.lng], { icon: createIcon(loc.type) })
        .addTo(map)
        .bindPopup(`<b>${loc.name}</b><br/><span style="text-transform:capitalize">${loc.type}</span>`);
    });

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  return <div ref={mapRef} className="h-96 md:h-[500px] w-full rounded-2xl z-0" />;
}
