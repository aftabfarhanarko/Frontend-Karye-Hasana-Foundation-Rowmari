import Link from "next/link";
import { ArrowRight, HeartHandshake, ShieldCheck } from "lucide-react";
import type { HeroContent } from "@/types/api";
import { Button } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";

interface HeroSectionProps {
  hero: HeroContent;
}

export function HeroSection({ hero }: HeroSectionProps) {
  const heroBgSrc =
    hero.imageUrl && hero.imageUrl !== "/images/hero-founder-banner.jpg"
      ? hero.imageUrl
      : "/images/hero-bg.jpg";

  return (
    <section
      aria-label="প্রধান পরিচিতি"
      className="relative overflow-hidden bg-[#0F172A]"
    >
      {/* Full-width Hero Background Image */}
      <SafeImage
        src={heroBgSrc}
        fallbackSrc="/images/hero-bg.jpg"
        alt={hero.imageAlt ?? hero.headline}
        fill
        preload
        fetchPriority="high"
        loading="eager"
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Readable Left-to-Right Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/92 via-[#0F172A]/72 to-[#0F172A]/25"
      />

      {/* Subtle Islamic Geometric Pattern Accent on Left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-[0.06]"
        style={{
          backgroundImage: "url('/images/islamic-pattern-tile.jpg')",
          backgroundSize: "320px 320px",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Overlaid Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-36 lg:pt-40">
        <div className="max-w-2xl space-y-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#4ADE80]" aria-hidden="true" />
            <span>অলাভজনক ও মানবকল্যাণমূলক ইসলামি ফাউন্ডেশন</span>
          </span>

          <h1 className="text-2xl font-extrabold leading-[1.28] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {hero.headline}
          </h1>

          <p className="max-w-xl text-sm leading-[1.8] text-slate-200 sm:text-base lg:text-[1.0625rem]">
            {hero.description}
          </p>

          {(hero.founderName || hero.founderTitle || hero.founderOrganization) && (
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-slate-100 sm:text-base">
              {hero.founderName ? (
                <span className="font-bold text-white">{hero.founderName}</span>
              ) : null}
              {hero.founderName && (hero.founderTitle || hero.founderOrganization) ? (
                <span aria-hidden="true" className="text-white/50">
                  •
                </span>
              ) : null}
              {hero.founderTitle ? (
                <span className="font-semibold text-[#4ADE80]">{hero.founderTitle}</span>
              ) : null}
              {hero.founderTitle && hero.founderOrganization ? (
                <span aria-hidden="true" className="text-white/50">
                  •
                </span>
              ) : null}
              {hero.founderOrganization ? (
                <span className="text-slate-200">{hero.founderOrganization}</span>
              ) : null}
            </p>
          )}

          <div className="flex flex-row items-center gap-2 pt-2 sm:gap-3">
            <Button
              asChild
              variant="primary"
              size="lg"
              className="min-h-[44px] flex-1 px-2.5 text-[12px] shadow-md sm:min-h-[52px] sm:w-auto sm:flex-none sm:px-7 sm:text-base"
            >
              <Link href="/donate">
                <HeartHandshake className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                <span>অনুদান প্রদান করুন</span>
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="min-h-[44px] flex-1 border-white/45 bg-transparent px-2.5 text-[12px] text-white transition-all duration-200 hover:border-white/75 hover:bg-white/15 hover:text-white hover:backdrop-blur-xs sm:min-h-[52px] sm:w-auto sm:flex-none sm:px-7 sm:text-base"
            >
              <Link href={hero.primaryCta?.href || "/about"}>
                <span>আমাদের সম্পর্কে জানুন</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
