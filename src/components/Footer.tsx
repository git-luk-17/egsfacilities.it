import Link from "next/link";
import { azienda } from "@/content/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-50">
      <div className="mx-auto grid max-w-6xl gap-2 px-6 py-8 text-sm text-stone-600">
        <p className="font-medium text-stone-800">{azienda.ragioneSociale}</p>
        <p>Sede: {azienda.sede} · P.IVA {azienda.piva}</p>
        <p>Email: {azienda.email} · PEC: {azienda.pec}</p>
        <p>
          <Link href="/privacy" className="underline hover:text-brand-700">Privacy e cookie</Link>
        </p>
      </div>
    </footer>
  );
}
