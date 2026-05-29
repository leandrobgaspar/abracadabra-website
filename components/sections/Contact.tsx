"use client";
import { motion } from "framer-motion";
import { Phone, MapPin, MessageCircle, Instagram } from "lucide-react";

const address = "Rua Sebastião Herculano de Matos, 193, Nova Iguaçu, RJ";

export default function Contact() {
  return (
    <section id="contact" aria-label="Contato e localização" className="py-24 relative bg-surface/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}
          className="text-center mb-16">
          <p className="text-gold-DEFAULT font-mono text-sm tracking-widest uppercase mb-3">Vem nos visitar</p>
          <h2 className="text-4xl sm:text-5xl font-black">
            Onde <span className="gold-text">Estamos</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.7 }}
            className="space-y-4">
            <div className="glass border border-purple-DEFAULT/20 rounded-2xl p-6 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-gold-DEFAULT/10 border border-gold-DEFAULT/20 flex-shrink-0">
                <MapPin size={20} className="text-gold-DEFAULT" />
              </div>
              <div>
                <p className="font-bold text-text-primary mb-1">Endereço</p>
                <address className="not-italic text-text-secondary text-sm leading-relaxed">
                  Rua Sebastião Herculano de Matos, 193<br />
                  Nova Iguaçu — RJ
                </address>
              </div>
            </div>

            <a href="tel:+5521970188339"
              className="glass border border-purple-DEFAULT/20 hover:border-gold-DEFAULT/40 rounded-2xl p-6 flex items-start gap-4 transition-all group">
              <div className="p-3 rounded-xl bg-purple-DEFAULT/15 border border-purple-DEFAULT/30 flex-shrink-0">
                <Phone size={20} className="text-purple-light" />
              </div>
              <div>
                <p className="font-bold text-text-primary mb-1">Telefone</p>
                <p className="text-text-secondary group-hover:text-gold-DEFAULT transition-colors text-sm">(21) 97018-8339</p>
              </div>
            </a>

            <a href="https://www.instagram.com/abracadabra_oficiall/" target="_blank" rel="noopener noreferrer"
              className="glass border border-purple-DEFAULT/20 hover:border-gold-DEFAULT/40 rounded-2xl p-6 flex items-start gap-4 transition-all group">
              <div className="p-3 rounded-xl bg-purple-DEFAULT/15 border border-purple-DEFAULT/30 flex-shrink-0">
                <Instagram size={20} className="text-purple-light" />
              </div>
              <div>
                <p className="font-bold text-text-primary mb-1">Instagram</p>
                <p className="text-text-secondary group-hover:text-gold-DEFAULT transition-colors text-sm">@abracadabra_oficiall · 18k seguidores</p>
              </div>
            </a>

            <a href={`https://wa.me/5521970188339?text=${encodeURIComponent("Olá! Quero fazer um pedido.")}`}
              target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 glass border border-[#25D366]/30 hover:border-[#25D366]/60 rounded-2xl p-6 transition-all group hover:shadow-[0_0_20px_rgba(37,211,102,0.2)]">
              <div className="p-3 rounded-xl bg-[#25D366]/10 border border-[#25D366]/20 flex-shrink-0">
                <MessageCircle size={20} className="text-[#25D366]" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-text-primary mb-0.5">WhatsApp</p>
                <p className="text-text-secondary text-sm">Faça seu pedido agora</p>
              </div>
              <span className="text-[#25D366] group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </motion.div>

          <motion.div initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.7 }}
            className="rounded-2xl overflow-hidden border border-purple-DEFAULT/20 h-80 lg:h-auto min-h-80">
            <iframe
              src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&output=embed&hl=pt-BR`}
              width="100%" height="100%" style={{ border:0, minHeight:"320px" }} loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="Localização da Abracadabra Pizzaria" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
