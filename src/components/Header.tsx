import Link from "next/link";
import { azienda, navigazione } from "@/content/site";

export default function Header() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-brand-800">
          {azienda.nome}
        </Link>
        <nav className="flex flex-wrap gap-6 text-sm text-stone-700">
          {navigazione.map((v) => (
            <Link key={v.href} href={v.href} className="hover:text-brand-700">
              {v.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
