"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { User, Globe, Bell, Moon, Shield, Phone, Heart, LogOut } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

export default function SettingsPage() {
  return (
    <div className="p-4 md:p-6 lg:p-8 space-y-6 max-w-3xl">
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800" style={{ fontFamily: "'Outfit', sans-serif" }}>
          ⚙️ Settings
        </h1>
        <p className="text-gray-500 mt-1">Manage your account and preferences</p>
      </motion.div>

      {/* Profile */}
      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={1}>
        <GlassCard>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl gradient-blue-cyan flex items-center justify-center text-white text-2xl font-bold">A</div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">Anita Devi</h3>
              <p className="text-sm text-gray-500">+91 98765 43210</p>
              <p className="text-xs text-gray-400">Member since Jan 2026</p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Settings Groups */}
      {[
        { title: "Preferences", items: [
          { icon: Globe, label: "Language", value: "English", type: "select" },
          { icon: Moon, label: "Dark Mode", value: false, type: "toggle" },
          { icon: Bell, label: "Notifications", value: true, type: "toggle" },
        ]},
        { title: "Health Profile", items: [
          { icon: Heart, label: "Due Date", value: "Aug 15, 2026", type: "text" },
          { icon: User, label: "Blood Group", value: "O+", type: "text" },
          { icon: Phone, label: "Emergency Contact", value: "+91 87654 32109", type: "text" },
        ]},
        { title: "Privacy & Security", items: [
          { icon: Shield, label: "Data Sharing", value: true, type: "toggle" },
          { icon: Shield, label: "Location Access", value: true, type: "toggle" },
        ]},
      ].map((group, gi) => (
        <motion.div key={group.title} initial="hidden" animate="visible" variants={fadeUp} custom={gi + 2}>
          <GlassCard>
            <h3 className="font-bold text-gray-800 mb-4">{group.title}</h3>
            <div className="space-y-3">
              {group.items.map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-3">
                    <item.icon className="w-5 h-5 text-gray-400" />
                    <span className="text-sm text-gray-700">{item.label}</span>
                  </div>
                  {item.type === "toggle" ? (
                    <div className={`w-11 h-6 rounded-full flex items-center p-0.5 cursor-pointer transition-colors ${item.value ? "bg-soft-green justify-end" : "bg-gray-300 justify-start"}`}>
                      <div className="w-5 h-5 rounded-full bg-white shadow-sm" />
                    </div>
                  ) : (
                    <span className="text-sm text-gray-500">{String(item.value)}</span>
                  )}
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
      ))}

      <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={5}>
        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-50 text-red-500 font-medium hover:bg-red-100 transition-colors cursor-pointer">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </motion.div>
    </div>
  );
}
