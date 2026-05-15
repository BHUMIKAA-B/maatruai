"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { Send, Mic, MicOff, Globe, Sparkles, MapPin, Pill, AlertTriangle, Volume2 } from "lucide-react";

const languages = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "kn", label: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "ta", label: "தமிழ்", flag: "🇮🇳" },
  { code: "te", label: "తెలుగు", flag: "🇮🇳" },
];

const suggestions = [
  "My baby has fever",
  "When is next vaccine?",
  "Safe foods during pregnancy",
  "Emergency — need help now",
  "How much water should I drink?",
  "Baby is not sleeping well",
];

type Msg = { role: "user" | "ai"; text: string; timestamp: string };

const aiResponses: Record<string, string> = {
  fever: "🌡️ **Fever Management:**\n\nIf your baby has a fever:\n1. Check temperature with a thermometer\n2. Keep the baby hydrated with breast milk or ORS\n3. Use a lukewarm sponge bath\n4. Dress in light clothing\n\n⚠️ **Visit PHC immediately if:**\n- Temperature exceeds 103°F\n- Fever lasts more than 2 days\n- Baby is very fussy or lethargic\n\n📍 Nearest PHC: Raichur CHC (2.3 km)",
  vaccine: "💉 **Upcoming Vaccines:**\n\nYour child's next vaccines (due May 12):\n- OPV-3 (Oral Polio)\n- Pentavalent-3\n- IPV-1\n\n📱 SMS reminder will be sent 3 days before.\n\n⚠️ **Missed:** Rotavirus-2 — please schedule a catch-up visit.",
  food: "🥗 **Safe Foods During Pregnancy:**\n\n✅ Include:\n- Green leafy vegetables (spinach, methi)\n- Lentils and dals\n- Milk and curd\n- Fruits (banana, pomegranate)\n- Ragi and jowar\n\n❌ Avoid:\n- Raw papaya\n- Excessive caffeine\n- Unwashed raw vegetables\n- Street food",
  emergency: "🆘 **EMERGENCY ASSISTANCE**\n\n📞 Call Ambulance: **108**\n📞 Women Helpline: **181**\n\n📍 Sharing your location with emergency contacts...\n\n🏥 Nearest Hospital:\nRaichur District Hospital (3.2 km)\nEstimated ambulance arrival: 12 minutes",
  water: "💧 **Hydration Guide:**\n\nDuring pregnancy, drink **8-10 glasses** (2.5-3 liters) of water daily.\n\nTips:\n- Carry a water bottle always\n- Drink water before meals\n- Include coconut water and buttermilk\n- Avoid sugary drinks\n\nYou've had 6/8 glasses today. 2 more to go! 💪",
  sleep: "😴 **Baby Sleep Tips:**\n\nAt 4 months, babies need 12-16 hours of sleep.\n\n✅ Tips:\n- Create a bedtime routine\n- Keep room dark and quiet\n- Swaddle gently\n- Feed before sleep\n- Gentle rocking or lullabies\n\n⚠️ Always place baby on their back to sleep.",
};

function getAIResponse(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("fever") || q.includes("temperature")) return aiResponses.fever;
  if (q.includes("vaccine") || q.includes("vaccination")) return aiResponses.vaccine;
  if (q.includes("food") || q.includes("eat") || q.includes("diet")) return aiResponses.food;
  if (q.includes("emergency") || q.includes("help") || q.includes("sos")) return aiResponses.emergency;
  if (q.includes("water") || q.includes("drink") || q.includes("hydra")) return aiResponses.water;
  if (q.includes("sleep") || q.includes("sleeping")) return aiResponses.sleep;
  return "I understand your concern. Based on your query, I recommend:\n\n1. Monitor the symptoms carefully\n2. Stay hydrated and rest well\n3. Contact your ASHA worker if symptoms persist\n4. Visit the nearest PHC for a professional consultation\n\nIs there anything specific you'd like to know more about? 💙";
}

function getTime(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function AssistantPage() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: "ai", text: "Namaste! 🙏 I'm MaatruAI, your personal health assistant.\n\nI can help you with pregnancy guidance, vaccination schedules, baby care, nutrition tips, and emergencies.\n\nHow can I help you today?", timestamp: getTime() },
  ]);
  const [input, setInput] = useState("");
  const [lang, setLang] = useState("en");
  const [isListening, setIsListening] = useState(false);
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing]);

  const send = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    setMsgs((p) => [...p, { role: "user", text: msg, timestamp: getTime() }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((p) => [...p, { role: "ai", text: getAIResponse(msg), timestamp: getTime() }]);
    }, 1500);
  };

  return (
    <div className="p-4 md:p-6 lg:p-8 h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-2xl gradient-blue-cyan flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <motion.div className="absolute -inset-1 rounded-2xl bg-cyan-glow/20" animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }} transition={{ duration: 2, repeat: Infinity }} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800">MaatruAI Assistant</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs text-gray-500">Online • AI-Powered</span>
            </div>
          </div>
        </div>
        {/* Language Selector */}
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-gray-400" />
          <select value={lang} onChange={(e) => setLang(e.target.value)}
            className="text-sm bg-white/80 border border-gray-200 rounded-xl px-3 py-1.5 outline-none focus:border-medical-blue cursor-pointer">
            {languages.map((l) => (
              <option key={l.code} value={l.code}>{l.flag} {l.label}</option>
            ))}
          </select>
        </div>
      </motion.div>

      {/* Chat Area */}
      <GlassCard className="flex-1 flex flex-col overflow-hidden !p-0">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {msgs.map((m, i) => (
            <motion.div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              initial={{ opacity: 0, y: 15, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}>
              <div className={`max-w-[85%] md:max-w-[70%] ${m.role === "user" ? "" : ""}`}>
                {m.role === "ai" && (
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-6 h-6 rounded-full gradient-blue-cyan flex items-center justify-center">
                      <Sparkles className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-xs text-gray-400">MaatruAI</span>
                    <span className="text-xs text-gray-300">{m.timestamp}</span>
                  </div>
                )}
                <div className={`px-4 py-3 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${
                  m.role === "user"
                    ? "bg-medical-blue text-white rounded-br-md"
                    : "bg-gray-50 text-gray-700 rounded-bl-md border border-gray-100"
                }`}>
                  {m.text}
                </div>
                {m.role === "ai" && (
                  <button className="mt-1 ml-2 text-gray-400 hover:text-medical-blue transition-colors cursor-pointer">
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          ))}

          {/* Typing indicator */}
          <AnimatePresence>
            {typing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2 pl-2">
                <div className="w-6 h-6 rounded-full gradient-blue-cyan flex items-center justify-center">
                  <Sparkles className="w-3 h-3 text-white" />
                </div>
                <div className="flex gap-1 px-4 py-3 bg-gray-50 rounded-2xl">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={endRef} />
        </div>

        {/* Suggestions */}
        <div className="px-4 py-2 border-t border-gray-100 overflow-x-auto">
          <div className="flex gap-2 min-w-max">
            {suggestions.map((s) => (
              <button key={s} onClick={() => send(s)}
                className="px-3 py-1.5 rounded-full bg-medical-blue/5 text-medical-blue text-xs font-medium hover:bg-medical-blue/10 transition-colors cursor-pointer whitespace-nowrap border border-medical-blue/10">
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setIsListening(!isListening)}
              className={`p-3 rounded-xl transition-all cursor-pointer ${isListening ? "bg-red-500 text-white animate-pulse" : "bg-gray-100 text-gray-500 hover:bg-gray-200"}`}>
              {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </motion.button>
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Type your health question..."
              className="flex-1 px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 outline-none focus:border-medical-blue text-sm transition-all" />
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => send()}
              className="p-3 rounded-xl gradient-blue-cyan text-white cursor-pointer shadow-lg shadow-medical-blue/25">
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
          {isListening && (
            <motion.div className="mt-3 flex items-center justify-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="flex items-end gap-0.5 h-6">
                {[...Array(12)].map((_, i) => (
                  <motion.div key={i} className="w-1 bg-medical-blue rounded-full"
                    animate={{ height: [4, Math.random() * 20 + 4, 4] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }} />
                ))}
              </div>
              <span className="text-xs text-gray-500 ml-2">Listening...</span>
            </motion.div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
