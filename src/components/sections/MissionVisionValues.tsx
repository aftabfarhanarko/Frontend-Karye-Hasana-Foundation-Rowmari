import { BookOpenText, GraduationCap, HandHeart } from "lucide-react";

export function MissionVisionValues() {
  const pillars = [
    {
      title: "শিক্ষা",
      description:
        "দ্বীনি ও সাধারণ শিক্ষার সমন্বিত সিলেবাসের মাদ্রাসা প্রতিষ্ঠা; স্কুল, কলেজ ও বিশ্ববিদ্যালয়সহ বিভিন্ন সাধারণ ও কারিগরি বিদ্যালয় প্রতিষ্ঠা; এছাড়া অপ্রাতিষ্ঠানিক শিক্ষার উদ্যোগ গ্রহণ।",
      icon: GraduationCap,
    },
    {
      title: "সেবা",
      description:
        "দরিদ্রদের স্বাবলম্বীকরণ, বন্যার্তদের ত্রাণ ও পুনর্বাসন, নলকূপ ও পানি শোধনাগার স্থাপন, বৃক্ষরোপণ, শীতবস্ত্র বিতরণ, ইফতার বিতরণ, সবার জন্য কুরবানিসহ বিভিন্ন সেবামূলক কার্যক্রম।",
      icon: HandHeart,
    },
    {
      title: "দাওয়াহ",
      description:
        "বই-পুস্তক রচনা ও প্রকাশনা, মসজিদ ও অডিটোরিয়ামভিত্তিক দ্বীনি হালাকাহ, দাওয়াহ বিষয়ক প্রশিক্ষণ ও কর্মশালাসহ অনলাইন-অফলাইনভিত্তিক বহুমাত্রিক কার্যক্রম।",
      icon: BookOpenText,
    },
  ];

  return (
    <section
      aria-labelledby="mission-vision-values-heading"
      className="border-b border-[#E8ECE8] bg-white py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <h2
          id="mission-vision-values-heading"
          data-aos="fade-up"
          className="text-center text-[30px] font-bold leading-tight tracking-tight text-[#111111] sm:text-[38px] lg:text-[46px]"
        >
          উম্মাহর স্বার্থে, সুন্নাহর সাথে
        </h2>

        <div className="mt-10 grid grid-cols-1 divide-y divide-[#E8ECE8] sm:mt-12 lg:mt-16 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {pillars.map(({ title, description, icon: Icon }, idx) => (
            <div
              key={title}
              data-aos="fade-up"
              data-aos-delay={String(idx * 80)}
              className="flex flex-col items-center px-5 py-8 text-center sm:px-8 lg:px-7 lg:py-0"
            >
              <Icon
                className="h-11 w-11 text-primary sm:h-12 sm:w-12"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <h3 className="mt-5 text-[23px] font-bold leading-tight text-[#111111] sm:text-[26px]">
                {title}
              </h3>
              <p className="mt-3 max-w-[340px] text-[15px] leading-[1.75] text-[#333333] sm:text-[16px]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
