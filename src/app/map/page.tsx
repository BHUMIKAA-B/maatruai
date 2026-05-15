"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { MapPin, Hospital, Pill, Siren, Filter, Navigation, Clock, Phone, Star } from "lucide-react";

// Lazy load map to avoid SSR issues
const MapComponent = dynamic(() => import("@/components/map/MapView"), { ssr: false, loading: () => <div className="h-96 rounded-2xl skeleton" /> });

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const filters = [
  { id: "all", label: "All", icon: MapPin, color: "#2563EB" },
  { id: "hospital", label: "Hospitals", icon: Hospital, color: "#EF4444" },
  { id: "phc", label: "PHCs", icon: Hospital, color: "#10B981" },
  { id: "pharmacy", label: "Pharmacies", icon: Pill, color: "#8B5CF6" },
  { id: "ambulance", label: "Ambulances", icon: Siren, color: "#F59E0B" },
];

const facilities = [
  { name: "Raichur District Hospital", type: "hospital", dist: "3.2 km", rating: 4.2, phone: "+91 8532 234567", open: true },
  { name: "Community Health Center", type: "phc", dist: "2.3 km", rating: 3.8, phone: "+91 8532 345678", open: true },
  { name: "Maatru Clinic", type: "hospital", dist: "1.5 km", rating: 4.5, phone: "+91 8532 456789", open: true },
  { name: "Jan Aushadhi Pharmacy", type: "pharmacy", dist: "0.8 km", rating: 4.0, phone: "+91 8532 567890", open: true },
  { name: "108 Ambulance Station", type: "ambulance", dist: "4.1 km", rating: 4.3, phone: "108", open: true },
  { name: "Arogya PHC", type: "phc", dist: "5.2 km", rating: 3.5, phone: "+91 8532 678901", open: false },
];

export default function MapPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filtered = activeFilter === "all" ? facilities : facilities.filter((f) => f.type === activeFilter);

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: "'Outfit', sans-serif" }}>
          🗺️ Healthcare Map
        </h1>
        <p className="text-gray-500 mt-1">Find nearby hospitals, PHCs, pharmacies, and ambulances</p>
      </motion.div>

      {/* Filters */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1} className="flex gap-2 overflow-x-auto pb-2">
        {filters.map((f) => (
          <button key={f.id} onClick={() => setActiveFilter(f.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
              activeFilter === f.id
                ? "text-white shadow-lg"
                : "bg-white/80 text-gray-600 border border-gray-200 hover:bg-gray-50"
            }`}
            style={activeFilter === f.id ? { background: f.color } : {}}>
            <f.icon className="w-4 h-4" />
            {f.label}
          </button>
        ))}
      </motion.div>

      {/* Map */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}>
        <GlassCard className="!p-0 overflow-hidden">
          <MapComponent />
        </GlassCard>
      </motion.div>

      {/* Facilities List */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}>
        <h2 className="text-lg font-bold text-gray-800 mb-4">Nearby Facilities</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((f, i) => (
            <GlassCard key={i} className="cursor-pointer">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  f.type === "hospital" ? "bg-red-50" : f.type === "phc" ? "bg-green-50" : f.type === "pharmacy" ? "bg-purple-50" : "bg-amber-50"
                }`}>
                  {f.type === "hospital" ? <Hospital className="w-6 h-6 text-red-500" /> :
                   f.type === "phc" ? <Hospital className="w-6 h-6 text-green-500" /> :
                   f.type === "pharmacy" ? <Pill className="w-6 h-6 text-purple-500" /> :
                   <Siren className="w-6 h-6 text-amber-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm">{f.name}</p>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500 flex-wrap">
                    <span className="flex items-center gap-1"><Navigation className="w-3 h-3" />{f.dist}</span>
                    <span className="flex items-center gap-1"><Star className="w-3 h-3 text-yellow-400" />{f.rating}</span>
                    <span className={`flex items-center gap-1 ${f.open ? "text-green-600" : "text-red-500"}`}>
                      <Clock className="w-3 h-3" />{f.open ? "Open" : "Closed"}
                    </span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button className="px-3 py-1.5 rounded-lg bg-medical-blue text-white text-xs font-medium cursor-pointer hover:bg-medical-blue-dark flex items-center gap-1">
                      <Phone className="w-3 h-3" /> Call
                    </button>
                    <button className="px-3 py-1.5 rounded-lg bg-soft-green text-white text-xs font-medium cursor-pointer hover:bg-soft-green-light flex items-center gap-1">
                      <Navigation className="w-3 h-3" /> Directions
                    </button>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
