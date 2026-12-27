import { reviews, reviewsUrl } from "@/lib/site";

/** Di HP digeser ke samping; di layar lebar disusun tiga kolom. */
export function Reviews() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <h2 className="text-center font-display text-4xl font-bold md:text-5xl">Kata para pawrent</h2>
      <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
        {reviews.map((r) => (
          <li key={r.name} className="flex w-[85%] shrink-0 snap-center flex-col rounded-3xl bg-white p-6 shadow-md shadow-ink/10 md:w-auto">
            <p className="text-xl tracking-wider text-orange" role="img" aria-label={`${r.stars} dari 5 bintang`}>
              {"★".repeat(r.stars)}
            </p>
            <blockquote className="mt-3 whitespace-pre-line">{r.text}</blockquote>
            <p className="mt-auto pt-4 font-display text-lg font-bold">{r.name}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center">
        <a href={reviewsUrl} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full border-2 border-ink px-6 py-2.5 font-bold hover:bg-ink hover:text-cream">
          Semua ulasan di Google Maps
        </a>
      </p>
    </section>
  );
}
