"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import ProgressRing from "@/components/ui/ProgressRing";
import {
  Baby, Heart, AlertTriangle, Apple, Dumbbell, Stethoscope,
  Calendar, Brain, ChevronRight, Pill, Moon, Droplets,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const weeklyData = [
  { week: 20, size: "Banana", weight: "260g", length: "25cm", dev: "Baby can hear sounds" },
  { week: 21, size: "Carrot", weight: "340g", length: "27cm", dev: "Eyebrows forming" },
  { week: 22, size: "Papaya", weight: "430g", length: "28cm", dev: "Taste buds developing" },
  { week: 23, size: "Mango", weight: "500g", length: "29cm", dev: "Fingerprints forming" },
  { week: 24, size: "Corn 🌽", weight: "600g", length: "30cm", dev: "Lungs developing" },
  { week: 25, size: "Cauliflower", weight: "680g", length: "34cm", dev: "Fat deposits increasing" },
];

const healthTips = [
  { icon: Apple, title: "Eat iron-rich foods", desc: "Include spinach, lentils, and fortified cereals", color: "#10B981" },
  { icon: Droplets, title: "Stay hydrated", desc: "Drink 8-10 glasses of water daily", color: "#06B6D4" },
  { icon: Moon, title: "Rest well", desc: "Get 8-9 hours of sleep, nap if needed", color: "#8B5CF6" },
  { icon: Dumbbell, title: "Gentle exercise", desc: "Walking 30 min daily is recommended", color: "#F59E0B" },
];

const warnings = [
  "Severe headache or blurred vision",
  "Sudden swelling of face or hands",
  "Heavy vaginal bleeding",
  "Severe abdominal pain",
  "Reduced baby movement",
];

export default function PregnancyPage() {
  const currentWeek = 24;
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: "'Outfit', sans-serif" }}>
          🤰 Pregnancy Tracker
        </h1>
        <p className="text-gray-500 mt-1">Week {currentWeek} • 2nd Trimester • 112 days to go</p>
      </motion.div>

      {/* Trimester Progress */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-medical-blue" /> Trimester Progress
            </h3>
            <span className="text-sm text-gray-500">Week {currentWeek}/40</span>
          </div>
          <div className="relative h-4 bg-gray-100 rounded-full overflow-hidden">
            <motion.div className="absolute inset-y-0 left-0 rounded-full" style={{ background: "linear-gradient(90deg, #F472B6, #2563EB, #06B6D4, #10B981)" }}
              initial={{ width: "0%" }} animate={{ width: "60%" }} transition={{ duration: 1.5, ease: [0, 0, 0.2, 1] }} />
            {[33, 66].map((pos) => (
              <div key={pos} className="absolute top-0 bottom-0 w-0.5 bg-white/80" style={{ left: `${pos}%` }} />
            ))}
          </div>
          <div className="flex justify-between mt-3 text-xs text-gray-500">
            <span className="text-pink-500 font-medium">1st Trimester ✅</span>
            <span className="text-medical-blue font-medium">2nd Trimester 🔄</span>
            <span>3rd Trimester ⏳</span>
          </div>
        </GlassCard>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Current Week Card */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={2}>
          <GlassCard className="text-center h-full">
            <div className="text-6xl mb-4">🌽</div>
            <h3 className="text-xl font-bold text-gray-800">Week {currentWeek}</h3>
            <p className="text-gray-500 text-sm mt-1">Baby is the size of a corn!</p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              <div className="p-3 rounded-xl bg-pink-50 border border-pink-200/30">
                <p className="text-xs text-gray-500">Weight</p>
                <p className="text-lg font-bold text-pink-600">600g</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200/30">
                <p className="text-xs text-gray-500">Length</p>
                <p className="text-lg font-bold text-blue-600">30cm</p>
              </div>
            </div>
            <div className="mt-4 p-3 rounded-xl bg-cyan-50 border border-cyan-200/30">
              <p className="text-xs text-gray-500">Development</p>
              <p className="text-sm font-medium text-cyan-700 mt-1">Lungs are developing rapidly 🫁</p>
            </div>
          </GlassCard>
        </motion.div>

        {/* Pregnancy Progress Ring */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3}>
          <GlassCard className="text-center h-full flex flex-col items-center justify-center">
            <ProgressRing progress={60} size={160} sublabel="Week 24/40" />
            <h3 className="text-lg font-bold text-gray-800 mt-4">Overall Progress</h3>
            <p className="text-sm text-gray-500 mt-1">You&apos;re doing amazing! 💪</p>
            <div className="mt-4 p-3 rounded-xl bg-medical-blue/5 border border-medical-blue/10 w-full">
              <div className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-medical-blue" />
                <span className="text-sm text-medical-blue font-medium">Next checkup: May 15</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* AI Health Tips */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={4}>
          <GlassCard className="h-full">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-cyan-glow" /> AI Health Tips
            </h3>
            <div className="space-y-3">
              {healthTips.map((tip) => (
                <div key={tip.title} className="flex items-start gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: tip.color + "15" }}>
                    <tip.icon className="w-4 h-4" style={{ color: tip.color }} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{tip.title}</p>
                    <p className="text-xs text-gray-500">{tip.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Week-by-Week Timeline */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5}>
        <GlassCard>
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Baby className="w-5 h-5 text-warm-pink" /> Week-by-Week Growth
          </h3>
          <div className="space-y-4">
            {weeklyData.map((w) => (
              <motion.div key={w.week} className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                w.week === currentWeek ? "bg-medical-blue/5 border-medical-blue/30 shadow-sm" : "bg-white/50 border-gray-100 hover:bg-gray-50"
              }`} whileHover={{ x: 4 }}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold flex-shrink-0 ${
                  w.week === currentWeek ? "gradient-blue-cyan text-white" : w.week < currentWeek ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                }`}>
                  {w.week < currentWeek ? "✓" : w.week}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-800">Week {w.week}</p>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{w.size}</span>
                    {w.week === currentWeek && <span className="text-xs px-2 py-0.5 rounded-full bg-medical-blue text-white">Current</span>}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">{w.dev}</p>
                </div>
                <div className="hidden sm:flex gap-4 text-sm text-gray-500">
                  <span>{w.weight}</span>
                  <span>{w.length}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Emergency Warnings */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={6}>
        <GlassCard className="border-red-200/50 !bg-red-50/30">
          <h3 className="font-bold text-red-700 mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" /> Emergency Warning Signs
          </h3>
          <p className="text-sm text-red-600 mb-3">Visit nearest hospital immediately if you experience:</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {warnings.map((w) => (
              <div key={w} className="flex items-center gap-2 p-2 rounded-lg bg-red-100/50">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                <span className="text-sm text-red-700">{w}</span>
              </div>
            ))}
          </div>
          <button className="mt-4 px-6 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold cursor-pointer hover:bg-red-600 transition-colors animate-[sos-pulse_2s_ease-in-out_infinite]">
            🆘 Emergency SOS
          </button>
        </GlassCard>
      </motion.div>
    </div>
  );
}
