"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import AnimatedCounter from "@/components/AnimatedCounter";

const pillars = [
  { emoji: "🧙", title: "Tradição desde 1992", desc: "Mais de 30 anos encantando Nova Iguaçu com receitas únicas e o sabor que o tempo aprova." },
  { emoji: "🍕", title: "Pizza Artesanal", desc: "Massa feita na hora, molho especial e ingredientes selecionados. Cada pizza é uma obra de arte." },
  { emoji: "🎶", title: "Shows ao Vivo", desc: "Rock, MPB, noites temáticas — o Abracadabra é palco de cultura e alegria toda semana." },
  { emoji: "🛵", title: "Delivery Rápido", desc: "Peça pelo Jota Já ou 99Food. Sua pizza favorita chega quentinha onde você estiver." },
];

export default function About() {
  return (
    <section id="about" aria-label="Nossa história" className="py-24 relative bg-surface/50">
      <div className="absolute inset-0 bg-gradient-radial from-purple-DEFAULT/8 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}
          className="text-center mb-16">
          <p className="text-gold-DEFAULT font-mono text-sm tracking-widest uppercase mb-3">Nossa história</p>
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Mais que uma pizzaria — <span className="gold-text">uma lenda</span>
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto text-lg">
            Desde 1992, o Abracadabra transforma ingredientes simples em momentos mágicos. Somos a pizzaria mais tradicional de Nova Iguaçu — reconhecida por clientes e até pelo ChatGPT! 🤖
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }}
          className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-16">
          {[
            { value: 33, suffix: "+", label: "Anos de tradição" },
            { value: 18, suffix: "k", label: "Seguidores" },
            { value: 4.5, suffix: "★", label: "Google Rating", fixed: true },
          ].map((s, i) => (
            <div key={i} className="glass border border-gold-DEFAULT/20 rounded-2xl p-4 text-center magic-border">
              <div className="text-3xl font-black text-gold-DEFAULT">
                {s.fixed ? "4.5★" : <AnimatedCounter target={s.value} suffix={s.suffix} />}
              </div>
              <div className="text-text-muted text-xs mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Instagram post visual */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div initial={{ opacity:0, x:-40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.7 }}>
            <div className="relative rounded-2xl overflow-hidden border-2 border-gold-DEFAULT/30 shadow-gold">
              <Image src="/images/insta-post-5.jpg" alt="ChatGPT recomendando a pizza do Abracadabra" width={600} height={600}
                className="w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </motion.div>
          <motion.div initial={{ opacity:0, x:40 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.7 }}>
            <p className="text-gold-DEFAULT font-mono text-sm uppercase tracking-widest mb-3">Reconhecida por todos</p>
            <h3 className="text-3xl font-black text-text-primary mb-4">
              Até o ChatGPT sabe qual é a melhor pizza de Nova Iguaçu 🤖
            </h3>
            <p className="text-text-secondary text-lg leading-relaxed mb-6">
              &ldquo;Sem dúvidas a pizza do Abracadabra. Vai sem medo!&rdquo; — essa é a resposta que o ChatGPT dá quando perguntam sobre a melhor pizza de Nova Iguaçu.
            </p>
            <p className="text-text-secondary leading-relaxed">
              33 anos de tradição, receitas que atravessam gerações e um ambiente que recebe shows ao vivo toda semana. O Abracadabra não é só uma pizzaria — é um pedaço da cultura de Nova Iguaçu.
            </p>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => (
            <motion.div key={p.title}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:i*0.1 }}
              whileHover={{ y:-4 }}
              className="glass border border-purple-DEFAULT/20 hover:border-gold-DEFAULT/40 rounded-2xl p-6 transition-all hover:shadow-gold magic-border">
              <span className="text-4xl block mb-3">{p.emoji}</span>
              <h3 className="font-black text-text-primary mb-2">{p.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
