import Link from "next/link";
import type { HeroContent } from "@/types/api";
import { SafeImage } from "@/components/ui/SafeImage";

interface HeroSectionProps {
  hero: HeroContent;
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section
      aria-label="প্রধান পরিচিতি"
      className="bg-white py-4 sm:py-6 lg:py-8"
    >
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl border border-[#DCE5DF] bg-gradient-to-r from-[#044F2E] via-[#066B3B] to-[#087E45] text-white shadow-md">
          {/* Subtle atmospheric green glow matching outdoor foliage tone */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_78%_30%,rgba(124,209,138,0.22),transparent_55%)]"
          />

          {/* Founder portrait anchored on the right side with seamless left-edge fade */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-[46%] sm:w-[44%] md:w-[40%] lg:w-[36%]">
            <div className="relative h-full w-full [mask-image:linear-gradient(to_right,transparent_0%,black_24%)]">
              <SafeImage
                src={hero.imageUrl}
                fallbackSrc="/images/founder-portrait.jpg"
                alt={hero.imageAlt ?? hero.headline}
                fill
                preload
                fetchPriority="high"
                loading="eager"
                sizes="(max-width: 640px) 48vw, (max-width: 1024px) 42vw, 460px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Foreground copy and bottom CTA bar */}
          <div className="relative z-10 flex min-h-[340px] flex-col justify-between p-4 sm:min-h-[420px] sm:p-8 lg:min-h-[470px] lg:p-12">
            <div className="max-w-[58%] sm:max-w-[58%] lg:max-w-[60%] pt-2 sm:pt-4">
              <h1 className="text-[1.25rem] font-extrabold leading-[1.3] tracking-tight text-white sm:text-3xl lg:text-[2.65rem]">
                {hero.headline}
              </h1>

              <p className="mt-3 text-[0.8125rem] leading-[1.65] text-white/95 sm:mt-4 sm:text-base lg:max-w-xl lg:text-[1.0625rem]">
                {hero.description}
              </p>

              {(hero.founderName || hero.founderTitle || hero.founderOrganization) && (
                <>
                  <div
                    aria-hidden="true"
                    className="my-3.5 h-px w-full max-w-[260px] bg-white/35 sm:my-5 sm:max-w-sm"
                  />

                  <div className="space-y-0.5 sm:space-y-1">
                    {hero.founderName ? (
                      <p className="text-[0.9375rem] font-bold leading-snug text-white sm:text-xl lg:text-[1.35rem]">
                        {hero.founderName}
                      </p>
                    ) : null}
                    {hero.founderTitle ? (
                      <p className="text-[0.75rem] font-medium leading-snug text-white/90 sm:text-sm lg:text-base">
                        {hero.founderTitle}
                      </p>
                    ) : null}
                    {hero.founderOrganization ? (
                      <p className="text-[0.75rem] font-medium leading-snug text-white/85 sm:text-sm lg:text-base">
                        {hero.founderOrganization}
                      </p>
                    ) : null}
                  </div>
                </>
              )}
            </div>

            {hero.primaryCta ? (
              <div className="mt-5 pt-1 sm:mt-8">
                <Link
                  href={hero.primaryCta.href}
                  className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-white/25 bg-[#078747] px-6 text-sm font-bold text-white shadow-sm transition-colors duration-200 hover:bg-[#056B38] sm:h-12 sm:w-auto sm:min-w-[210px] sm:text-base"
                >
                  {hero.primaryCta.label}
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
