"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const links = [
  { label: "Início", href: "#home" },
  { label: "História", href: "#about" },
  { label: "Cardápio", href: "#menu" },
  { label: "Eventos", href: "#events" },
  { label: "Horários", href: "#hours" },
  { label: "Contato", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      for (const l of [...links].reverse()) {
        const el = document.getElementById(l.href.replace("#", ""));
        if (el && window.scrollY >= el.offsetTop - 120) { setActive(l.href.replace("#", "")); break; }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }}
      className={cn(
        "fixed top-9 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/90 backdrop-blur-xl border-b border-purple-DEFAULT/20" : "bg-transparent"
      )}>
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <Image src="/images/brand-logo.jpg" alt="Abracadabra Pizzaria" width={48} height={48}
            className="rounded-full border-2 border-gold-DEFAULT/50" />
          <span className="font-black text-lg hidden sm:block gold-text tracking-wide">ABRACADABRA</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map(l => (
            <a key={l.href} href={l.href}
              className={cn("px-3 py-2 rounded-lg text-sm font-semibold transition-all",
                active === l.href.replace("#","")
                  ? "text-gold-DEFAULT bg-gold-DEFAULT/10"
                  : "text-text-secondary hover:text-text-primary hover:bg-surface-2"
              )}>{l.label}</a>
          ))}
          <a href="tel:+5521970188339"
            className="ml-2 flex items-center gap-2 px-4 py-2 rounded-xl bg-magic-gradient text-white text-sm font-bold hover:shadow-purple transition-all border border-gold-DEFAULT/30">
            <Phone size={13} /> (21) 97018-8339
          </a>
        </nav>

        <button className="md:hidden p-2 text-text-secondary" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }} exit={{ opacity:0, height:0 }}
            className="md:hidden bg-surface border-t border-purple-DEFAULT/20 overflow-hidden">
            <div className="px-4 py-4 flex flex-col gap-1">
              {links.map(l => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                  className={cn("px-4 py-3 rounded-lg text-sm font-semibold transition-all",
                    active === l.href.replace("#","")
                      ? "text-gold-DEFAULT bg-gold-DEFAULT/10"
                      : "text-text-secondary hover:text-text-primary hover:bg-surface-2"
                  )}>{l.label}</a>
              ))}
              <a href="tel:+5521970188339"
                className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-magic-gradient text-white text-sm font-bold">
                <Phone size={13} /> (21) 97018-8339
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
