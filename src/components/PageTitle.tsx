export default function PageTitle({ titolo, sottotitolo }: { titolo: string; sottotitolo?: string }) {
  return (
    <section className="bg-brand-50">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <h1 className="text-3xl font-semibold text-brand-900 sm:text-4xl">{titolo}</h1>
        {sottotitolo && <p className="mt-3 max-w-2xl text-lg text-stone-700">{sottotitolo}</p>}
      </div>
    </section>
  );
}
