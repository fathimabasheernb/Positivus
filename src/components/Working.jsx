import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/data';
import SectionHeader from './SectionHeader';

export default function Working() {
const [openStep, setOpenStep] = useState(0);

return ( <section id="process" className="py-12 md:py-16">

  {/* SECTION HEADER */}
  <SectionHeader
    title="Our Working Process"
    subtitle="Step-by-Step Guide to Achieving Your Business Goals"
  />

  {/* PROCESS ACCORDION */}
  <div className="space-y-5 md:space-y-6">

    {PROCESS_STEPS.map((step, idx) => {
      const isOpen = openStep === idx;

      return (
        <div
          key={step.num}
          className={`
            border border-[#191A23]
            rounded-[22px] md:rounded-[30px]
            px-6 py-6
            sm:px-9 sm:py-7
            md:px-12 md:py-8
            shadow-[0_4px_0_#191A23]
            transition-all duration-300
            ${
              isOpen
                ? 'bg-[#B9FF66]'
                : 'bg-[#F3F3F3] hover:bg-[#eeeeee]'
            }
          `}
        >

          {/* STEP HEADER */}
          <button
            type="button"
            onClick={() => setOpenStep(isOpen ? -1 : idx)}
            aria-expanded={isOpen}
            className="w-full flex items-center justify-between gap-4 text-left"
          >

            <div className="flex items-center gap-4 sm:gap-6">

              <span className="
                text-[32px] sm:text-[42px] md:text-[50px]
                font-medium leading-none
              ">
                {step.num}
              </span>

              <h3 className="
                text-[17px] sm:text-[21px] md:text-[25px]
                font-medium leading-snug
              ">
                {step.title}
              </h3>

            </div>

            {/* PLUS / MINUS BUTTON */}
            <span className="
              w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12
              shrink-0
              rounded-full
              bg-[#F3F3F3]
              border border-[#191A23]
              flex items-center justify-center
              text-xl sm:text-2xl
              font-medium
              transition-transform duration-300
            ">
              {isOpen ? '−' : '+'}
            </span>

          </button>

          {/* STEP DESCRIPTION */}
          {isOpen && (
            <div className="mt-5 md:mt-6 pt-5 md:pt-6 border-t border-[#191A23]">

              <p className="
                text-[14px] sm:text-[16px] md:text-[17px]
                leading-[1.7]
                text-[#191A23]
              ">
                {step.desc}
              </p>

            </div>
          )}

        </div>
      );
    })}

  </div>

</section>

);
}
