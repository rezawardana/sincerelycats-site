import { Icon } from "@/components/Icon";
import { facilities, rates } from "@/lib/site";

const tones = [
  "bg-white md:-rotate-2",
  "bg-orange text-ink md:rotate-1 md:-translate-y-3",
  "bg-ink text-cream md:-rotate-1",
];

export function Rates() {
  return (
    <>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {rates.map((r, i) => (
          <div key={r.name} className={`relative rounded-3xl p-6 text-center shadow-lg shadow-ink/10 ${tones[i]}`}>
            <h3 className="font-display text-2xl font-bold">{r.name}</h3>
            <p className="my-3 border-y-2 border-dashed border-current/30 py-4">
              <span className="font-display text-5xl font-bold">{r.price.replace(".000", "rb")}</span>
              <span className="block text-sm font-semibold">per malam</span>
            </p>
            <p className="text-sm font-semibold">{r.note}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border-2 border-dashed border-ink/40 px-5 py-3 font-bold">
        <Icon name="car" className="h-8 w-8 text-accent" />
        Gratis antar-jemput di bawah 5 km
      </p>
    </>
  );
}

export function Facilities() {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
      {facilities.map((f) => (
        <li key={f.title} className="group flex flex-col items-center gap-3 text-center">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-cream text-ink motion-safe:transition-transform motion-safe:group-hover:-rotate-12">
            <Icon name={f.icon} className="h-9 w-9" />
          </span>
          <span className="font-display text-lg font-bold leading-tight">{f.title}</span>
        </li>
      ))}
    </ul>
  );
}
