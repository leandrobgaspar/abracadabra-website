"use client";
import { useEffect, useState } from "react";
export default function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const u = () => { const {scrollTop,scrollHeight,clientHeight} = document.documentElement; setP((scrollTop/(scrollHeight-clientHeight))*100); };
    window.addEventListener("scroll", u, {passive:true});
    return () => window.removeEventListener("scroll", u);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[200] h-[3px] bg-transparent pointer-events-none">
      <div className="h-full bg-gradient-to-r from-purple-DEFAULT via-gold-DEFAULT to-purple-light transition-[width] duration-75" style={{width:`${p}%`}} />
    </div>
  );
}
