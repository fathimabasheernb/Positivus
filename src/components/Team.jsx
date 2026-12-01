import React from "react";
import { ArrowUpRight } from "lucide-react";

import john from "../assets/Picture.png";
import jane from "../assets/Picture(1).png";
import michael from "../assets/Picture(2).png";
import emily from "../assets/Picture(3).png";
import brian from "../assets/Picture(4).png";
import sarah from "../assets/Mask group(1).png";

const teamMembers = [
  {
    id: 1,
    name: "John Smith",
    role: "CEO and Founder",
    experience:
      "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy.",
    image: john,
  },
  {
    id: 2,
    name: "Jane Doe",
    role: "Director of Operations",
    experience:
      "7+ years of experience in project management and team leadership. Strong organizational and communication skills.",
    image: jane,
  },
  {
    id: 3,
    name: "Michael Brown",
    role: "Senior SEO Specialist",
    experience:
      "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization.",
    image: michael,
  },
  {
    id: 4,
    name: "Emily Johnson",
    role: "PPC Manager",
    experience:
      "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis.",
    image: emily,
  },
  {
    id: 5,
    name: "Brian Williams",
    role: "Social Media Specialist",
    experience:
      "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement.",
    image: brian,
  },
  {
    id: 6,
    name: "Sarah Kim",
    role: "Content Creator",
    experience:
      "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries.",
    image: sarah,
  },
];

function TeamCard({ member }) {
  return (
    <div className="
      w-full
      min-w-0
      min-h-[225px]
      md:min-h-[240px]
      lg:min-h-[250px]
      p-5
      md:p-5
      lg:p-6
      rounded-[25px]
      lg:rounded-[30px]
      border
      border-[#191A23]
      border-b-[4px]
      bg-white
      flex
      flex-col
      justify-between
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-md
    ">

      {/* PROFILE HEADER */}

      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-3 min-w-0 flex-1">

          {/* PROFILE IMAGE */}

          <div className="
            relative
            w-[72px]
            h-[72px]
            md:w-[76px]
            md:h-[76px]
            shrink-0
            flex
            items-center
            justify-center
          ">
            <div className="
              absolute
              w-[60px]
              h-[55px]
              bg-[#B9FF66]
              rounded-[18px]
              rotate-[-15deg]
            " />

            <img
              src={member.image}
              alt={member.name}
              className="
                relative
                z-10
                w-full
                h-full
                object-contain
              "
            />
          </div>

          {/* NAME AND ROLE */}

          <div className="min-w-0">

            <h3 className="
              text-[14px]
              md:text-[15px]
              font-semibold
              text-[#191A23]
              leading-[1.3]
            ">
              {member.name}
            </h3>

            <p className="
              text-[12px]
              md:text-[13px]
              text-[#191A23]
              mt-1
              leading-[1.4]
            ">
              {member.role}
            </p>

          </div>

        </div>

        {/* LINKEDIN */}

        <a
          href="#contact"
          aria-label={`${member.name} LinkedIn profile`}
          className="
            w-[27px]
            h-[27px]
            rounded-full
            bg-[#191A23]
            flex
            items-center
            justify-center
            shrink-0
            hover:bg-[#B9FF66]
            transition-colors
            group
          "
        >
          <span className="
            text-[#B9FF66]
            text-[13px]
            font-bold
            group-hover:text-[#191A23]
          ">
            in
          </span>
        </a>

      </div>

      {/* DIVIDER */}

      <div className="
        w-full
        border-t
        border-[#191A23]
        my-4
      " />

      {/* EXPERIENCE */}

      <p className="
        text-[13px]
        md:text-[13px]
        leading-[1.6]
        text-[#191A23]
      ">
        {member.experience}
      </p>

    </div>
  );
}

function Team() {
  return (
    <section
      id="team"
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
            Team
          </span>
        </h2>

        <p className="
          text-[14px]
          leading-[1.5]
          text-[#191A23]
          max-w-[380px]
        ">
          Meet the skilled and experienced team behind our
          successful digital marketing strategies
        </p>

      </div>

      {/* TEAM GRID */}

      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-5
        md:gap-5
        lg:gap-6
        w-full
      ">
        {teamMembers.map((member) => (
          <TeamCard
            key={member.id}
            member={member}
          />
        ))}
      </div>

      {/* SEE ALL TEAM */}

      <div className="
        flex
        justify-center
        md:justify-end
        mt-8
      ">
        <button
          type="button"
          className="
            bg-[#191A23]
            text-white
            px-8
            md:px-10
            py-4
            rounded-xl
            text-[14px]
            flex
            items-center
            gap-3
            hover:bg-[#B9FF66]
            hover:text-[#191A23]
            transition-all
            duration-300
            group
          "
        >
          See all team

          <ArrowUpRight
            size={18}
            className="
              transition-transform
              group-hover:translate-x-1
              group-hover:-translate-y-1
            "
          />
        </button>
      </div>

    </section>
  );
}

export default Team;