import Image from "next/image";
export default function ResultImages({ images, compact = false }: { images: { src: string; width: number; height: number; alt: string }[]; compact?: boolean }) {
  return <div className={`grid gap-5 ${images.length > 1 ? "md:grid-cols-2" : ""}`}>
    {images.map((image) => <Image key={image.src} {...image} alt={image.alt} sizes={compact || images.length > 1 ? "(min-width: 1152px) 536px, (min-width: 768px) 46vw, 92vw" : "(min-width: 1152px) 1054px, 92vw"} className={`w-full ${compact ? "aspect-[16/10] object-cover" : "h-auto"}`} />)}
  </div>;
}
