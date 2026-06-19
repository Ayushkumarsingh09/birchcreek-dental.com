import Image from "next/image";
import { cn } from "@/lib/utils";

interface SectionImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  sizes?: string;
}

export function SectionImage({
  src,
  alt,
  fill = true,
  width,
  height,
  priority = false,
  className,
  imageClassName,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: SectionImageProps) {
  return (
    <div className={cn("relative overflow-hidden bg-warm-white-dark", fill && "h-full w-full", className)}>
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        priority={priority}
        sizes={fill ? sizes : undefined}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
