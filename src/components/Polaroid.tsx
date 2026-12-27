import type { StaticImageData } from "next/image";
import { Photo } from "@/components/Photo";

type Props = { src: StaticImageData; alt: string; caption?: string; className?: string; sizes?: string; preload?: boolean; aspect?: string };

export function Polaroid({ src, alt, caption, className = "", sizes = "(min-width: 768px) 25vw, 50vw", preload, aspect = "aspect-square" }: Props) {
  return (
    <figure className={`rounded-xl bg-white p-2 shadow-lg shadow-ink/10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:rotate-0 motion-safe:hover:-translate-y-1 ${className}`}>
      <Photo src={src} alt={alt} sizes={sizes} preload={preload} className={`${aspect} !rounded-lg`} />
      {caption && <figcaption className="py-2 text-center font-display text-lg font-bold">{caption}</figcaption>}
    </figure>
  );
}
