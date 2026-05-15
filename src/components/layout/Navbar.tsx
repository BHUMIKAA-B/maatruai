"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Logo from "@/components/logo/Logo";
import {
  Bell,
  Globe,
  Mic,
  User,
  Menu,
  X,
  Search,
} from "lucide-react";
import PulseOrb from "@/components/ui/PulseOrb";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/pregnancy", label: "Pregnancy" },
  { href: "/vaccinations", label: "Vaccinations" },
  { href: "/growth", label: "Growth" },
  { href: "/assistant", label: "AI Assistant" },
  { href: "/emergency", label: "SOS", danger: true },
];

const languages = ["English", "हिन्दी", "ಕನ್ನಡ", "தமிழ்", "తెలుగు"];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("English");

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Logo size="sm" showText={true} />
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-xl text-sm font-medium transition-all hover:bg-medical-blue/10 ${
                    link.danger
                      ? "text-red-500 hover:bg-red-50 font-bold"
                      : "text-gray-600 hover:text-medical-blue"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* Language Switcher */}
              <div className="relative hidden md:block">
                <button
                  onClick={() => setLangOpen(!langOpen)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm text-gray-600 hover:bg-medical-blue/10 transition-all cursor-pointer"
                >
                  <Globe className="w-4 h-4" />
                  <span className="hidden lg:inline">{selectedLang}</span>
                </button>
                <AnimatePresence>
                  {langOpen && (
                    <motion.div
                      className="absolute right-0 mt-2 w-40 glass-card p-2 shadow-xl"
                      initial={{ opacity: 0, y: -10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    >
                      {languages.map((lang) => (
                        <button
                          key={lang}
                          onClick={() => {
                            setSelectedLang(lang);
                            setLangOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all cursor-pointer ${
                            selectedLang === lang
                              ? "bg-medical-blue/10 text-medical-blue font-medium"
                              : "text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Voice Input */}
              <button className="p-2 rounded-xl text-gray-500 hover:bg-cyan-glow/10 hover:text-cyan-glow transition-all cursor-pointer hidden md:flex">
                <Mic className="w-5 h-5" />
              </button>

              {/* Search */}
              <button className="p-2 rounded-xl text-gray-500 hover:bg-medical-blue/10 hover:text-medical-blue transition-all cursor-pointer hidden md:flex">
                <Search className="w-5 h-5" />
              </button>

              {/* Notifications */}
              <button className="relative p-2 rounded-xl text-gray-500 hover:bg-medical-blue/10 hover:text-medical-blue transition-all cursor-pointer">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>

              {/* Profile */}
              <button className="p-1 rounded-full bg-gradient-to-r from-medical-blue to-cyan-glow cursor-pointer hidden md:flex">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                  <User className="w-4 h-4 text-medical-blue" />
                </div>
              </button>

              {/* AI Assistant Mini */}
              <div className="hidden md:block">
                <PulseOrb size="sm" />
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-xl text-gray-600 hover:bg-gray-100 transition-all cursor-pointer"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="absolute top-16 right-0 w-72 h-[calc(100vh-4rem)] bg-white/95 backdrop-blur-xl shadow-2xl border-l border-white/30 p-4"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                        link.danger
                          ? "text-red-500 bg-red-50 hover:bg-red-100"
                          : "text-gray-700 hover:bg-medical-blue/10 hover:text-medical-blue"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Language Selector in Mobile */}
              <div className="mt-6 border-t border-gray-200 pt-4">
                <p className="text-xs uppercase tracking-wider text-gray-400 mb-2 px-4">Language</p>
                <div className="flex flex-wrap gap-2 px-4">
                  {languages.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setSelectedLang(lang)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        selectedLang === lang
                          ? "bg-medical-blue text-white"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
