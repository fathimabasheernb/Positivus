import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

const processes = [
  {
    id: "01",
    title: "Consultation",
    description:
      "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your specific needs and tailor our services to best fit your requirements.",
  },
  {
    id: "02",
    title: "Research and Strategy Development",
    description:
      "We conduct detailed research into your industry, competitors, and target audience. Based on our findings, we develop a customized digital marketing strategy aligned with your business objectives.",
  },
  {
    id: "03",
    title: "Implementation",
    description:
      "Our team puts the strategy into action by implementing the selected marketing campaigns, creating content, optimizing your website, and setting up the necessary marketing tools.",
  },
  {
    id: "04",
    title: "Monitoring and Optimization",
    description:
      "We continuously monitor campaign performance, analyze important metrics, and make data-driven improvements to maximize results and improve marketing effectiveness.",
  },
  {
    id: "05",
    title: "Reporting and Communication",
    description:
      "We provide regular reports on campaign performance, key achievements, and areas for improvement while keeping you informed throughout the process.",
  },
  {
    id: "06",
    title: "Continual Improvement",
    description:
      "We continuously refine our strategies based on performance data, customer feedback, and changing market trends to support your long-term business growth.",
  },
];

function WorkingProcess() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleProcess = (index) => {
    setActiveIndex((current) => (current === index ? -1 : index));
  };

  return (
    <section
      id="working-process"
      className="w-full mt-20 md:mt-24 lg:mt-28"
    >
      {/* SECTION HEADING */}

      <div className="
        flex
        flex-col
        md:flex-row
        items-start
        md:items-center
        gap-4
        md:gap-6
        mb-8
        md:mb-10
        lg:mb-12
      ">
        <h2 className="
          text-[28px]
          lg:text-[30px]
          font-semibold
          text-[#191A23]
          leading-tight
          shrink-0
        ">
          <span className="bg-[#B9FF66] px-2 py-1 rounded-[5px]">
            Our Working Process
          </span>
        </h2>

        <p className="
          text-[14px]
          leading-[1.5]
          text-[#191A23]
          max-w-[350px]
        ">
          Step-by-Step Guide to Achieving Your Business Goals
        </p>
      </div>

      {/* ACCORDION */}

      <div className="w-full flex flex-col gap-4 md:gap-5">

        {processes.map((process, index) => {
          const isActive = activeIndex === index;

          return (
            <div
              key={process.id}
              className={`
                w-full
                rounded-[22px]
                md:rounded-[28px]
                border
                border-black
                border-b-[4px]
                overflow-hidden
                transition-colors
                duration-300
                ${
                  isActive
                    ? "bg-[#B9FF66]"
                    : "bg-[#F3F3F3]"
                }
              `}
            >
              {/* HEADER */}

              <button
                type="button"
                onClick={() => toggleProcess(index)}
                aria-expanded={isActive}
                className="
                  w-full
                  min-h-[72px]
                  md:min-h-[82px]
                  px-5
                  md:px-7
                  lg:px-8
                  flex
                  items-center
                  justify-between
                  gap-4
                  text-left
                "
              >
                {/* NUMBER AND TITLE */}

                <div className="flex items-center gap-4 md:gap-6 min-w-0">

                  <span className="
                    text-[25px]
                    md:text-[30px]
                    lg:text-[34px]
                    font-medium
                    text-[#191A23]
                    leading-none
                    shrink-0
                  ">
                    {process.id}
                  </span>

                  <h3 className="
                    text-[15px]
                    md:text-[16px]
                    lg:text-[18px]
                    font-medium
                    text-[#191A23]
                    leading-[1.4]
                  ">
                    {process.title}
                  </h3>

                </div>

                {/* TOGGLE ICON */}

                <span className="
                  w-[32px]
                  h-[32px]
                  md:w-[38px]
                  md:h-[38px]
                  rounded-full
                  border
                  border-[#191A23]
                  flex
                  items-center
                  justify-center
                  shrink-0
                  bg-white/40
                ">
                  {isActive ? (
                    <Minus size={20} strokeWidth={2} />
                  ) : (
                    <Plus size={20} strokeWidth={2} />
                  )}
                </span>
              </button>

              {/* DESCRIPTION */}

              <div
                className={`
                  grid
                  transition-all
                  duration-300
                  ease-in-out
                  ${
                    isActive
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }
                `}
              >
                <div className="overflow-hidden">

                  <div className="
                    mx-5
                    md:mx-7
                    lg:mx-8
                    border-t
                    border-[#191A23]
                    pt-4
                    pb-6
                  ">
                    <p className="
                      text-[13px]
                      md:text-[14px]
                      leading-[1.7]
                      text-[#191A23]
                      max-w-[950px]
                    ">
                      {process.description}
                    </p>
                  </div>

                </div>
              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}

export default WorkingProcess;