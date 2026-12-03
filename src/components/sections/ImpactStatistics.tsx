import Link from "next/link";
import {
  ArrowRight,
  FolderCheck,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { ImpactStatisticsResponse } from "@/types/api";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { MotionReveal } from "@/components/ui/MotionReveal";

interface ImpactStatisticsProps {
  stats: ImpactStatisticsResponse;
}

function renderStatIcon(iconName?: string | null) {
  switch (iconName) {
    case "users":
      return <Users className="h-5 w-5" aria-hidden="true" />;
    case "folder-check":
      return <FolderCheck className="h-5 w-5" aria-hidden="true" />;
    case "graduation-cap":
      return <GraduationCap className="h-5 w-5" aria-hidden="true" />;
    case "heart-handshake":
      return <HeartHandshake className="h-5 w-5" aria-hidden="true" />;
    default:
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ImpactStatistics({ stats }: ImpactStatisticsProps) {
  if (!stats || stats.items.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState title="পরিসংখ্যান তথ্য পাওয়া যায়নি" />
      </section>
    );
  }

  return (
    <section
      aria-label="সংস্থার অর্জন ও পরিসংখ্যান"
      className="bg-[#FDF6F6] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          {/* Red Banner Header matching screenshot */}
          <div className="overflow-hidden rounded-2xl bg-[#C62832] px-6 py-8 text-white shadow-md sm:px-10 sm:py-10">
            <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-2xl font-extrabold leading-snug sm:text-3xl">
                  {stats.title ?? "আমাদের কার্যক্রমে অর্জিত মানবিক প্রভাব"}
                </h2>
                {stats.subtitle ? (
                  <p className="mt-2.5 text-sm leading-relaxed text-white/90 sm:text-base">
                    {stats.subtitle}
                  </p>
                ) : null}
              </div>

              <Button
                asChild
                variant="white"
                size="md"
                className="shrink-0 rounded-full text-[#C62832] hover:bg-[#F8FAF8]"
              >
                <Link href={stats.ctaHref ?? "/beneficiary-stories"}>
                  <span>{stats.ctaLabel ?? "বিস্তারিত দেখুন"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          {/* 4-Card Grid overlapping banner bottom cleanly */}
          <div className="-mt-5 grid grid-cols-2 gap-3.5 px-2 sm:gap-5 sm:px-6 lg:grid-cols-4">
            {stats.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col items-center rounded-2xl border border-[#C62832]/12 bg-white p-5 text-center shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C62832]/10 text-[#C62832]">
                  {renderStatIcon(item.icon)}
                </div>
                <p className="mt-3 text-2xl font-extrabold tracking-tight text-[#032D23] sm:text-3xl">
                  {item.value}
                  {item.suffix ?? ""}
                </p>
                <p className="mt-1 text-xs font-bold text-[#202923] sm:text-sm">
                  {item.label}
                </p>
                {item.description ? (
                  <p className="mt-1 hidden text-xs text-[#68746C] sm:block">
                    {item.description}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
