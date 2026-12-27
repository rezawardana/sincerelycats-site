const paths = {
  cabin: "M4 21V6.5L12 3l8 3.5V21M4 21h16M4 12h16M12 12v9M9.5 16v.5M14.5 16v.5",
  camera: "M4 5.5 17 9l-1.8 5.5L3 11zM15.5 14l4.5 1.2M8 13l-1.5 4H3m0-3v6",
  snow: "M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 6.5l2.5-2M9.5 19.500 12 17.500l2.500 2",
  litter: "M3 10h18l-2 9H5zM7 14.500h.1M11 15.500h.1M15 14h.1M8 7c0-2 2-3 4-3s4 1 4 3",
  sparkle: "M11 3c.8 4.500 2.500 6.200 7 7-4.500.8-6.200 2.500-7 7-.8-4.500-2.500-6.200-7-7 4.500-.8 6.200-2.500 7-7zM18.500 16v5M16 18.500h5",
  chat: "M4 5h16v11H10l-5 4v-4H4zM8.500 10.500h.1M12 10.500h.1M15.500 10.500h.1",
  car: "M3 16v-4l2.500-5h11l3 5 1.500 1v3h-2.500M9 16h6M3 16h1.500M6.800 18.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400zM17.200 18.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400zM4.500 12h14",
  scissors: "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.500 7.500 20 18M8.500 16.500 20 6",
  book: "M5 4h13v16H7a2 2 0 0 1-2-2zM5 18a2 2 0 0 1 2-2h11M11.500 7.500v5M9 10h5",
  food: "M3 13h18c-.5 4.500-3 7-9 7s-8.500-2.500-9-7zM7 10h.1M11 8h.1M15.500 10h.1M13 5h.1",
  carrier: "M4 9h16v11H4zM8 9c0-6 8-6 8 0M8 12v5M12 12v5M16 12v5",
  toy: "M4 16c0-5 4-8 8.500-7 3 .7 4.500 3 7.500 4-1.500 3.500-5 4-9 4H4zM9 9.500C8 6.500 12 5.500 12.500 9M8 13.500h.1M4 16c-2 1-1 4 2 3.500",
  pin: "M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  insta: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.200 6.800h.1",
  check: "M4 12.500 9.500 18 20 6",
};

export type IconName = keyof typeof paths;

/** Ikon garis bergaya coretan. Warna mengikuti teks. */
export function Icon({ name, className = "h-7 w-7" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden>
      <path d={paths[name]} />
    </svg>
  );
}
