import Image, { type StaticImageData } from "next/image";

type Props = {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
};

/** Foto yang mengisi kotak induknya (induk harus punya ukuran / aspect ratio). */
export function Photo({ src, alt, className = "", sizes = "(min-width: 768px) 50vw, 100vw", preload }: Props) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-sand ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" preload={preload} className="object-cover" />
    </div>
  );
}
