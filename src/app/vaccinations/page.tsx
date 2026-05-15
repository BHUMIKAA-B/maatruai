"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Syringe, CheckCircle, Clock, AlertCircle, Bell, Calendar, ChevronRight, Shield } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

const vaccines = [
  { name: "BCG", age: "At Birth", status: "done", date: "Jan 15, 2026", color: "#10B981" },
  { name: "OPV-0", age: "At Birth", status: "done", date: "Jan 15, 2026", color: "#10B981" },
  { name: "Hepatitis B - Birth Dose", age: "At Birth", status: "done", date: "Jan 15, 2026", color: "#10B981" },
  { name: "OPV-1", age: "6 Weeks", status: "done", date: "Feb 26, 2026", color: "#10B981" },
  { name: "Pentavalent-1", age: "6 Weeks", status: "done", date: "Feb 26, 2026", color: "#10B981" },
  { name: "Rotavirus-1", age: "6 Weeks", status: "done", date: "Feb 26, 2026", color: "#10B981" },
  { name: "PCV-1", age: "6 Weeks", status: "done", date: "Feb 26, 2026", color: "#10B981" },
  { name: "OPV-2", age: "10 Weeks", status: "done", date: "Mar 26, 2026", color: "#10B981" },
  { name: "Pentavalent-2", age: "10 Weeks", status: "done", date: "Mar 26, 2026", color: "#10B981" },
  { name: "Rotavirus-2", age: "10 Weeks", status: "missed", date: "Missed!", color: "#EF4444" },
  { name: "OPV-3", age: "14 Weeks", status: "upcoming", date: "May 12, 2026", color: "#F59E0B" },
  { name: "Pentavalent-3", age: "14 Weeks", status: "upcoming", date: "May 12, 2026", color: "#F59E0B" },
  { name: "IPV-1", age: "14 Weeks", status: "upcoming", date: "May 12, 2026", color: "#F59E0B" },
  { name: "Rotavirus-3", age: "14 Weeks", status: "pending", date: "May 12, 2026", color: "#94a3b8" },
  { name: "Measles/MR-1", age: "9 Months", status: "pending", date: "Oct 2026", color: "#94a3b8" },
  { name: "Vitamin A - 1st Dose", age: "9 Months", status: "pending", date: "Oct 2026", color: "#94a3b8" },
];

const statusConfig = {
  done: { icon: CheckCircle, label: "Completed", bg: "bg-green-100 text-green-700", dot: "bg-green-500" },
  missed: { icon: AlertCircle, label: "Missed", bg: "bg-red-100 text-red-700", dot: "bg-red-500" },
  upcoming: { icon: Clock, label: "Upcoming", bg: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
  pending: { icon: Clock, label: "Pending", bg: "bg-gray-100 text-gray-500", dot: "bg-gray-400" },
};

export default function VaccinationsPage() {
  const completed = vaccines.filter((v) => v.status === "done").length;
  const missed = vaccines.filter((v) => v.status === "missed").length;
  const upcoming = vaccines.filter((v) => v.status === "upcoming").length;

  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: "'Outfit', sans-serif" }}>
          💉 Vaccination Tracker
        </h1>
        <p className="text-gray-500 mt-1">Keep your child protected with timely immunization</p>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Vaccines", value: vaccines.length, icon: Syringe, color: "#2563EB", bg: "from-blue-50 to-blue-100" },
          { label: "Completed", value: completed, icon: CheckCircle, color: "#10B981", bg: "from-green-50 to-green-100" },
          { label: "Missed", value: missed, icon: AlertCircle, color: "#EF4444", bg: "from-red-50 to-red-100" },
          { label: "Upcoming", value: upcoming, icon: Clock, color: "#F59E0B", bg: "from-amber-50 to-amber-100" },
        ].map((stat, i) => (
          <motion.div key={stat.label} initial="hidden" animate="visible" variants={fadeUp} custom={i + 1}>
            <GlassCard className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                <stat.icon className="w-6 h-6" style={{ color: stat.color }} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Progress Bar */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5}>
        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <Shield className="w-5 h-5 text-soft-green" /> Immunization Progress
            </h3>
            <span className="text-sm font-medium text-soft-green">{Math.round((completed / vaccines.length) * 100)}%</span>
          </div>
          <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-soft-green to-cyan-glow"
              initial={{ width: "0%" }} animate={{ width: `${(completed / vaccines.length) * 100}%` }}
              transition={{ duration: 1.5, ease: [0, 0, 0.2, 1] }} />
          </div>
          <p className="text-xs text-gray-500 mt-2">{completed} of {vaccines.length} vaccines completed</p>
        </GlassCard>
      </motion.div>

      {/* Missed Alert */}
      {missed > 0 && (
        <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={6}>
          <GlassCard className="!bg-red-50/50 border-red-200/50">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-red-700">Missed Vaccine Alert!</h3>
                <p className="text-sm text-red-600 mt-1">Rotavirus-2 was missed. Please visit your nearest PHC to catch up.</p>
                <button className="mt-3 px-4 py-2 rounded-xl bg-red-500 text-white text-sm font-medium cursor-pointer hover:bg-red-600 transition-colors">
                  Schedule Now
                </button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* Vaccine Timeline */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={7}>
        <GlassCard>
          <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-medical-blue" /> Vaccination Timeline
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-300 via-amber-300 to-gray-200" />

            <div className="space-y-3">
              {vaccines.map((v, i) => {
                const config = statusConfig[v.status as keyof typeof statusConfig];
                const StatusIcon = config.icon;
                return (
                  <motion.div key={`${v.name}-${i}`} className="flex items-center gap-4 pl-2 relative"
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                    {/* Timeline Dot */}
                    <div className={`w-7 h-7 rounded-full ${config.dot} flex items-center justify-center z-10 flex-shrink-0`}>
                      {v.status === "done" && <CheckCircle className="w-4 h-4 text-white" />}
                      {v.status === "missed" && <AlertCircle className="w-4 h-4 text-white" />}
                      {v.status === "upcoming" && <Clock className="w-3.5 h-3.5 text-white" />}
                      {v.status === "pending" && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <div className={`flex-1 flex items-center justify-between p-3 rounded-xl border transition-all hover:shadow-sm cursor-pointer ${
                      v.status === "done" ? "bg-green-50/50 border-green-200/30" :
                      v.status === "missed" ? "bg-red-50/50 border-red-200/30" :
                      v.status === "upcoming" ? "bg-amber-50/50 border-amber-200/30" :
                      "bg-gray-50/50 border-gray-200/30"
                    }`}>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{v.name}</p>
                        <p className="text-xs text-gray-500">{v.age} • {v.date}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${config.bg}`}>{config.label}</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* SMS Reminder */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={8}>
        <GlassCard className="!bg-blue-50/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl gradient-blue-cyan flex items-center justify-center flex-shrink-0">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800">SMS Reminders Active</h3>
              <p className="text-sm text-gray-500">You&apos;ll receive reminders 3 days before each vaccination</p>
            </div>
            <div className="w-12 h-6 rounded-full bg-soft-green flex items-center justify-end p-0.5 cursor-pointer">
              <div className="w-5 h-5 rounded-full bg-white shadow-sm" />
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
