"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-purple-DEFAULT/20 bg-surface/60">
      <div className="max-w-6xl mx-auto px-4 py-12 text-center">
        <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ duration:0.5 }}>
          <Image src="/images/brand-logo.jpg" alt="Abracadabra Pizzaria" width={64} height={64}
            className="rounded-full border-2 border-gold-DEFAULT/50 mx-auto mb-4" />
          <p className="text-xl font-black gold-text mb-1">ABRACADABRA PIZZARIA</p>
          <p className="text-text-muted text-sm mb-4">A mais tradicional de Nova Iguaçu — desde 1992 🧙</p>

          <div className="flex justify-center gap-4 text-text-muted text-sm mb-6">
            {[["Início","#home"],["História","#about"],["Cardápio","#menu"],["Eventos","#events"],["Contato","#contact"]].map(([l,h]) => (
              <a key={h} href={h} className="hover:text-gold-DEFAULT transition-colors">{l}</a>
            ))}
          </div>

          <a href="https://www.instagram.com/abracadabra_oficiall/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-text-muted hover:text-gold-DEFAULT transition-colors text-sm mb-6">
            <Instagram size={16} /> @abracadabra_oficiall
          </a>

          <p className="text-text-muted text-xs">© {year} Abracadabra Pizzaria. Todos os direitos reservados.</p>
        </motion.div>
      </div>
    </footer>
  );
}
