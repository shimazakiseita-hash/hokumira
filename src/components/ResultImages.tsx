import Image from "next/image";
export default function ResultImages({ images, compact = false }: { images: { src: string; width: number; height: number; alt: string }[]; compact?: boolean }) {
  return <div className={`result-images grid gap-5 ${images.length > 1 && compact ? "md:grid-cols-2" : ""}`}>
    {images.map((image) => <div key={image.src} className="result-frame overflow-hidden rounded-lg"><Image {...image} alt={image.alt} sizes="(min-width: 1152px) 536px, (min-width: 1024px) 44vw, 92vw" className={`w-full object-cover ${compact ? "aspect-[16/10]" : "h-auto"}`} /></div>)}
  </div>;
}
