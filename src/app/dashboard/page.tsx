"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import ProgressRing from "@/components/ui/ProgressRing";
import {
  Baby, Heart, Droplets, Syringe, AlertTriangle, Apple,
  Calendar, Activity, TrendingUp, Brain, Shield, Thermometer,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line,
} from "recharts";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const weightData = [
  { week: "W18", weight: 0.19 }, { week: "W20", weight: 0.26 },
  { week: "W22", weight: 0.43 }, { week: "W24", weight: 0.6 },
  { week: "W26", weight: 0.76 }, { week: "W28", weight: 1.0 },
];

const nutritionData = [
  { name: "Protein", value: 78, target: 100 },
  { name: "Iron", value: 65, target: 100 },
  { name: "Calcium", value: 88, target: 100 },
  { name: "Folic Acid", value: 92, target: 100 },
];

const vitalData = [
  { time: "6am", bp: 110, hr: 72 }, { time: "9am", bp: 115, hr: 78 },
  { time: "12pm", bp: 118, hr: 82 }, { time: "3pm", bp: 112, hr: 76 },
  { time: "6pm", bp: 120, hr: 80 }, { time: "9pm", bp: 108, hr: 70 },
];

const quickStats = [
  { icon: Baby, label: "Baby Size", value: "Corn 🌽", color: "#F472B6", bg: "from-pink-50 to-pink-100" },
  { icon: Heart, label: "Heart Rate", value: "142 bpm", color: "#EF4444", bg: "from-red-50 to-red-100" },
  { icon: Droplets, label: "Hydration", value: "6/8 glasses", color: "#06B6D4", bg: "from-cyan-50 to-cyan-100" },
  { icon: Apple, label: "Nutrition", value: "Good", color: "#10B981", bg: "from-green-50 to-green-100" },
];

const upcomingVaccines = [
  { name: "Hepatitis B - Dose 2", date: "May 12, 2026", status: "upcoming" },
  { name: "DPT - Dose 1", date: "May 20, 2026", status: "upcoming" },
  { name: "OPV - Dose 2", date: "May 20, 2026", status: "upcoming" },
];

const riskAlerts = [
  { level: "low", title: "Blood Pressure Normal", desc: "120/80 mmHg — within healthy range", icon: Activity },
  { level: "medium", title: "Iron Levels Slightly Low", desc: "Consider adding spinach and beetroot to diet", icon: Thermometer },
];

export default function DashboardPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      {/* Welcome Header */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Good Morning, Anita! 🌸
            </h1>
            <p className="text-gray-500 mt-1">Week 24 of your pregnancy journey</p>
          </div>
          <div className="flex items-center gap-3">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-xl bg-red-500/10 text-red-500 text-sm font-semibold flex items-center gap-2 cursor-pointer animate-pulse">
              <AlertTriangle className="w-4 h-4" />
              SOS
            </motion.button>
            <div className="px-4 py-2 rounded-xl bg-medical-blue/10 text-medical-blue text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>Due: Aug 15, 2026</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, i) => (
          <motion.div key={stat.label} initial="hidden" animate="visible" variants={fadeUp} custom={i + 1}>
            <GlassCard className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                <p className="text-lg font-bold text-gray-800">{stat.value}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Pregnancy Progress */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5} className="lg:col-span-1">
          <GlassCard className="text-center">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
              <Baby className="w-5 h-5 text-warm-pink" />
              Pregnancy Progress
            </h3>
            <ProgressRing progress={60} size={140} label="Week 24 of 40" sublabel="2nd Trimester" />
            <div className="mt-6 grid grid-cols-3 gap-3">
              {["1st", "2nd", "3rd"].map((tri, i) => (
                <div key={tri} className={`py-2 rounded-xl text-xs font-medium ${
                  i <= 1 ? "bg-soft-green/10 text-green-700" : "bg-gray-100 text-gray-500"
                }`}>
                  {tri} Trimester {i < 1 ? "✅" : i === 1 ? "🔄" : "⏳"}
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Baby Weight Chart */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={6} className="lg:col-span-2">
          <GlassCard>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-glow" />
              Baby Growth Trend
            </h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weightData}>
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="week" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} unit=" kg" />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }} />
                  <Area type="monotone" dataKey="weight" stroke="#06B6D4" strokeWidth={3} fill="url(#weightGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Nutrition Tracker */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={7}>
          <GlassCard>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Apple className="w-5 h-5 text-soft-green" />
              Nutrition Today
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={nutritionData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 12, fill: "#64748b" }} width={65} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                  <Bar dataKey="value" fill="#10B981" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Vitals Chart */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={8}>
          <GlassCard>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5 text-medical-blue" />
              Today&apos;s Vitals
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={vitalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                  <Line type="monotone" dataKey="bp" stroke="#2563EB" strokeWidth={2} dot={{ fill: "#2563EB" }} />
                  <Line type="monotone" dataKey="hr" stroke="#F472B6" strokeWidth={2} dot={{ fill: "#F472B6" }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="flex gap-4 mt-2 text-xs text-gray-500">
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-medical-blue rounded-full" />Blood Pressure</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 bg-warm-pink rounded-full" />Heart Rate</span>
            </div>
          </GlassCard>
        </motion.div>

        {/* Upcoming Vaccinations */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={9}>
          <GlassCard>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Syringe className="w-5 h-5 text-soft-green" />
              Upcoming Vaccines
            </h3>
            <div className="space-y-3">
              {upcomingVaccines.map((v, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-green-50/50 border border-green-200/30">
                  <div className="w-2 h-2 bg-soft-green rounded-full animate-pulse" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{v.name}</p>
                    <p className="text-xs text-gray-500">{v.date}</p>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-lg bg-green-100 text-green-700">Scheduled</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* AI Risk Alerts */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={10} className="lg:col-span-2">
          <GlassCard>
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Brain className="w-5 h-5 text-cyan-glow" />
              AI Health Insights
            </h3>
            <div className="space-y-3">
              {riskAlerts.map((alert, i) => (
                <div key={i} className={`flex items-start gap-3 p-4 rounded-xl border ${
                  alert.level === "low" ? "bg-green-50/50 border-green-200/50" : "bg-amber-50/50 border-amber-200/50"
                }`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    alert.level === "low" ? "bg-green-100" : "bg-amber-100"
                  }`}>
                    <alert.icon className={`w-5 h-5 ${alert.level === "low" ? "text-green-600" : "text-amber-600"}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-gray-800">{alert.title}</p>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        alert.level === "low" ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                      }`}>{alert.level === "low" ? "Normal" : "Attention"}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{alert.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Hydration Tracker */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={11}>
          <GlassCard className="text-center">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
              <Droplets className="w-5 h-5 text-cyan-glow" />
              Hydration
            </h3>
            <ProgressRing progress={75} size={100} sublabel="6 of 8" />
            <div className="flex justify-center gap-1.5 mt-4">
              {[...Array(8)].map((_, i) => (
                <motion.div key={i} className={`w-6 h-10 rounded-lg ${i < 6 ? "bg-cyan-glow/30 border-2 border-cyan-glow" : "bg-gray-100 border-2 border-gray-200"}`}
                  initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: i * 0.1 }} />
              ))}
            </div>
            <button className="mt-4 px-4 py-2 rounded-xl bg-cyan-glow/10 text-cyan-700 text-sm font-medium hover:bg-cyan-glow/20 transition-colors cursor-pointer">
              + Log Water
            </button>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  );
}
