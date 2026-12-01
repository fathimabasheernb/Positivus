import React from "react";
import { ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    id: 1,
    description:
      "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
  },
  {
    id: 2,
    description:
      "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
  },
  {
    id: 3,
    description:
      "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
  },
];

function CaseStudies() {
  return (
    <section id="case-studies" className="w-full mt-20 md:mt-24">
      {/* SECTION HEADING */}

      <div
        className="
          flex
          flex-col
          md:flex-row
          items-start
          md:items-center
          gap-4
          md:gap-6
          mb-8
          md:mb-10
        "
      >
        <h2 className="text-[28px] lg:text-[30px] font-semibold text-[#191A23] leading-tight shrink-0">
          <span className="bg-[#B9FF66] px-2 py-1 rounded-[5px]">
            Case Studies
          </span>
        </h2>

        <p className="text-[14px] leading-[1.5] text-[#191A23] max-w-[480px]">
          Explore Real-Life Examples of Our Proven Digital Marketing Success
          through Our Case Studies
        </p>
      </div>

      {/* CASE STUDIES CONTAINER */}

      <div
        className="
          w-full
          min-h-[310px]
          bg-[#191A23]
          rounded-[30px]
          lg:rounded-[40px]
          px-6
          sm:px-8
          md:px-6
          lg:px-10
          xl:px-[60px]
          py-8
          md:py-10
          lg:py-[60px]
          grid
          grid-cols-1
          md:grid-cols-3
          items-stretch
          gap-7
          md:gap-0
        "
      >
        {caseStudies.map((study, index) => (
          <div
            key={study.id}
            className={`
              min-w-0
              flex
              flex-col
              justify-between
              gap-5
              md:px-4
              lg:px-6
              ${
                index === 0
                  ? "md:pl-0"
                  : ""
              }
              ${
                index === 2
                  ? "md:pr-0"
                  : ""
              }
              ${
                index !== 2
                  ? "border-b border-white/40 pb-6 md:border-b-0 md:border-r md:border-white/40 md:pb-0"
                  : ""
              }
            `}
          >
            {/* DESCRIPTION */}

            <p
              className="
                text-[#F3F3F3]
                text-[13px]
                leading-[1.6]
                w-full
              "
            >
              {study.description}
            </p>

            {/* LEARN MORE */}

            <a
              href="#contact"
              className="
                flex
                items-center
                gap-2
                text-[#B9FF66]
                text-[13px]
                w-fit
                whitespace-nowrap
                hover:gap-4
                transition-all
                duration-300
              "
            >
              Learn more

              <ArrowUpRight size={20} strokeWidth={2} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CaseStudies;