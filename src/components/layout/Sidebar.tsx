"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/logo/Logo";
import {
  LayoutDashboard,
  Baby,
  Syringe,
  TrendingUp,
  Salad,
  Bot,
  MapPin,
  AlertTriangle,
  Users,
  Settings,
  ChevronLeft,
  Heart,
} from "lucide-react";

const menuItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard", color: "#2563EB" },
  { href: "/pregnancy", icon: Baby, label: "Pregnancy Tracker", color: "#F472B6" },
  { href: "/vaccinations", icon: Syringe, label: "Vaccinations", color: "#10B981" },
  { href: "/growth", icon: TrendingUp, label: "Child Growth", color: "#06B6D4" },
  { href: "/nutrition", icon: Salad, label: "Nutrition AI", color: "#F59E0B" },
  { href: "/assistant", icon: Bot, label: "AI Assistant", color: "#8B5CF6" },
  { href: "/map", icon: MapPin, label: "Nearby Hospitals", color: "#3B82F6" },
  { href: "/emergency", icon: AlertTriangle, label: "Emergency SOS", color: "#EF4444" },
  { href: "/asha", icon: Users, label: "ASHA Panel", color: "#10B981" },
  { href: "/settings", icon: Settings, label: "Settings", color: "#64748B" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      className="hidden md:flex flex-col h-[calc(100vh-4rem)] sticky top-16 glass border-r border-white/20 z-30 overflow-y-auto overflow-x-hidden"
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <div className="flex flex-col flex-1 py-4">
        {/* Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="self-end mr-3 mb-4 p-1.5 rounded-lg hover:bg-gray-100 transition-all cursor-pointer"
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }}>
            <ChevronLeft className="w-4 h-4 text-gray-400" />
          </motion.div>
        </button>

        {/* Menu Items */}
        <nav className="flex flex-col gap-1 px-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all relative ${
                  isActive
                    ? "bg-gradient-to-r from-medical-blue/10 to-cyan-glow/10 text-medical-blue"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {isActive && (
                  <motion.div
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-gradient-to-b from-medical-blue to-cyan-glow"
                    layoutId="sidebar-indicator"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg transition-all ${
                    isActive
                      ? "bg-white shadow-md"
                      : "group-hover:bg-white group-hover:shadow-sm"
                  }`}
                  style={isActive ? { color: item.color } : {}}
                >
                  <Icon className="w-4.5 h-4.5" style={isActive ? { color: item.color } : {}} />
                </div>
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      className="text-sm font-medium whitespace-nowrap"
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: "auto" }}
                      exit={{ opacity: 0, width: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom branding */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            className="p-4 border-t border-white/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Heart className="w-3 h-3 text-warm-pink" />
              <span>Made with care for every mother</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}
