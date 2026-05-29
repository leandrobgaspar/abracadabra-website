"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
export default function BackToTop() {
  const [v, setV] = useState(false);
  useEffect(() => { const c = () => setV(window.scrollY>400); window.addEventListener("scroll",c,{passive:true}); return ()=>window.removeEventListener("scroll",c); },[]);
  return (
    <AnimatePresence>
      {v && (
        <motion.button initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}} whileHover={{scale:1.1}} whileTap={{scale:0.95}}
          onClick={() => window.scrollTo({top:0,behavior:"smooth"})}
          className="fixed bottom-24 right-6 z-40 w-10 h-10 rounded-xl glass border border-purple-DEFAULT/40 hover:border-gold-DEFAULT/60 text-text-secondary hover:text-gold-DEFAULT flex items-center justify-center transition-colors shadow-card"
          aria-label="Voltar ao topo">
          <ArrowUp size={16} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
