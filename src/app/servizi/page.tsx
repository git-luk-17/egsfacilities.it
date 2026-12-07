import type { Metadata } from "next";
import Image from "next/image";
import PageTitle from "@/components/PageTitle";
import { servizi } from "@/content/site";

export const metadata: Metadata = { title: "Servizi" };

export default function Servizi() {
  return (
    <>
      <PageTitle titolo="Servizi" sottotitolo="Tutto ciò che serve a un impianto a biomasse per funzionare bene." />
      <div className="mx-auto max-w-6xl space-y-16 px-6 py-16">
        {servizi.map((s, i) => (
          <section key={s.slug} id={s.slug} className="grid scroll-mt-24 items-center gap-8 md:grid-cols-2">
            <div className={`relative aspect-[3/2] overflow-hidden rounded-lg ${i % 2 === 1 ? "md:order-2" : ""}`}>
              <Image
                src={s.immagine.src}
                alt={s.immagine.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-brand-900">{s.titolo}</h2>
              <p className="mt-3 text-stone-700">{s.descrizione}</p>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
