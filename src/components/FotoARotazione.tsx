"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Immagine } from "@/content/site";

type Props = {
  immagini: Immagine[];
  // Secondi tra un cambio e l'altro
  intervallo?: number;
  // Ritardo iniziale (secondi), per non far cambiare tutte le sezioni insieme
  ritardo?: number;
  sizes: string;
  className?: string;
};

// Mostra le foto una alla volta con dissolvenza, cambiando ogni `intervallo` secondi.
// Si ferma quando il mouse è sopra; i pallini permettono di scegliere la foto.
// Se nel sistema sono disattivate le animazioni, le foto cambiano senza dissolvenza.
export default function FotoARotazione({ immagini, intervallo = 5, ritardo = 0, sizes, className = "" }: Props) {
  const [attiva, setAttiva] = useState(0);
  const [inPausa, setInPausa] = useState(false);

  useEffect(() => {
    if (inPausa || immagini.length < 2) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const avvio = setTimeout(() => {
      timer = setInterval(() => setAttiva((i) => (i + 1) % immagini.length), intervallo * 1000);
    }, ritardo * 1000);
    return () => {
      clearTimeout(avvio);
      if (timer) clearInterval(timer);
    };
  }, [inPausa, immagini.length, intervallo, ritardo]);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setInPausa(true)}
      onMouseLeave={() => setInPausa(false)}
    >
      {immagini.map((img, i) => (
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          fill
          sizes={sizes}
          aria-hidden={i !== attiva}
          className={`object-cover transition-opacity duration-1000 motion-reduce:transition-none ${i === attiva ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {immagini.length > 1 && (
        <div className="absolute inset-x-0 bottom-3 flex justify-center gap-2">
          {immagini.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setAttiva(i)}
              aria-label={`Mostra foto ${i + 1} di ${immagini.length}`}
              aria-current={i === attiva}
              className={`h-2.5 w-2.5 rounded-full shadow ring-1 ring-black/20 transition ${
                i === attiva ? "bg-white" : "bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
