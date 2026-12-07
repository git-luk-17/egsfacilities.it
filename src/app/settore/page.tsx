import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = { title: "Il settore" };

export default function Settore() {
  return (
    <>
      <PageTitle titolo="Il settore" sottotitolo="Biogas e biometano: perché la gestione degli impianti conta." />
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-stone-700">
        <p>
          [BOZZA] Il biometano è una delle leve della transizione energetica italiana. Gli impianti, una volta
          costruiti, devono funzionare in modo continuo ed efficiente: approvvigionamento delle biomasse,
          equilibrio biologico del digestore, manutenzione e gestione dei sottoprodotti.
        </p>
        <p>[BOZZA] Testo da scrivere insieme: a chi ci rivolgiamo e come lavoriamo.</p>
      </div>
    </>
  );
}
