import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  DEMO_KARJE_HASANA_CONTRIBUTORS,
  DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER,
} from "@/data/donors.mock";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { KarjeHasanaContributorGrid } from "@/components/donors/KarjeHasanaContributorGrid";
import { KARJE_HASANA_CONTRIBUTORS_PATH } from "@/constants/site";

const INITIAL_VISIBLE_CONTRIBUTORS = 4;

export function KarjeHasanaContributors() {
  const contributors = DEMO_KARJE_HASANA_CONTRIBUTORS.slice(
    0,
    INITIAL_VISIBLE_CONTRIBUTORS,
  );

  return (
    <section
      aria-label={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.title}
      className="border-b border-[#E8ECE8] bg-white py-6 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeader
            label={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.eyebrow}
            heading={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.title}
            subtitle={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.subtitle}
            align="center"
            className="sm:mx-0 sm:text-left"
          />
        </div>

        <p className="mt-6 text-center text-sm font-medium text-[#647067] sm:mt-8">
          মোট {DEMO_KARJE_HASANA_CONTRIBUTORS.length.toLocaleString("bn-BD")} জন অবদানকারী
        </p>

        <KarjeHasanaContributorGrid
          contributors={contributors}
          className="mt-3 sm:mt-4"
        />

        {DEMO_KARJE_HASANA_CONTRIBUTORS.length > INITIAL_VISIBLE_CONTRIBUTORS ? (
          <div className="mt-7 flex justify-center">
            <Link
              href={KARJE_HASANA_CONTRIBUTORS_PATH}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-[10px] border border-[#E8ECE8] bg-transparent px-4 py-2 text-sm font-semibold text-[#780107] transition-colors hover:border-[#780107] hover:bg-[#F8F8F6]"
            >
              <span>সব দেখুন</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}