import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import { servizi } from "@/content/site";

export const metadata: Metadata = { title: "Servizi" };

export default function Servizi() {
  return (
    <>
      <PageTitle titolo="Servizi" sottotitolo="Tutto ciò che serve a un impianto a biomasse per funzionare bene." />
      <div className="mx-auto max-w-6xl space-y-12 px-6 py-16">
        {servizi.map((s) => (
          <section key={s.slug} id={s.slug} className="scroll-mt-24">
            <h2 className="text-2xl font-semibold text-brand-900">{s.titolo}</h2>
            <p className="mt-3 max-w-3xl text-stone-700">{s.descrizione}</p>
          </section>
        ))}
      </div>
    </>
  );
}
