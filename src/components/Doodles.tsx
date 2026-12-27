/** Garis bawah coretan tangan di bawah kata. */
export function Squiggle({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      {children}
      <svg viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full text-orange" aria-hidden>
        <path d="M3 9C35 3 55 12 90 8s60-7 107-2" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/** Tepi bergelombang untuk peralihan antar bagian. */
export function Wave({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className={`block h-6 w-full md:h-10 ${flip ? "rotate-180" : ""} ${className}`} aria-hidden>
      <path d="M0 40V22C150 2 300 2 450 18s300 24 450 4 220-18 300 0v18z" fill="currentColor" />
    </svg>
  );
}

/** Jejak kaki kucing kecil sebagai hiasan. */
export function Paws({ className = "" }: { className?: string }) {
  const paw = (x: number, y: number, r: number) => (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <ellipse cx="0" cy="5" rx="8" ry="7" />
      <circle cx="-10" cy="-4" r="3.6" />
      <circle cx="-3.500" cy="-9" r="3.6" />
      <circle cx="4.500" cy="-9" r="3.6" />
      <circle cx="11" cy="-4" r="3.6" />
    </g>
  );
  return (
    <svg viewBox="0 0 150 90" fill="currentColor" className={className} aria-hidden>
      {paw(22, 68, 50)}
      {paw(66, 42, 68)}
      {paw(122, 24, 50)}
    </svg>
  );
}
