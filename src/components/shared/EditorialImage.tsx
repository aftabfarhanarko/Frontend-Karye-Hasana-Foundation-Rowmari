import { SafeImage } from "@/components/ui/SafeImage";
import { cn } from "@/lib/utils/cn";

interface EditorialImageProps {
  src?: string | null;
  alt: string;
  aspectClass?: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  fallbackSrc?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = "aspect-[16/10]",
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
  imgClassName,
  fallbackSrc = "/images/fallback-card.svg",
}: EditorialImageProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[12px] border border-[#E8ECE8] bg-[#F8F8F6]",
        aspectClass,
        className,
      )}
    >
      <SafeImage
        src={src ?? fallbackSrc}
        fallbackSrc={fallbackSrc}
        alt={alt}
        fill
        sizes={sizes}
        className={cn("object-cover transition-transform duration-500 ease-out", imgClassName)}
      />
    </div>
  );
}
