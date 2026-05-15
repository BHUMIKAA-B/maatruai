"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { TrendingUp, Baby, AlertTriangle, Brain, Heart, Ruler, Weight, Activity } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const weightData = [
  { month: "Birth", actual: 3.0, who50: 3.3, who3: 2.5, who97: 4.3 },
  { month: "1m", actual: 4.1, who50: 4.5, who3: 3.4, who97: 5.8 },
  { month: "2m", actual: 5.2, who50: 5.6, who3: 4.3, who97: 7.1 },
  { month: "3m", actual: 6.0, who50: 6.4, who3: 5.0, who97: 8.0 },
  { month: "4m", actual: 6.8, who50: 7.0, who3: 5.6, who97: 8.7 },
];

const heightData = [
  { month: "Birth", actual: 49, who50: 50, who3: 46, who97: 54 },
  { month: "1m", actual: 53, who50: 54, who3: 50, who97: 58 },
  { month: "2m", actual: 56, who50: 58, who3: 53, who97: 62 },
  { month: "3m", actual: 60, who50: 61, who3: 56, who97: 65 },
  { month: "4m", actual: 63, who50: 63, who3: 59, who97: 68 },
];

const milestones = [
  { age: "1 month", skill: "Lifts head briefly", status: "done" },
  { age: "2 months", skill: "Social smile", status: "done" },
  { age: "3 months", skill: "Holds head steady", status: "done" },
  { age: "4 months", skill: "Reaches for objects", status: "current" },
  { age: "5 months", skill: "Rolls over", status: "pending" },
  { age: "6 months", skill: "Sits with support", status: "pending" },
];

export default function GrowthPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: "'Outfit', sans-serif" }}>
          📈 Child Growth Monitor
        </h1>
        <p className="text-gray-500 mt-1">Arya • 4 months old • Born Jan 15, 2026</p>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Weight, label: "Weight", value: "6.8 kg", sub: "50th percentile", color: "#2563EB", bg: "from-blue-50 to-blue-100" },
          { icon: Ruler, label: "Height", value: "63 cm", sub: "45th percentile", color: "#10B981", bg: "from-green-50 to-green-100" },
          { icon: Activity, label: "BMI", value: "17.1", sub: "Healthy", color: "#06B6D4", bg: "from-cyan-50 to-cyan-100" },
          { icon: Heart, label: "Health", value: "Excellent", sub: "No concerns", color: "#F472B6", bg: "from-pink-50 to-pink-100" },
        ].map((s, i) => (
          <motion.div key={s.label} initial="hidden" animate="visible" variants={fadeUp} custom={i + 1}>
            <GlassCard>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon className="w-5 h-5" style={{ color: s.color }} />
              </div>
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-xl font-bold text-gray-800">{s.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weight Chart */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5}>
          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Weight className="w-5 h-5 text-medical-blue" /> Weight vs WHO Standards
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weightData}>
                  <defs>
                    <linearGradient id="whoRange" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.1} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} unit=" kg" />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
                  <Area type="monotone" dataKey="who97" stroke="none" fill="url(#whoRange)" />
                  <Area type="monotone" dataKey="who3" stroke="none" fill="transparent" />
                  <Line type="monotone" dataKey="who50" stroke="#10B981" strokeWidth={1.5} strokeDasharray="5 5" dot={false} name="WHO 50th" />
                  <Line type="monotone" dataKey="who97" stroke="#10B981" strokeWidth={1} strokeDasharray="3 3" dot={false} name="WHO 97th" />
                  <Line type="monotone" dataKey="who3" stroke="#10B981" strokeWidth={1} strokeDasharray="3 3" dot={false} name="WHO 3rd" />
                  <Line type="monotone" dataKey="actual" stroke="#2563EB" strokeWidth={3} dot={{ fill: "#2563EB", r: 5 }} name="Your Baby" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="flex gap-4 mt-3 text-xs text-gray-500">
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-medical-blue" />Your Baby</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-soft-green border-dashed" style={{ borderBottom: "1.5px dashed #10B981" }} />WHO 50th</span>
            </div>
          </GlassCard>
        </motion.div>

        {/* Height Chart */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={6}>
          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Ruler className="w-5 h-5 text-soft-green" /> Height vs WHO Standards
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={heightData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} unit=" cm" />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                  <Line type="monotone" dataKey="who50" stroke="#10B981" strokeWidth={1.5} strokeDasharray="5 5" dot={false} />
                  <Line type="monotone" dataKey="actual" stroke="#06B6D4" strokeWidth={3} dot={{ fill: "#06B6D4", r: 5 }} name="Your Baby" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Milestones */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={7}>
        <GlassCard>
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Baby className="w-5 h-5 text-warm-pink" /> Development Milestones
          </h3>
          <div className="space-y-3">
            {milestones.map((m, i) => (
              <div key={i} className={`flex items-center gap-4 p-3 rounded-xl border ${
                m.status === "done" ? "bg-green-50/50 border-green-200/30" :
                m.status === "current" ? "bg-blue-50/50 border-blue-200/30" :
                "bg-gray-50/50 border-gray-200/30"
              }`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  m.status === "done" ? "bg-green-500 text-white" :
                  m.status === "current" ? "bg-medical-blue text-white animate-pulse" :
                  "bg-gray-200 text-gray-500"
                }`}>
                  {m.status === "done" ? "✓" : m.status === "current" ? "→" : "○"}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{m.skill}</p>
                  <p className="text-xs text-gray-500">{m.age}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* AI Growth Analysis */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={8}>
        <GlassCard className="!bg-gradient-to-r from-cyan-50/50 to-blue-50/50">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl gradient-blue-cyan flex items-center justify-center flex-shrink-0">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">AI Growth Analysis</h3>
              <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                Your baby&apos;s growth is tracking well along the 50th percentile. Weight gain of 6.8 kg at 4 months is healthy.
                Continue exclusive breastfeeding. No signs of malnutrition detected. Next growth check recommended at 6 months. 🌟
              </p>
              <div className="flex gap-3 mt-4">
                <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700 font-medium">✅ Normal Growth</span>
                <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium">📊 50th Percentile</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
