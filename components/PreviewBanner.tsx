"use client";
import { useState, useEffect } from "react";
import { X } from "lucide-react";
export default function PreviewBanner({ businessName }: { businessName: string }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => { if (!sessionStorage.getItem("preview-banner-dismissed")) setVisible(true); }, []);
  const dismiss = () => { sessionStorage.setItem("preview-banner-dismissed","1"); setVisible(false); };
  const msg = encodeURIComponent(`Olá Leandro! Vi o preview do site de ${businessName} e tenho interesse. Podemos conversar?`);
  if (!visible) return null;
  return (
    <div className="fixed top-0 left-0 right-0 z-[100] bg-gradient-to-r from-purple-dark via-purple-DEFAULT to-purple-dark text-white border-b border-gold-DEFAULT/30">
      <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-center flex-1">
          ✨ <strong>Preview gratuito</strong> criado para <strong>{businessName}</strong> —{" "}
          <a href={`https://wa.me/5521979260172?text=${msg}`} target="_blank" rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-gold-DEFAULT transition-colors font-semibold">
            Gostou? Fale com Leandro para adquirir →
          </a>
        </p>
        <button onClick={dismiss} className="flex-shrink-0 p-1 rounded hover:bg-white/20 transition-colors" aria-label="Fechar banner">
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
