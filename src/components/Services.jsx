import React from "react";
import { ArrowUpRight } from "lucide-react";

import searchImage from "../assets/tokyo-magnifier-web-search-with-elements 2.png";
import ppcImage from "../assets/Illustration(1).png";
import socialImage from "../assets/Illustration(2).png";
import emailImage from "../assets/tokyo-sending-messages-from-one-place-to-another 1.png";
import contentImage from "../assets/Illustration(3).png";
import analyticsImage from "../assets/Illustration(4).png";

const services = [
  {
    id: 1,
    title: ["Search engine", "optimization"],
    image: searchImage,
    theme: "light",
    highlight: "lime",
  },
  {
    id: 2,
    title: ["Pay-per-click", "advertising"],
    image: ppcImage,
    theme: "lime",
    highlight: "white",
  },
  {
    id: 3,
    title: ["Social Media", "Marketing"],
    image: socialImage,
    theme: "dark",
    highlight: "white",
  },
  {
    id: 4,
    title: ["Email", "Marketing"],
    image: emailImage,
    theme: "light",
    highlight: "lime",
  },
  {
    id: 5,
    title: ["Content", "Creation"],
    image: contentImage,
    theme: "lime",
    highlight: "white",
  },
  {
    id: 6,
    title: ["Analytics and", "Tracking"],
    image: analyticsImage,
    theme: "dark",
    highlight: "lime",
  },
];

function ServiceCard({ service }) {
  const dark = service.theme === "dark";

  const background =
    service.theme === "lime"
      ? "bg-[#B9FF66]"
      : service.theme === "dark"
        ? "bg-[#191A23]"
        : "bg-[#F3F3F3]";

  const textColor = dark ? "text-white" : "text-[#191A23]";

  const highlight =
    service.highlight === "lime" ? "bg-[#B9FF66]" : "bg-white";

  return (
    <div
      className={`
        group
        w-full
        min-w-0
        min-h-[260px]
        md:min-h-[275px]
        lg:min-h-[310px]
        p-5
        sm:p-6
        md:p-5
        lg:p-8
        xl:p-10
        flex
        items-center
        justify-between
        gap-2
        md:gap-3
        lg:gap-5
        rounded-[25px]
        lg:rounded-[35px]
        border
        border-black
        border-b-[5px]
        ${background}
        transition-all
        duration-300
        hover:-translate-y-1
      `}
    >
      {/* LEFT CONTENT */}
      <div className="h-full min-w-0 flex flex-col justify-between items-start flex-1">
        <h3
          className={`
            text-[17px]
            sm:text-[19px]
            md:text-[17px]
            lg:text-[21px]
            xl:text-[23px]
            font-medium
            leading-[1.3]
            ${textColor}
          `}
        >
          {service.title.map((line, index) => (
            <React.Fragment key={index}>
              <span
                className={`
                  inline-block
                  px-1
                  rounded-[3px]
                  ${highlight}
                `}
              >
                {line}
              </span>
              {index !== service.title.length - 1 && <br />}
            </React.Fragment>
          ))}
        </h3>

        {/* LEARN MORE */}
        <a
          href="#contact"
          className={`
            flex
            items-center
            gap-2
            text-[12px]
            sm:text-[13px]
            ${textColor}
            group-hover:gap-3
            transition-all
            duration-300
            whitespace-nowrap
          `}
        >
          <span
            className={`
              w-[32px]
              h-[32px]
              rounded-full
              flex
              items-center
              justify-center
              shrink-0
              ${dark ? "bg-white" : "bg-[#191A23]"}
            `}
          >
            <ArrowUpRight
              size={20}
              className={dark ? "text-black" : "text-[#B9FF66]"}
            />
          </span>

          Learn more
        </a>
      </div>

      {/* RIGHT IMAGE */}
      <div className="flex-1 min-w-0 h-full flex items-center justify-center">
        <img
          src={service.image}
          alt={service.title.join(" ")}
          loading="lazy"
          className="
            w-full
            h-[145px]
            md:h-[150px]
            lg:h-[180px]
            xl:h-[200px]
            object-contain
            transition-transform
            duration-300
            group-hover:scale-105
          "
        />
      </div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="w-full mt-20 md:mt-24 lg:mt-28">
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
          lg:mb-12
        "
      >
        <h2 className="text-[28px] lg:text-[30px] font-semibold text-[#191A23] leading-tight shrink-0">
          <span className="bg-[#B9FF66] px-2 py-1 rounded-[5px]">
            Services
          </span>
        </h2>

        <p className="text-[14px] leading-[1.5] text-[#191A23] max-w-[470px]">
          At our digital marketing agency, we offer a range of services to
          help businesses grow and succeed online. These services include:
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}

export default Services;