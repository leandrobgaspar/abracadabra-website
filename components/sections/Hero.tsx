"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapPin, Clock, Star, ShoppingBag } from "lucide-react";

export default function Hero() {
  const deliveryUrl = "http://pizzariaabracadabra.jotaja.com.br/";
  return (
    <section id="home" aria-label="Início" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background — use insta post with food/brand imagery */}
      <div className="absolute inset-0">
        <Image src="/images/insta-post-4.jpg" alt="Abracadabra Pizzaria" fill
          className="object-cover opacity-20" priority
          placeholder="blur" blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==" />
        <div className="absolute inset-0 bg-hero-overlay" />
        {/* Purple vignette */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-dark/30 via-transparent to-background/80" />
      </div>

      {/* Stars decoration */}
      <div className="absolute inset-0 stars-bg opacity-40 pointer-events-none" />

      {/* Floating emojis */}
      <motion.div animate={{ y:[0,-18,0], rotate:[0,10,-10,0] }} transition={{ duration:5, repeat:Infinity }}
        className="absolute top-32 right-[8%] text-5xl opacity-25 hidden lg:block">✨</motion.div>
      <motion.div animate={{ y:[0,-12,0] }} transition={{ duration:4, repeat:Infinity, delay:1 }}
        className="absolute bottom-40 left-[6%] text-4xl opacity-20 hidden lg:block">🍕</motion.div>
      <motion.div animate={{ y:[0,-8,0] }} transition={{ duration:3, repeat:Infinity, delay:2 }}
        className="absolute top-48 left-[12%] text-3xl opacity-20 hidden lg:block">🧙</motion.div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-16 text-center">
        {/* Logo */}
        <motion.div initial={{ opacity:0, scale:0.8 }} animate={{ opacity:1, scale:1 }} transition={{ duration:0.7 }}
          className="flex justify-center mb-8">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gold-DEFAULT/20 blur-2xl animate-pulse-slow" />
            <Image src="/images/brand-logo.jpg" alt="Abracadabra Pizzaria — Desde 1992" width={160} height={160}
              className="relative rounded-full border-4 border-gold-DEFAULT/60 shadow-gold" priority />
          </div>
        </motion.div>

        {/* Badge */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }}>
          <span className="inline-block px-5 py-1.5 rounded-full bg-gold-DEFAULT/15 border border-gold-DEFAULT/40 text-gold-DEFAULT text-sm font-bold mb-5 tracking-wider">
            ✨ Desde 1992 — Nova Iguaçu, RJ
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1 initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3, duration:0.7 }}
          className="text-6xl sm:text-7xl lg:text-8xl font-black leading-none mb-3 tracking-tight">
          <span className="gold-text">ABRACADABRA</span>
        </motion.h1>

        <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }}
          className="text-2xl sm:text-3xl text-purple-light font-bold mb-3 tracking-wide">
          Pizzaria
        </motion.p>

        <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.45 }}
          className="text-text-secondary text-xl mb-8 max-w-lg mx-auto font-medium">
          A mais tradicional pizzaria de Nova Iguaçu. 🍕 Almoço executivo, pizzas artesanais e shows ao vivo.
        </motion.p>

        {/* Stars */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5 }}
          className="flex items-center justify-center gap-2 mb-8">
          {[1,2,3,4].map(i => <Star key={i} size={18} className="fill-gold-DEFAULT text-gold-DEFAULT" />)}
          <Star size={18} className="text-gold-DEFAULT opacity-50" />
          <span className="text-text-muted text-sm ml-1">4.5 · 18k seguidores</span>
        </motion.div>

        {/* Info pills */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.55 }}
          className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { icon: MapPin, text: "Rua Seb. Herculano de Matos, 193" },
            { icon: Clock, text: "Almoço 11h30 • Pizza 17h" },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-DEFAULT/30 text-text-secondary text-sm">
              <Icon size={13} className="text-gold-DEFAULT flex-shrink-0" />
              {text}
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.65 }}
          className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#menu"
            className="px-8 py-4 rounded-xl bg-gold-gradient text-black font-black text-lg hover:shadow-gold transition-all hover:scale-105 text-center">
            Ver Cardápio 🍕
          </a>
          <a href={deliveryUrl} target="_blank" rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl bg-magic-gradient text-white font-bold text-lg hover:shadow-purple transition-all hover:scale-105 text-center flex items-center justify-center gap-2 border border-gold-DEFAULT/20">
            <ShoppingBag size={18} /> Pedir Delivery
          </a>
        </motion.div>
      </div>
    </section>
  );
}
