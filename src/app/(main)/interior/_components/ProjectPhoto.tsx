import Image from "next/image";
import { isPreOptimizedMedia } from "@/lib/media-url";

export default function ProjectPhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="group relative h-full w-full overflow-hidden rounded-[22px] sm:rounded-[28px] bg-[var(--color-ink-deep)]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 58vw"
        unoptimized={isPreOptimizedMedia(src)}
        className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
    </div>
  );
}
