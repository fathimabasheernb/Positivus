import React from 'react';
import { CASE_STUDIES } from '../data/data';
import SectionHeader from './SectionHeader';

export default function CaseStudy() {
return ( <section id="use-cases" className="py-12 md:py-16">

  {/* SECTION HEADER */}
  <SectionHeader
    title="Case Studies"
    subtitle="Explore Real-Life Examples of Our Proven Digital Marketing Success through Our Case Studies"
  />

  {/* CASE STUDIES CARD */}
  <div className="
    bg-[#191A23]
    text-white
    rounded-[30px] md:rounded-[40px]
    px-7 py-9
    sm:px-10 sm:py-12
    md:px-14 md:py-14
  ">

    <div className="
      grid grid-cols-1
      lg:grid-cols-3
      divide-y divide-white/30
      lg:divide-y-0 lg:divide-x
    ">

      {CASE_STUDIES.map((study, idx) => (

        <div
          key={idx}
          className={`
            flex flex-col justify-between
            gap-6
            min-h-[190px]
            ${
              idx === 0
                ? 'pb-8 lg:pb-0 lg:pr-10'
                : idx === 1
                ? 'py-8 lg:py-0 lg:px-10'
                : 'pt-8 lg:pt-0 lg:pl-10'
            }
          `}
        >

          {/* DESCRIPTION */}
          <p className="
            text-[15px] md:text-[17px]
            leading-[1.7]
            text-white/90
          ">
            {study}
          </p>

          {/* LEARN MORE */}
          <a
            href="#contact"
            className="
              inline-flex items-center gap-3
              text-[#B9FF66]
              text-[16px] md:text-[18px]
              w-fit
              group
            "
          >

            <span className="group-hover:underline underline-offset-4">
              Learn more
            </span>

            <svg
              width="19"
              height="19"
              viewBox="0 0 20 20"
              fill="none"
              className="
                transition-transform duration-300
                group-hover:translate-x-1
                group-hover:-translate-y-1
              "
            >
              <path
                d="M4 16L16 4M16 4H6M16 4V14"
                stroke="#B9FF66"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

          </a>

        </div>

      ))}

    </div>

  </div>

</section>

);
}
