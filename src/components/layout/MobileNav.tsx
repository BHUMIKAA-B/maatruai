"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { LayoutDashboard, Baby, Bot, AlertTriangle, User } from "lucide-react";

const items = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Home" },
  { href: "/pregnancy", icon: Baby, label: "Pregnancy" },
  { href: "/assistant", icon: Bot, label: "AI Chat" },
  { href: "/emergency", icon: AlertTriangle, label: "SOS", danger: true },
  { href: "/login", icon: User, label: "Profile" },
];

export default function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass border-t border-white/20 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-16 px-2">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link key={item.href} href={item.href} className={`relative flex flex-col items-center gap-0.5 flex-1 py-1 ${item.danger ? "text-red-500" : active ? "text-medical-blue" : "text-gray-400"}`}>
              {active && <motion.div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-gradient-to-r from-medical-blue to-cyan-glow" layoutId="mob-ind" />}
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
