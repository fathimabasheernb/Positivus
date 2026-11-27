import React from 'react';
import { SERVICES } from '../data/data';
import SectionHeader from './SectionHeader';

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-16">

      {/* SECTION HEADER */}
      <SectionHeader
        title="Services"
        subtitle="At our digital marketing agency, we offer a range of services to help businesses grow and succeed online. These services include:"
      />

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7">

        {SERVICES.map((service, idx) => (

          <div
            key={idx}
            className={`
              ${service.bg}
              border border-[#191A23]
              rounded-[22px]
              p-6 md:p-7
              shadow-[0_4px_0_#191A23]
              flex flex-row
              justify-between
              items-center
              gap-4
              min-h-[205px]
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-[0_7px_0_#191A23]
            `}
          >

            {/* LEFT CONTENT */}
            <div className="flex flex-col justify-between self-stretch flex-1">

              {/* SERVICE TITLE */}
              <h3 className="text-[19px] md:text-[21px] font-medium leading-[1.25] flex flex-col items-start">

                <span
                  className={`${service.badgeBg} text-black px-1.5 py-0.5 rounded-[3px]`}
                >
                  {service.titleTop}
                </span>

                <span
                  className={`${service.badgeBg} text-black px-1.5 py-0.5 rounded-[3px]`}
                >
                  {service.titleBottom}
                </span>

              </h3>

              {/* LEARN MORE */}
              <a
                href="#contact"
                className={`inline-flex items-center gap-2.5 text-[14px] md:text-[15px] group ${service.textColor}`}
              >

                <span
                  className={`
                    w-8 h-8
                    rounded-full
                    ${service.arrowBg}
                    flex items-center justify-center
                    transition-all duration-300
                    group-hover:rotate-45
                  `}
                >

                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="none"
                  >
                    <path
                      d="M4 16L16 4M16 4H6M16 4V14"
                      stroke={service.arrowColor}
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                </span>

                <span>Learn more</span>

              </a>

            </div>

            {/* RIGHT IMAGE */}
            <div className="w-[115px] sm:w-[135px] md:w-[145px] flex-shrink-0 flex items-center justify-center">

              <img
                src={service.image}
                alt={`${service.titleTop} ${service.titleBottom}`}
                loading="lazy"
                className="w-full h-[115px] md:h-[135px] object-contain transition-transform duration-300 hover:scale-105"
              />

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}