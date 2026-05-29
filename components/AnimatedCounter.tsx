"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
interface Props { target: number; suffix?: string; prefix?: string; duration?: number; }
export default function AnimatedCounter({ target, suffix="", prefix="", duration=2000 }: Props) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {once:true, margin:"-50px"});
  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now()-start)/duration,1);
      const e = 1-Math.pow(1-p,4);
      setCount(Math.floor(e*target));
      if (p<1) requestAnimationFrame(tick); else setCount(target);
    };
    requestAnimationFrame(tick);
  },[inView,target,duration]);
  return <span ref={ref}>{prefix}{count.toLocaleString("pt-BR")}{suffix}</span>;
}
