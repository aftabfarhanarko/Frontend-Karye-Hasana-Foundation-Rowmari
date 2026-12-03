import Link from "next/link";
import { ArrowRight, HeartHandshake, Sparkles } from "lucide-react";
import type { HeroContent } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";
import { Button } from "@/components/ui/Button";

interface HeroSectionProps {
  hero: HeroContent;
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section
      aria-label="প্রধান পরিচিতি"
      className="relative overflow-hidden bg-[#032D23] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="relative overflow-hidden rounded-2xl bg-[#032D23] shadow-xl ring-1 ring-white/10">
          {/* Background Image Layer — High-priority LCP image */}
          <div className="relative min-h-[430px] sm:min-h-[480px] lg:min-h-[520px]">
            <SafeImage
              src={hero.imageUrl}
              fallbackSrc="/images/hero-foundation.jpg"
              alt={hero.imageAlt ?? hero.headline}
              fill
              preload
              fetchPriority="high"
              loading="eager"
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-[72%_20%] sm:object-right"
            />

            {/* Readable dark-green gradient scrim preserving right-side portrait */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#032D23] via-[#032D23]/75 to-[#032D23]/30 lg:bg-gradient-to-r lg:from-[#032D23] lg:via-[#032D23]/88 lg:to-transparent"
            />

            {/* Foreground Text & Actions */}
            <div className="relative z-10 flex min-h-[430px] flex-col justify-end p-6 sm:min-h-[480px] sm:p-10 lg:min-h-[520px] lg:max-w-2xl lg:justify-center lg:p-14">
              {hero.badgeText ? (
                <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#E6B85C]/40 bg-[#064B36]/80 px-3.5 py-1.5 text-xs font-semibold text-[#E6B85C] backdrop-blur-xs">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{hero.badgeText}</span>
                </div>
              ) : null}

              <h1 className="text-[1.75rem] font-extrabold leading-[1.3] tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                {hero.headline}
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base lg:text-[1.0625rem]">
                {hero.description}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                {hero.primaryCta ? (
                  <Button
                    asChild
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <Link href={hero.primaryCta.href}>
                      <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                      <span>{hero.primaryCta.label}</span>
                    </Link>
                  </Button>
                ) : null}

                {hero.secondaryCta ? (
                  <Button
                    asChild
                    variant="white"
                    size="lg"
                    className="w-full border border-white/25 bg-white/10 text-white hover:bg-white hover:text-[#032D23] sm:w-auto"
                  >
                    <Link href={hero.secondaryCta.href}>
                      <span>{hero.secondaryCta.label}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Button>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
