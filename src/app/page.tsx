"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import FloatingAssistant from "@/components/layout/FloatingAssistant";
import ParticleBackground from "@/components/ui/ParticleBackground";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Logo from "@/components/logo/Logo";
import {
  Baby, Shield, Brain, Syringe, TrendingUp, AlertTriangle,
  Heart, MapPin, Phone, Mic, Star, ArrowRight, Stethoscope,
  Activity, Users, CheckCircle, Sparkles, Globe,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0, 0, 0.2, 1] as const },
  }),
};

const features = [
  { icon: Baby, title: "Pregnancy Tracker", desc: "Week-by-week AI-powered pregnancy monitoring with personalized health tips", color: "#F472B6", bg: "from-pink-50 to-pink-100" },
  { icon: Syringe, title: "Vaccination Manager", desc: "Never miss a vaccine. Smart reminders and complete immunization tracking", color: "#10B981", bg: "from-green-50 to-emerald-100" },
  { icon: TrendingUp, title: "Growth Monitor", desc: "Track your child's growth with WHO-standard charts and AI analysis", color: "#06B6D4", bg: "from-cyan-50 to-cyan-100" },
  { icon: Brain, title: "AI Health Assistant", desc: "Multilingual AI chatbot for instant healthcare guidance in your language", color: "#8B5CF6", bg: "from-violet-50 to-purple-100" },
  { icon: AlertTriangle, title: "Emergency SOS", desc: "One-tap emergency help with location sharing and ambulance alerts", color: "#EF4444", bg: "from-red-50 to-red-100" },
  { icon: Users, title: "ASHA Worker Panel", desc: "Comprehensive dashboard for community health workers to manage villages", color: "#2563EB", bg: "from-blue-50 to-blue-100" },
];

const stats = [
  { value: 50000, suffix: "+", label: "Mothers Helped", icon: Heart },
  { value: 200000, suffix: "+", label: "Vaccinations Tracked", icon: Syringe },
  { value: 500, suffix: "+", label: "Villages Covered", icon: MapPin },
  { value: 98, suffix: "%", label: "Risk Detection Rate", icon: Shield },
];

const testimonials = [
  { name: "Anita Devi", role: "Mother, Raichur", text: "MaatruAI reminded me about every vaccination. My baby is healthy because of timely alerts!", avatar: "AD" },
  { name: "Kavitha S.", role: "ASHA Worker, Bellary", text: "The dashboard helps me track all pregnant women in my village. A life-saving tool!", avatar: "KS" },
  { name: "Dr. Priya Sharma", role: "PHC Doctor", text: "AI risk predictions have helped us identify high-risk pregnancies early. Remarkable technology.", avatar: "PS" },
];

export default function LandingPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <main className="min-h-screen overflow-hidden">
      <ParticleBackground />
      <Navbar />
      <FloatingAssistant />

      {/* ===== HERO SECTION ===== */}
      <section ref={heroRef} className="relative min-h-screen flex items-center gradient-hero neural-grid pt-20">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-medical-blue/10 border border-medical-blue/20">
                <Sparkles className="w-4 h-4 text-medical-blue" />
                <span className="text-sm font-medium text-medical-blue">AI-Powered Healthcare Platform</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Empowering Every{" "}
                <span className="text-gradient-primary">Mother</span> with{" "}
                <span className="text-gradient-warm">AI Healthcare</span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}
                className="text-lg sm:text-xl text-gray-600 max-w-xl leading-relaxed">
                Smart maternal and child healthcare support for rural communities — anytime, anywhere.
                Powered by AI, built with love. 💙
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }}
                className="flex flex-wrap gap-4">
                <Link href="/dashboard">
                  <GradientButton size="lg" icon={<ArrowRight className="w-5 h-5" />}>Get Started</GradientButton>
                </Link>
                <Link href="/assistant">
                  <GradientButton variant="outline" size="lg" icon={<Mic className="w-5 h-5" />}>Talk to AI</GradientButton>
                </Link>
                <Link href="/emergency">
                  <GradientButton variant="danger" size="lg" pulse icon={<Phone className="w-5 h-5" />}>Emergency SOS</GradientButton>
                </Link>
              </motion.div>

              {/* Language badges */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                className="flex items-center gap-3 flex-wrap">
                <Globe className="w-4 h-4 text-gray-400" />
                {["English", "हिन्दी", "ಕನ್ನಡ", "தமிழ்", "తెలుగు"].map((lang) => (
                  <span key={lang} className="px-2.5 py-1 rounded-lg bg-white/60 text-xs font-medium text-gray-500 border border-gray-200/50">{lang}</span>
                ))}
              </motion.div>
            </div>

            {/* Right — Floating Cards Dashboard Preview */}
            <div className="relative hidden lg:block">
              <motion.div className="relative" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.8 }}>
                {/* Main Dashboard Preview Card */}
                <GlassCard className="p-8 relative overflow-hidden">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl gradient-blue-cyan flex items-center justify-center">
                      <Activity className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">Health Dashboard</h3>
                      <p className="text-sm text-gray-500">Week 24 of Pregnancy</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Heart Rate", value: "142 bpm", color: "text-red-500", icon: "❤️" },
                      { label: "Weight", value: "3.2 kg", color: "text-blue-500", icon: "⚖️" },
                      { label: "Next Vaccine", value: "In 5 days", color: "text-green-500", icon: "💉" },
                      { label: "Risk Level", value: "Low", color: "text-emerald-500", icon: "🛡️" },
                    ].map((item) => (
                      <div key={item.label} className="p-3 rounded-xl bg-white/50 border border-white/60">
                        <span className="text-lg">{item.icon}</span>
                        <p className="text-xs text-gray-500 mt-1">{item.label}</p>
                        <p className={`text-sm font-bold ${item.color}`}>{item.value}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                {/* Floating AI Insight Card */}
                <motion.div className="absolute -top-4 -right-4 w-52" animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                  <GlassCard className="p-4 !bg-white/90 shadow-xl" glowColor="cyan" hover={false}>
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="w-4 h-4 text-cyan-glow" />
                      <span className="text-xs font-semibold text-cyan-700">AI Insight</span>
                    </div>
                    <p className="text-xs text-gray-600">Iron levels are optimal. Continue prenatal vitamins. 💊</p>
                  </GlassCard>
                </motion.div>

                {/* Floating Vaccine Card */}
                <motion.div className="absolute -bottom-6 -left-6 w-48" animate={{ y: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }}>
                  <GlassCard className="p-4 !bg-white/90 shadow-xl" glowColor="green" hover={false}>
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-soft-green" />
                      <span className="text-xs font-semibold text-green-700">Vaccine Done</span>
                    </div>
                    <p className="text-xs text-gray-600">OPV Dose 2 completed ✅</p>
                  </GlassCard>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="section-padding relative z-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-medical-blue/10 text-medical-blue text-sm font-medium mb-4">✨ Features</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Everything a <span className="text-gradient-primary">Mother Needs</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Comprehensive AI-powered healthcare tools designed for rural communities</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <motion.div key={feat.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <GlassCard className="h-full" glowColor={i % 2 === 0 ? "blue" : "cyan"}>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feat.bg} flex items-center justify-center mb-4`}>
                    <feat.icon className="w-7 h-7" style={{ color: feat.color }} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{feat.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{feat.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AI ASSISTANT DEMO ===== */}
      <section className="section-padding relative z-10 gradient-mesh">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-glow/10 text-cyan-700 text-sm font-medium mb-4">🤖 AI Assistant</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Your <span className="text-gradient-primary">AI Health Companion</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Ask questions in your language. Get instant AI-powered healthcare guidance.</p>
          </motion.div>

          <div className="max-w-lg mx-auto">
            <GlassCard className="overflow-hidden !p-0">
              <div className="gradient-blue-cyan p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div className="text-white">
                  <p className="font-semibold text-sm">MaatruAI Assistant</p>
                  <p className="text-xs text-white/70">Online • Speaks 5 languages</p>
                </div>
              </div>
              <div className="p-4 space-y-3">
                <motion.div className="flex justify-end" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                  <div className="bg-medical-blue text-white px-4 py-2.5 rounded-2xl rounded-br-md text-sm max-w-[80%]">
                    My child has fever since morning 🤒
                  </div>
                </motion.div>
                <motion.div className="flex justify-start" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}>
                  <div className="bg-gray-100 text-gray-700 px-4 py-2.5 rounded-2xl rounded-bl-md text-sm max-w-[80%] space-y-2">
                    <p>I understand your concern. Here&apos;s what you should do:</p>
                    <p>🌡️ Check temperature with thermometer</p>
                    <p>💧 Keep child hydrated with ORS</p>
                    <p>🧊 Apply cool compress on forehead</p>
                    <p className="text-red-500 font-medium">⚠️ If fever exceeds 103°F, visit nearest PHC immediately!</p>
                  </div>
                </motion.div>
                <motion.div className="flex justify-start" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 }}>
                  <div className="bg-blue-50 text-blue-700 px-4 py-2.5 rounded-2xl text-sm border border-blue-200">
                    📍 Nearest PHC: Raichur Community Health Center (2.3 km)
                  </div>
                </motion.div>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ===== IMPACT STATISTICS ===== */}
      <section className="section-padding relative z-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-soft-green/10 text-green-700 text-sm font-medium mb-4">📊 Impact</span>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Making a <span className="text-gradient-primary">Real Difference</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <GlassCard className="text-center">
                  <div className="w-12 h-12 mx-auto rounded-2xl gradient-blue-cyan flex items-center justify-center mb-4">
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-bold mb-1">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} className="text-gradient-primary" />
                  </div>
                  <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section-padding relative z-10 gradient-mesh">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-warm-pink/10 text-pink-700 text-sm font-medium mb-4">💬 Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Stories of <span className="text-gradient-warm">Hope & Health</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={i}>
                <GlassCard className="h-full" glowColor="pink">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <div className="w-10 h-10 rounded-full gradient-blue-cyan flex items-center justify-center text-white text-sm font-bold">{t.avatar}</div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="section-padding relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <GlassCard className="text-center !p-12 gradient-blue-cyan !bg-opacity-100 relative overflow-hidden">
              <div className="absolute inset-0 neural-grid opacity-20" />
              <div className="relative z-10">
                <Stethoscope className="w-12 h-12 text-white/80 mx-auto mb-6" />
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Ready to Transform Healthcare?
                </h2>
                <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
                  Join thousands of mothers who trust MaatruAI for their family&apos;s health journey.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/dashboard">
                    <GradientButton size="lg" className="!bg-white !text-medical-blue !shadow-xl hover:!bg-gray-50">
                      Start Free Today
                    </GradientButton>
                  </Link>
                  <Link href="/assistant">
                    <GradientButton variant="outline" size="lg" className="!border-white/40 !text-white hover:!bg-white/10">
                      Talk to AI
                    </GradientButton>
                  </Link>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="relative z-10 bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <Logo size="md" showText={true} />
              <p className="text-gray-400 text-sm mt-4 leading-relaxed">
                AI-powered maternal and child healthcare for every mother in rural India.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Platform</h4>
              <div className="space-y-2">
                {["Dashboard", "Pregnancy Tracker", "Vaccinations", "Growth Monitor", "AI Assistant"].map((item) => (
                  <p key={item} className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">{item}</p>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Support</h4>
              <div className="space-y-2">
                {["Emergency SOS", "Find Hospital", "ASHA Worker", "Help Center", "Contact Us"].map((item) => (
                  <p key={item} className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">{item}</p>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-gray-300">Emergency</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-red-400">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm font-medium">Ambulance: 108</span>
                </div>
                <div className="flex items-center gap-2 text-red-400">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm font-medium">Women Helpline: 181</span>
                </div>
                <div className="flex items-center gap-2 text-red-400">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm font-medium">Child Helpline: 1098</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">© 2026 MaatruAI. Built with ❤️ for every mother.</p>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-warm-pink" />
              <span className="text-xs text-gray-500">Saving lives, one mother at a time</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
