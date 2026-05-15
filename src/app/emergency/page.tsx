"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { AlertTriangle, Phone, MapPin, Navigation, Users, Siren, Clock, Heart, Shield, Hospital } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const emergencyContacts = [
  { name: "Ambulance", number: "108", icon: Siren, color: "#EF4444" },
  { name: "Women Helpline", number: "181", icon: Phone, color: "#8B5CF6" },
  { name: "Child Helpline", number: "1098", icon: Heart, color: "#F472B6" },
  { name: "Police", number: "100", icon: Shield, color: "#2563EB" },
];

const nearbyHospitals = [
  { name: "Raichur District Hospital", dist: "3.2 km", time: "12 min", type: "Government", beds: 15 },
  { name: "Community Health Center", dist: "2.3 km", time: "8 min", type: "PHC", beds: 5 },
  { name: "Maatru Clinic", dist: "1.5 km", time: "5 min", type: "Private", beds: 8 },
];

export default function EmergencyPage() {
  const [activated, setActivated] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const activateSOS = () => {
    if (activated) return;
    setCountdown(5);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          setActivated(true);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
        <h1 className="text-2xl md:text-3xl font-bold text-red-600" style={{ fontFamily: "'Outfit', sans-serif" }}>
          🆘 Emergency SOS
        </h1>
        <p className="text-gray-500 mt-1">One-tap emergency assistance with location sharing</p>
      </motion.div>

      {/* Giant SOS Button */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1} className="flex justify-center py-8">
        <div className="relative">
          {/* Pulse rings */}
          {[1, 2, 3].map((ring) => (
            <motion.div key={ring} className="absolute inset-0 rounded-full border-2 border-red-500/30"
              animate={{ scale: [1, 1.5 + ring * 0.3], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: ring * 0.4 }} />
          ))}

          <motion.button onClick={activateSOS} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className={`relative w-40 h-40 md:w-52 md:h-52 rounded-full flex flex-col items-center justify-center gap-2 text-white font-bold text-2xl cursor-pointer shadow-2xl ${
              activated ? "bg-green-500 shadow-green-500/50" : "bg-gradient-to-br from-red-500 to-red-700 shadow-red-500/50 animate-[sos-pulse_1.5s_ease-in-out_infinite]"
            }`}>
            {countdown !== null ? (
              <span className="text-5xl font-bold">{countdown}</span>
            ) : activated ? (
              <>
                <Shield className="w-10 h-10" />
                <span className="text-lg">Help Sent!</span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-10 h-10" />
                <span>SOS</span>
                <span className="text-xs font-normal opacity-80">Tap for Emergency</span>
              </>
            )}
          </motion.button>
        </div>
      </motion.div>

      {/* SOS Activated Alert */}
      <AnimatePresence>
        {activated && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <GlassCard className="!bg-green-50 border-green-300">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center animate-pulse">
                  <Navigation className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-green-700">Emergency Alert Sent! ✅</h3>
                  <p className="text-sm text-green-600">Your location has been shared with emergency services and contacts.</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Emergency Quick Contacts */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}>
        <h2 className="text-lg font-bold text-gray-800 mb-4">Quick Call</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {emergencyContacts.map((c) => (
            <GlassCard key={c.name} className="text-center cursor-pointer" glowColor="pink">
              <div className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-3" style={{ background: c.color + "15" }}>
                <c.icon className="w-7 h-7" style={{ color: c.color }} />
              </div>
              <p className="font-semibold text-gray-800 text-sm">{c.name}</p>
              <p className="text-2xl font-bold mt-1" style={{ color: c.color }}>{c.number}</p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                className="mt-3 w-full py-2 rounded-xl text-white text-sm font-medium cursor-pointer" style={{ background: c.color }}>
                📞 Call Now
              </motion.button>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Nearby Hospitals */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}>
        <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Hospital className="w-5 h-5 text-medical-blue" /> Nearest Hospitals
        </h2>
        <div className="space-y-3">
          {nearbyHospitals.map((h, i) => (
            <GlassCard key={i} className="flex items-center gap-4 cursor-pointer">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-medical-blue" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{h.name}</p>
                <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                  <span className="flex items-center gap-1"><Navigation className="w-3 h-3" />{h.dist}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{h.time}</span>
                  <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">{h.type}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400">Available Beds</p>
                <p className="text-lg font-bold text-soft-green">{h.beds}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </motion.div>

      {/* Emergency Contacts List */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4}>
        <GlassCard>
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-warm-pink" /> My Emergency Contacts
          </h3>
          <div className="space-y-3">
            {[
              { name: "Ramesh Kumar (Husband)", phone: "+91 98765 43210" },
              { name: "Dr. Priya Sharma", phone: "+91 87654 32109" },
              { name: "ASHA Worker - Kavitha", phone: "+91 76543 21098" },
            ].map((c, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-blue-cyan flex items-center justify-center text-white text-sm font-bold">
                    {c.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{c.name}</p>
                    <p className="text-xs text-gray-500">{c.phone}</p>
                  </div>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-green-500 text-white text-xs font-medium cursor-pointer hover:bg-green-600">
                  📞 Call
                </button>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
