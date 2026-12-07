import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import { azienda } from "@/content/site";

export const metadata: Metadata = { title: "Contatti" };

export default function Contatti() {
  return (
    <>
      <PageTitle titolo="Contatti" sottotitolo="Raccontaci il tuo impianto: ti ricontattiamo noi." />
      <div className="mx-auto max-w-3xl space-y-4 px-6 py-16 text-stone-700">
        <p>Email: {azienda.email}</p>
        <p>PEC: {azienda.pec}</p>
        <p className="text-sm text-stone-500">[Il modulo di contatto arriverà nel prossimo passo.]</p>
      </div>
    </>
  );
}
