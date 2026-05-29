"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
export default function CookieBanner() {
  const [v, setV] = useState(false);
  useEffect(() => { if (!localStorage.getItem("cookie-consent")) setV(true); },[]);
  const accept = () => { localStorage.setItem("cookie-consent","accepted"); setV(false); };
  return (
    <AnimatePresence>
      {v && (
        <motion.div initial={{y:100,opacity:0}} animate={{y:0,opacity:1}} exit={{y:100,opacity:0}} transition={{type:"spring",stiffness:200,damping:25}}
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-50 glass border border-purple-DEFAULT/30 rounded-2xl p-5 shadow-card">
          <p className="text-text-secondary text-sm leading-relaxed mb-4">
            🍪 Usamos cookies para melhorar sua experiência, conforme a <strong className="text-text-primary">LGPD</strong>.
          </p>
          <button onClick={accept} className="w-full py-2 rounded-xl bg-magic-gradient text-white text-sm font-semibold hover:shadow-purple transition-all">
            Entendido
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
