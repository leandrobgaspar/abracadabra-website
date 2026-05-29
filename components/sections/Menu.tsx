"use client";
import { motion } from "framer-motion";
import { ShoppingBag, Sun, Moon } from "lucide-react";

const deliveryUrl = "http://pizzariaabracadabra.jotaja.com.br/";

const categories = [
  {
    icon: Sun,
    badge: "Seg a Sáb · 11h30 – 16h",
    badgeColor: "bg-gold-DEFAULT/15 text-gold-DEFAULT border-gold-DEFAULT/30",
    title: "Almoço Executivo",
    emoji: "🍽️",
    description: "Pratos executivos completos servidos no almoço. Comida caseira, fresca e farta — o melhor custo-benefício de Nova Iguaçu.",
    items: ["Pratos executivos do dia", "Acompanhamentos variados", "Opção econômica e saborosa"],
  },
  {
    icon: Moon,
    badge: "Todos os dias · a partir das 17h",
    badgeColor: "bg-purple-DEFAULT/20 text-purple-light border-purple-DEFAULT/40",
    title: "Pizzas & À la Carte",
    emoji: "🍕",
    description: "Nossas famosas pizzas artesanais com massa fresca e ingredientes selecionados, além de pratos à la carte para o jantar.",
    items: ["Pizzas artesanais (diversos sabores)", "Pratos à la carte", "Cervejas geladas e bebidas"],
  },
];

export default function Menu() {
  return (
    <section id="menu" aria-label="Cardápio" className="py-24 relative">
      <div className="absolute inset-0 stars-bg opacity-20 pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}
          className="text-center mb-16">
          <p className="text-gold-DEFAULT font-mono text-sm tracking-widest uppercase mb-3">O que servimos</p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Nosso <span className="gold-text">Cardápio</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Almoço executivo durante o dia, pizzas artesanais à noite. Sempre fresco, sempre saboroso.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {categories.map((c, i) => (
            <motion.article key={c.title}
              initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.15 }}
              whileHover={{ y:-5 }}
              className="glass border border-purple-DEFAULT/20 hover:border-gold-DEFAULT/40 rounded-2xl p-8 transition-all hover:shadow-purple magic-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gold-DEFAULT/10 border border-gold-DEFAULT/20 flex items-center justify-center">
                  <c.icon size={22} className="text-gold-DEFAULT" />
                </div>
                <span className={`px-3 py-1 rounded-full border text-xs font-bold ${c.badgeColor}`}>{c.badge}</span>
              </div>
              <h3 className="text-2xl font-black text-text-primary mb-3">{c.emoji} {c.title}</h3>
              <p className="text-text-secondary leading-relaxed mb-5">{c.description}</p>
              <ul className="space-y-2 mb-6">
                {c.items.map(item => (
                  <li key={item} className="flex items-center gap-2 text-text-secondary text-sm">
                    <span className="text-gold-DEFAULT">✦</span> {item}
                  </li>
                ))}
              </ul>
              <a href={deliveryUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-magic-gradient text-white font-bold hover:shadow-purple transition-all border border-gold-DEFAULT/20">
                <ShoppingBag size={16} /> Pedir pelo Delivery
              </a>
            </motion.article>
          ))}
        </div>

        <motion.p initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ duration:0.6 }}
          className="text-center text-text-muted text-sm">
          🛵 Delivery disponível pelo <a href={deliveryUrl} target="_blank" rel="noopener noreferrer" className="text-gold-DEFAULT hover:underline">Jota Já</a> e <strong className="text-text-secondary">99Food</strong>
        </motion.p>
      </div>
    </section>
  );
}
