"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { Users, Baby, Syringe, AlertTriangle, Calendar, MapPin, TrendingUp, Heart, ClipboardList, Home } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const villageStats = [
  { icon: Users, label: "Total Families", value: 245, color: "#2563EB", bg: "from-blue-50 to-blue-100" },
  { icon: Baby, label: "Pregnant Women", value: 18, color: "#F472B6", bg: "from-pink-50 to-pink-100" },
  { icon: Syringe, label: "Vaccinations Due", value: 32, color: "#10B981", bg: "from-green-50 to-green-100" },
  { icon: AlertTriangle, label: "High Risk Cases", value: 4, color: "#EF4444", bg: "from-red-50 to-red-100" },
];

const vaccCoverage = [
  { name: "BCG", coverage: 95 },
  { name: "OPV", coverage: 88 },
  { name: "DPT", coverage: 82 },
  { name: "HepB", coverage: 90 },
  { name: "Measles", coverage: 78 },
  { name: "Rotavirus", coverage: 70 },
];

const riskData = [
  { name: "Low Risk", value: 10, color: "#10B981" },
  { name: "Medium Risk", value: 4, color: "#F59E0B" },
  { name: "High Risk", value: 3, color: "#EF4444" },
  { name: "Critical", value: 1, color: "#DC2626" },
];

const highRiskList = [
  { name: "Lakshmi D.", age: 28, week: 32, risk: "Anemia + High BP", level: "critical" },
  { name: "Savitri M.", age: 22, week: 24, risk: "Previous miscarriage", level: "high" },
  { name: "Radha K.", age: 35, week: 36, risk: "Age factor + Gestational diabetes", level: "high" },
  { name: "Meena P.", age: 19, week: 16, risk: "Underweight + First pregnancy", level: "high" },
];

const visitSchedule = [
  { name: "Lakshmi D.", type: "Checkup", date: "May 8", time: "9:00 AM", priority: "critical" },
  { name: "Anita S.", type: "Vaccination", date: "May 8", time: "10:30 AM", priority: "normal" },
  { name: "Radha K.", type: "BP Monitoring", date: "May 9", time: "9:00 AM", priority: "high" },
  { name: "Priya V.", type: "Growth Check", date: "May 9", time: "11:00 AM", priority: "normal" },
];

export default function AshaPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: "'Outfit', sans-serif" }}>
          👩‍⚕️ ASHA Worker Dashboard
        </h1>
        <p className="text-gray-500 mt-1">Kavitha S. • Halyal Village • Raichur District</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {villageStats.map((s, i) => (
          <motion.div key={s.label} initial="hidden" animate="visible" variants={fadeUp} custom={i + 1}>
            <GlassCard>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon className="w-6 h-6" style={{ color: s.color }} />
              </div>
              <div className="text-2xl font-bold text-gray-800">
                <AnimatedCounter end={s.value} className="text-gradient-primary" />
              </div>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Vaccination Coverage */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5}>
          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Syringe className="w-5 h-5 text-soft-green" /> Vaccination Coverage
            </h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={vaccCoverage}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#94a3b8" }} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} unit="%" domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                  <Bar dataKey="coverage" radius={[6, 6, 0, 0]}>
                    {vaccCoverage.map((entry, i) => (
                      <Cell key={i} fill={entry.coverage >= 90 ? "#10B981" : entry.coverage >= 80 ? "#F59E0B" : "#EF4444"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={6}>
          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" /> Pregnancy Risk Distribution
            </h3>
            <div className="flex items-center gap-6">
              <div className="h-48 w-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={riskData} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={4}>
                      {riskData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: 12, border: "none" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 flex-1">
                {riskData.map((r) => (
                  <div key={r.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ background: r.color }} />
                      <span className="text-sm text-gray-600">{r.name}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-800">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* High Risk Pregnancies */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={7}>
        <GlassCard className="border-red-200/30">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-red-500" /> High-Risk Pregnancies
          </h3>
          <div className="space-y-3">
            {highRiskList.map((p, i) => (
              <div key={i} className={`flex items-center gap-4 p-3 rounded-xl border ${
                p.level === "critical" ? "bg-red-50/50 border-red-200/50" : "bg-amber-50/50 border-amber-200/50"
              }`}>
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 ${
                  p.level === "critical" ? "bg-red-500 animate-pulse" : "bg-amber-500"
                }`}>{p.name[0]}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800">{p.name} <span className="text-xs text-gray-400">Age {p.age}</span></p>
                  <p className="text-xs text-gray-500">Week {p.week} • {p.risk}</p>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-full font-medium ${
                  p.level === "critical" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"
                }`}>{p.level}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Home Visit Schedule */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={8}>
        <GlassCard>
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Home className="w-5 h-5 text-medical-blue" /> Home Visit Schedule
          </h3>
          <div className="space-y-3">
            {visitSchedule.map((v, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-xl bg-white/50 border border-gray-100 hover:bg-gray-50 transition-all cursor-pointer">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  v.priority === "critical" ? "bg-red-100" : v.priority === "high" ? "bg-amber-100" : "bg-blue-100"
                }`}>
                  <Calendar className={`w-5 h-5 ${
                    v.priority === "critical" ? "text-red-600" : v.priority === "high" ? "text-amber-600" : "text-blue-600"
                  }`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{v.name}</p>
                  <p className="text-xs text-gray-500">{v.type} • {v.date} at {v.time}</p>
                </div>
                <button className="px-3 py-1.5 rounded-lg bg-medical-blue/10 text-medical-blue text-xs font-medium cursor-pointer">
                  Start Visit
                </button>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
