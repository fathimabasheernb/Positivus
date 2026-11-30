
import React from 'react';
import { TEAM_MEMBERS } from '../data/data';
import SectionHeader from './SectionHeader';

export default function TeamSection({ onSeeAll }) {
  return (
    <section id="about" className="w-full py-12 md:py-16 lg:py-20">

      {/* SECTION HEADER */}
      <SectionHeader
        title="Team"
        subtitle="Meet the skilled and experienced team behind our successful digital marketing strategies"
      />

      {/* TEAM MEMBERS */}
      <div className="
        grid grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-6 md:gap-7
      ">

        {TEAM_MEMBERS.map((member) => (

          <div
            key={member.name}
            className="
              w-full min-w-0
              border border-[#191A23]
              bg-white
              rounded-[25px] md:rounded-[30px]
              p-5 sm:p-6 md:p-7
              shadow-[0_4px_0_#191A23]
              flex flex-col
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-[0_7px_0_#191A23]
            "
          >

            {/* PROFILE DETAILS */}
            <div className="flex-1">

              <div className="
                flex items-center
                justify-between
                gap-3
                pb-5
                border-b border-[#191A23]
              ">

                {/* AVATAR AND NAME */}
                <div className="flex items-center gap-3 min-w-0">

                  <div className="
                    w-[72px] h-[72px]
                    sm:w-[80px] sm:h-[80px]
                    rounded-full
                    overflow-hidden
                    bg-[#F3F3F3]
                    shrink-0
                    flex items-center justify-center
                  ">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      loading="lazy"
                      className="
                        w-full h-full
                        object-contain
                      "
                    />
                  </div>

                  <div className="min-w-0">

                    <h3 className="
                      text-[16px] sm:text-[17px] md:text-[19px]
                      font-semibold
                      leading-tight
                      break-words
                    ">
                      {member.name}
                    </h3>

                    <p className="
                      text-[12px] sm:text-[13px] md:text-[14px]
                      text-black/75
                      mt-1
                    ">
                      {member.role}
                    </p>

                  </div>

                </div>

                {/* LINKEDIN */}
                <a
                  href="#about"
                  aria-label={`${member.name} LinkedIn`}
                  className="
                    w-8 h-8
                    rounded-full
                    bg-[#191A23]
                    text-[#B9FF66]
                    flex items-center justify-center
                    text-sm font-bold
                    shrink-0
                    hover:bg-[#B9FF66]
                    hover:text-black
                    transition-colors duration-300
                  "
                >
                  in
                </a>

              </div>

              {/* BIO */}
              <p className="
                pt-5
                text-[14px] md:text-[15px]
                leading-[1.7]
                text-[#191A23]
              ">
                {member.bio}
              </p>

            </div>

          </div>

        ))}

      </div>

      {/* SEE ALL BUTTON */}
      <div className="mt-9 flex justify-center md:justify-end">

        <button
          type="button"
          onClick={() => onSeeAll?.('Showing all team members')}
          className="
            w-full sm:w-auto
            bg-[#191A23]
            text-white
            text-[16px] md:text-[18px]
            px-10 md:px-12
            py-4 md:py-5
            rounded-[14px]
            border border-[#191A23]
            hover:bg-[#B9FF66]
            hover:text-black
            transition-all duration-300
          "
        >
          See all team
        </button>

      </div>

    </section>
  );
}
