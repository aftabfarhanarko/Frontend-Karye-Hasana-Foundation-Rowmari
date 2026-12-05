import type { Metadata } from "next";
import { DEMO_KARJE_HASANA_CONTRIBUTORS, DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER } from "@/data/donors.mock";
import { InternalPageHeader } from "@/components/shared/InternalPageHeader";
import { KarjeHasanaContributorGrid } from "@/components/donors/KarjeHasanaContributorGrid";

export const metadata: Metadata = {
  title: "কর্জে হাসানা তহবিলে অনুদানকারী",
  description: DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.subtitle,
  alternates: { canonical: "/qard-hasana/contributors" },
};

export default function KarjeHasanaContributorsPage() {
  return (
    <div className="bg-white text-[#1F1F1F]">
      <InternalPageHeader
        breadcrumbs={[
          { label: "কর্জে হাসানা", href: "/qard-hasana" },
          { label: "তহবিলে অনুদানকারী" },
        ]}
        eyebrow={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.eyebrow}
        title={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.title}
        description={DEMO_KARJE_HASANA_CONTRIBUTORS_HEADER.subtitle}
        meta={
          <p className="text-sm font-medium text-[#647067]">
            মোট {DEMO_KARJE_HASANA_CONTRIBUTORS.length.toLocaleString("bn-BD")} জন অবদানকারী
          </p>
        }
      />

      <section className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <KarjeHasanaContributorGrid contributors={DEMO_KARJE_HASANA_CONTRIBUTORS} />
        </div>
      </section>
    </div>
  );
}
