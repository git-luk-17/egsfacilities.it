import Image from "next/image";
import Link from "next/link";
import { azienda, immagineHero, servizi, valori } from "@/content/site";

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-brand-900 text-white">
        <Image
          src={immagineHero.src}
          alt={immagineHero.alt}
          fill
          preload
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-brand-900/70" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
            Forniture e servizi per impianti di biogas e biometano
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-brand-100">
            {azienda.nome} affianca produttori e gestori di impianti a biomasse: prodotti chimici,
            materie prime, gestione e manutenzione, con un unico interlocutore.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/contatti" className="rounded-md bg-white px-5 py-3 font-medium text-brand-900 hover:bg-brand-100">
              Contattaci
            </Link>
            <Link href="/servizi" className="rounded-md border border-white/60 px-5 py-3 font-medium hover:bg-white/10">
              I nostri servizi
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold text-brand-900">Cosa facciamo</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servizi.map((s) => (
            <Link key={s.slug} href={`/servizi#${s.slug}`} className="overflow-hidden rounded-lg border border-stone-200 hover:border-brand-600">
              <div className="relative aspect-[3/2]">
                <Image
                  src={s.immagini[0].src}
                  alt={s.immagini[0].alt}
                  fill
                  sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-stone-900">{s.titolo}</h3>
                <p className="mt-2 text-sm text-stone-600">{s.breve}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-stone-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:grid-cols-3">
          {valori.map((v) => (
            <div key={v.titolo}>
              <h3 className="font-semibold text-brand-800">{v.titolo}</h3>
              <p className="mt-2 text-stone-600">{v.testo}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
