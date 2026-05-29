"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Music, Calendar } from "lucide-react";

const events = [
  {
    image: "/images/insta-post-3.jpg",
    tag: "Todo Sábado",
    title: "Sábado de Rock 🎸",
    description: "Muito rock ao vivo para embalar sua noite com a melhor pizza da cidade.",
  },
  {
    image: "/images/insta-post-2.jpg",
    tag: "Terças",
    title: "Encontro dos Músicos 🎶",
    description: "MPB e boa música ao vivo num ambiente acolhedor e descontraído.",
  },
  {
    image: "/images/insta-post-1.jpg",
    tag: "Datas Especiais",
    title: "Noites Temáticas ❤️",
    description: "Dia dos Namorados, festivais e eventos especiais com música que toca o coração.",
  },
];

export default function Events() {
  return (
    <section id="events" aria-label="Eventos" className="py-24 relative bg-surface/50">
      <div className="absolute inset-0 bg-gradient-radial from-purple-DEFAULT/8 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}
          className="text-center mb-16">
          <p className="text-gold-DEFAULT font-mono text-sm tracking-widest uppercase mb-3 flex items-center justify-center gap-2">
            <Music size={14} /> Música ao vivo
          </p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Eventos & <span className="gold-text">Shows</span>
          </h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            No Abracadabra a noite é animada! Rock, MPB e eventos especiais toda semana.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((e, i) => (
            <motion.article key={e.title}
              initial={{ opacity:0, y:40 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.12 }}
              whileHover={{ y:-5 }}
              className="group glass border border-purple-DEFAULT/20 hover:border-gold-DEFAULT/40 rounded-2xl overflow-hidden transition-all hover:shadow-purple">
              <div className="relative h-56 overflow-hidden">
                <Image src={e.image} alt={e.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <span className="absolute top-3 left-3 flex items-center gap-1 px-3 py-1 rounded-full bg-gold-DEFAULT text-black text-xs font-black">
                  <Calendar size={11} /> {e.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black text-text-primary mb-2">{e.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{e.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
