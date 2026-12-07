import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";

export const metadata: Metadata = { title: "Chi siamo" };

export default function ChiSiamo() {
  return (
    <>
      <PageTitle titolo="Chi siamo" />
      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16 text-stone-700">
        <p>
          [BOZZA] Eco Green Solutions è una società nata per accompagnare chi produce energia da fonti
          rinnovabili, con particolare attenzione agli impianti a biomasse. Lavoriamo con una rete di partner
          tecnici qualificati e un principio fermo: la massima professionalità in ogni servizio.
        </p>
        <p>[BOZZA] Presentazione del team da definire insieme.</p>
      </div>
    </>
  );
}
