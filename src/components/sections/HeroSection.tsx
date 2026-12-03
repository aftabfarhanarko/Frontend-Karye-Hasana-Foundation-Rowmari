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
      className="relative overflow-hidden bg-[#58030B] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="relative overflow-hidden rounded-xl bg-[#58030B] shadow-xl ring-1 ring-white/15">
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

            {/* Editorial Burgundy Scrim preserving right portrait */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#58030B] via-[#58030B]/80 to-[#58030B]/25 lg:bg-gradient-to-r lg:from-[#58030B] lg:via-[#58030B]/90 lg:to-transparent"
            />

            <div className="relative z-10 flex min-h-[430px] flex-col justify-end p-6 sm:min-h-[480px] sm:p-10 lg:min-h-[520px] lg:max-w-2xl lg:justify-center lg:p-14">
              {hero.badgeText ? (
                <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-md border border-white/25 bg-[#790208]/90 px-3.5 py-1.5 text-xs font-semibold text-white">
                  <Sparkles className="h-3.5 w-3.5 text-[#038D48]" aria-hidden="true" />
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
                    variant="green"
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
                    className="w-full border border-white/30 bg-white/10 text-white hover:bg-white hover:text-[#58030B] sm:w-auto"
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
