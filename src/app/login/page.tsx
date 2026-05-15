"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Logo from "@/components/logo/Logo";
import GradientButton from "@/components/ui/GradientButton";
import ParticleBackground from "@/components/ui/ParticleBackground";
import { Phone, ArrowRight, Globe, Shield, Heart, Sparkles } from "lucide-react";
import Link from "next/link";

const languages = ["English", "हिन्दी", "ಕನ್ನಡ", "தமிழ்", "తెలుగు"];

export default function LoginPage() {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [selectedLang, setSelectedLang] = useState("English");

  return (
    <main className="min-h-screen gradient-hero neural-grid flex items-center justify-center p-4 relative overflow-hidden">
      <ParticleBackground />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Logo size="lg" />
          </div>
          <p className="text-gray-500 mt-2">AI Healthcare for Every Mother</p>
        </div>

        {/* Login Card */}
        <div className="glass-card p-8">
          {/* Language Selector */}
          <div className="flex items-center gap-2 mb-6">
            <Globe className="w-4 h-4 text-gray-400" />
            <div className="flex gap-1.5 flex-wrap">
              {languages.map((lang) => (
                <button key={lang} onClick={() => setSelectedLang(lang)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedLang === lang ? "bg-medical-blue text-white" : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                  }`}>{lang}</button>
              ))}
            </div>
          </div>

          {step === "phone" ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-bold text-gray-800 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Welcome to MaatruAI
              </h2>
              <p className="text-gray-500 text-sm mb-6">Enter your phone number to get started</p>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1.5 block">Phone Number</label>
                  <div className="flex gap-2">
                    <div className="px-3 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm text-gray-600 font-medium">
                      +91
                    </div>
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      placeholder="Enter 10-digit number"
                      className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm outline-none focus:border-medical-blue focus:ring-2 focus:ring-medical-blue/20 transition-all" />
                  </div>
                </div>

                <GradientButton className="w-full" size="lg" onClick={() => phone.length === 10 && setStep("otp")}
                  icon={<ArrowRight className="w-5 h-5" />}>
                  Send OTP
                </GradientButton>

                <div className="relative flex items-center gap-4 my-4">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs text-gray-400">or continue with</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>

                <button className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-all cursor-pointer">
                  <svg className="w-5 h-5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                  Continue with Google
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-bold text-gray-800 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Verify OTP
              </h2>
              <p className="text-gray-500 text-sm mb-6">Enter the 6-digit code sent to +91 {phone}</p>

              <div className="flex gap-2 justify-center mb-6">
                {otp.map((digit, i) => (
                  <input key={i} type="text" maxLength={1} value={digit}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      const newOtp = [...otp];
                      newOtp[i] = val;
                      setOtp(newOtp);
                      if (val && i < 5) {
                        const next = e.target.nextElementSibling as HTMLInputElement;
                        next?.focus();
                      }
                    }}
                    className="w-12 h-14 text-center text-xl font-bold rounded-xl bg-gray-50 border border-gray-200 outline-none focus:border-medical-blue focus:ring-2 focus:ring-medical-blue/20 transition-all" />
                ))}
              </div>

              <Link href="/dashboard">
                <GradientButton className="w-full" size="lg" icon={<Shield className="w-5 h-5" />}>
                  Verify & Continue
                </GradientButton>
              </Link>

              <button onClick={() => setStep("phone")} className="mt-4 text-sm text-medical-blue hover:underline cursor-pointer w-full text-center">
                ← Change phone number
              </button>
            </motion.div>
          )}
        </div>

        {/* Trust badges */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-6 mt-6 text-xs text-gray-400">
          <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> HIPAA Compliant</span>
          <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> Trusted by 50K+</span>
          <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> AI Powered</span>
        </motion.div>
      </motion.div>
    </main>
  );
}
