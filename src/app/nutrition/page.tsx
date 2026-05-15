"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import ProgressRing from "@/components/ui/ProgressRing";
import { Apple, Droplets, Flame, Beef, Wheat, Pill, AlertTriangle, Brain, CheckCircle, XCircle } from "lucide-react";
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const nutrients = [
  { name: "Protein", current: 52, target: 71, unit: "g", color: "#EF4444", icon: Beef },
  { name: "Iron", current: 21, target: 27, unit: "mg", color: "#F59E0B", icon: Pill },
  { name: "Calcium", current: 850, target: 1000, unit: "mg", color: "#2563EB", icon: Pill },
  { name: "Folic Acid", current: 550, target: 600, unit: "mcg", color: "#10B981", icon: Pill },
  { name: "Fiber", current: 22, target: 28, unit: "g", color: "#8B5CF6", icon: Wheat },
  { name: "Vitamin C", current: 72, target: 85, unit: "mg", color: "#F472B6", icon: Apple },
];

const meals = [
  { time: "Breakfast", emoji: "🌅", items: ["Ragi porridge with milk", "Banana", "Boiled egg"], cal: 380, status: "done" },
  { time: "Mid Morning", emoji: "☀️", items: ["Mixed nuts", "Orange juice"], cal: 180, status: "done" },
  { time: "Lunch", emoji: "🍱", items: ["Rice with dal", "Spinach sabzi", "Curd", "Salad"], cal: 520, status: "done" },
  { time: "Evening Snack", emoji: "🫖", items: ["Sprouted moong", "Buttermilk"], cal: 150, status: "upcoming" },
  { time: "Dinner", emoji: "🌙", items: ["Jowar roti", "Mixed veg curry", "Milk"], cal: 450, status: "upcoming" },
];

const safeFood = [
  { name: "Spinach & Leafy Greens", safe: true, reason: "Rich in iron and folic acid" },
  { name: "Lentils & Dals", safe: true, reason: "Excellent protein source" },
  { name: "Milk & Curd", safe: true, reason: "Calcium for baby's bones" },
  { name: "Ragi (Finger Millet)", safe: true, reason: "Rich in calcium and iron" },
  { name: "Raw Papaya", safe: false, reason: "May cause uterine contractions" },
  { name: "Excess Caffeine", safe: false, reason: "Can affect baby's development" },
  { name: "Raw Eggs", safe: false, reason: "Risk of salmonella infection" },
  { name: "Ajinomoto / MSG", safe: false, reason: "Can harm fetal development" },
];

export default function NutritionPage() {
  const totalCal = meals.filter(m => m.status === "done").reduce((a, m) => a + m.cal, 0);
  const targetCal = 2200;

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: "'Outfit', sans-serif" }}>
          🥗 Nutrition AI
        </h1>
        <p className="text-gray-500 mt-1">AI-powered meal planning for a healthy pregnancy</p>
      </motion.div>

      {/* Calorie Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
          <GlassCard className="text-center">
            <ProgressRing progress={Math.round((totalCal / targetCal) * 100)} size={100} />
            <p className="text-sm font-medium text-gray-800 mt-2">{totalCal} / {targetCal} kcal</p>
            <p className="text-xs text-gray-500">Calories Today</p>
          </GlassCard>
        </motion.div>
        {[
          { icon: Beef, label: "Protein", value: "52g / 71g", pct: 73, color: "#EF4444" },
          { icon: Droplets, label: "Hydration", value: "6 / 8 glasses", pct: 75, color: "#06B6D4" },
          { icon: Flame, label: "Iron", value: "21 / 27 mg", pct: 78, color: "#F59E0B" },
        ].map((s, i) => (
          <motion.div key={s.label} initial="hidden" animate="visible" variants={fadeUp} custom={i + 2}>
            <GlassCard>
              <div className="flex items-center gap-3 mb-3">
                <s.icon className="w-5 h-5" style={{ color: s.color }} />
                <span className="text-sm font-medium text-gray-600">{s.label}</span>
              </div>
              <p className="text-lg font-bold text-gray-800">{s.value}</p>
              <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full" style={{ background: s.color }}
                  initial={{ width: "0%" }} animate={{ width: `${s.pct}%` }} transition={{ duration: 1 }} />
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Nutrient Bars */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5}>
        <GlassCard>
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Apple className="w-5 h-5 text-soft-green" /> Nutrient Tracking
          </h3>
          <div className="space-y-4">
            {nutrients.map((n) => (
              <div key={n.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700 font-medium">{n.name}</span>
                  <span className="text-xs text-gray-500">{n.current} / {n.target} {n.unit}</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div className="h-full rounded-full" style={{ background: n.color }}
                    initial={{ width: "0%" }} animate={{ width: `${Math.min((n.current / n.target) * 100, 100)}%` }}
                    transition={{ duration: 1, delay: 0.2 }} />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Meal Plan */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={6}>
        <GlassCard>
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Flame className="w-5 h-5 text-orange-500" /> Today&apos;s Meal Plan
          </h3>
          <div className="space-y-3">
            {meals.map((m, i) => (
              <div key={i} className={`p-4 rounded-xl border ${
                m.status === "done" ? "bg-green-50/50 border-green-200/30" : "bg-gray-50/50 border-gray-200/30"
              }`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-800">{m.emoji} {m.time}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{m.cal} kcal</span>
                    {m.status === "done" && <CheckCircle className="w-4 h-4 text-green-500" />}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {m.items.map((item) => (
                    <span key={item} className="text-xs px-2 py-1 rounded-lg bg-white/70 text-gray-600 border border-gray-200/50">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Safe / Unsafe Foods */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={7}>
        <GlassCard>
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5 text-cyan-glow" /> Food Safety Guide
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-semibold text-green-700 mb-3 flex items-center gap-1">
                <CheckCircle className="w-4 h-4" /> Safe to Eat
              </h4>
              <div className="space-y-2">
                {safeFood.filter(f => f.safe).map((f) => (
                  <div key={f.name} className="p-2 rounded-lg bg-green-50 border border-green-200/30">
                    <p className="text-sm font-medium text-gray-800">{f.name}</p>
                    <p className="text-xs text-gray-500">{f.reason}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-red-700 mb-3 flex items-center gap-1">
                <XCircle className="w-4 h-4" /> Avoid
              </h4>
              <div className="space-y-2">
                {safeFood.filter(f => !f.safe).map((f) => (
                  <div key={f.name} className="p-2 rounded-lg bg-red-50 border border-red-200/30">
                    <p className="text-sm font-medium text-gray-800">{f.name}</p>
                    <p className="text-xs text-red-500">{f.reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
