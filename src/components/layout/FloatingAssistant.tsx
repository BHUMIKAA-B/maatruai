"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PulseOrb from "@/components/ui/PulseOrb";
import { X, Send } from "lucide-react";

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([
    { role: "ai", text: "Namaste! 🙏 I'm your MaatruAI assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMsgs((p) => [...p, { role: "user", text: input }]);
    const q = input;
    setInput("");
    setTimeout(() => {
      setMsgs((p) => [...p, { role: "ai", text: getResponse(q) }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50">
      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute bottom-16 right-0 w-80 sm:w-96 glass-card overflow-hidden shadow-2xl"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
          >
            <div className="gradient-blue-cyan p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="font-semibold text-sm">MaatruAI Assistant</span>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white cursor-pointer"><X className="w-4 h-4" /></button>
            </div>
            <div className="h-72 overflow-y-auto p-3 space-y-3">
              {msgs.map((m, i) => (
                <motion.div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${
                    m.role === "user" ? "bg-medical-blue text-white rounded-br-md" : "bg-gray-100 text-gray-700 rounded-bl-md"
                  }`}>{m.text}</div>
                </motion.div>
              ))}
            </div>
            <div className="p-3 border-t border-gray-100">
              <div className="flex gap-2">
                <input value={input} onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-3 py-2 rounded-xl bg-gray-50 text-sm border border-gray-200 outline-none focus:border-medical-blue"
                />
                <button onClick={send} className="p-2 rounded-xl bg-medical-blue text-white cursor-pointer hover:bg-medical-blue-dark transition-colors">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <PulseOrb size="lg" onClick={() => setOpen(!open)} />
    </div>
  );
}

function getResponse(q: string): string {
  const ql = q.toLowerCase();
  if (ql.includes("fever")) return "If your child has a fever above 100.4°F (38°C), keep them hydrated and use a cool compress. If fever persists over 24 hours, visit the nearest PHC immediately. 🏥";
  if (ql.includes("vaccine") || ql.includes("vaccination")) return "Based on your child's age, the next vaccination is BCG at 6 weeks. I'll send you a reminder! 💉";
  if (ql.includes("pregnan")) return "Congratulations! 🎉 I can help track your pregnancy week by week. Would you like to set up your pregnancy tracker?";
  if (ql.includes("emergency") || ql.includes("sos")) return "🆘 For emergencies, tap the SOS button or call 108 for ambulance services. I can share your location with emergency contacts.";
  return "I understand your concern. For personalized advice, I recommend consulting with your ASHA worker or visiting the nearest health center. Is there anything specific I can help with? 💙";
}
