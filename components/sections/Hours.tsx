"use client";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

const schedule = [
  { day: "Segunda-feira", lunch: "11h30 – 16h", dinner: "17h – 00h" },
  { day: "Terça-feira",   lunch: "11h30 – 16h", dinner: "17h – 00h" },
  { day: "Quarta-feira",  lunch: "11h30 – 16h", dinner: "17h – 00h" },
  { day: "Quinta-feira",  lunch: "11h30 – 16h", dinner: "17h – 00h" },
  { day: "Sexta-feira",   lunch: "11h30 – 16h", dinner: "17h – 00h" },
  { day: "Sábado",        lunch: "11h30 – 16h", dinner: "17h – 02h", highlight: true },
  { day: "Domingo",       lunch: "—",            dinner: "17h – 00h" },
];

export default function Hours() {
  const now = new Date();
  const today = now.getDay(); // 0=Sun
  const hour = now.getHours();
  const min = now.getMinutes();
  const t = hour + min / 60;
  const isLunch = today !== 0 && t >= 11.5 && t < 16;
  const isDinner = t >= 17 || t < (today === 6 ? 2 : 0);
  const isOpen = isLunch || isDinner;

  return (
    <section id="hours" aria-label="Horários de funcionamento" className="py-24 relative">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}
          className="text-center mb-12">
          <p className="text-gold-DEFAULT font-mono text-sm tracking-widest uppercase mb-3">Quando abrimos</p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Horário de <span className="gold-text">Funcionamento</span>
          </h2>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border ${
            isOpen ? "bg-green-500/15 border-green-500/30 text-green-400" : "bg-red-500/15 border-red-500/30 text-red-400"
          }`}>
            <span className={`w-2 h-2 rounded-full ${isOpen ? "bg-green-400" : "bg-red-400"} animate-pulse`} />
            {isOpen ? (isLunch ? "Aberto — Almoço" : "Aberto — Jantar") : "Fechado no momento"}
          </div>
        </motion.div>

        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}
          className="glass border border-purple-DEFAULT/20 rounded-2xl overflow-hidden magic-border">
          {/* Header */}
          <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2 px-6 py-3 border-b border-purple-DEFAULT/20 bg-surface-2 text-xs font-bold uppercase tracking-wider text-text-muted">
            <span>Dia</span>
            <span className="flex items-center gap-1"><Sun size={12} className="text-gold-DEFAULT" /> Almoço</span>
            <span className="flex items-center gap-1"><Moon size={12} className="text-purple-light" /> Jantar</span>
          </div>
          {schedule.map((s, i) => {
            const isToday = (i + 1) % 7 === today;
            return (
              <div key={s.day}
                className={`grid grid-cols-[1.4fr_1fr_1fr] gap-2 px-6 py-3.5 border-b border-purple-DEFAULT/10 last:border-0 transition-all items-center ${
                  isToday ? "bg-gold-DEFAULT/10" : s.highlight ? "bg-purple-DEFAULT/5" : ""
                }`}>
                <span className={`font-semibold text-sm flex items-center gap-2 ${isToday ? "text-gold-DEFAULT" : "text-text-secondary"}`}>
                  {isToday && <span className="w-1.5 h-1.5 rounded-full bg-gold-DEFAULT animate-pulse" />}
                  {s.day}
                </span>
                <span className="text-text-secondary text-sm font-mono">{s.lunch}</span>
                <span className="text-text-secondary text-sm font-mono">{s.dinner}</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
