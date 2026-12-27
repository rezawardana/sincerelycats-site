import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; className?: string };

/** Tombol utama yang membuka WhatsApp di tab baru. */
export function WaButton({ href, children, className = "px-6 py-3" }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block whitespace-nowrap rounded-full bg-accent text-center font-bold text-white hover:bg-accent-dark ${className}`}
    >
      {children}
    </a>
  );
}
