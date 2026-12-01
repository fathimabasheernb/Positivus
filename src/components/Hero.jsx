import React from "react";
import heroIllustration from "../assets/Illustration.png";

function Hero() {
  return (
    <section
      id="about"
      className="
        w-full
        grid
        grid-cols-1
        md:grid-cols-2
        items-center
        gap-8
        lg:gap-12
        mt-12
        lg:mt-16
      "
    >
      {/* LEFT CONTENT */}
      <div className="w-full flex flex-col items-start">
        <h1
          className="
            text-[38px]
            sm:text-[46px]
            lg:text-[52px]
            xl:text-[60px]
            leading-[1.15]
            font-medium
            tracking-[-2px]
            text-[#191A23]
          "
        >
          Navigating the
          <br />
          digital landscape
          <br />
          for success
        </h1>

        <p
          className="
            text-[15px]
            lg:text-[16px]
            leading-[1.6]
            text-[#191A23]
            mt-6
            max-w-[430px]
          "
        >
          Our digital marketing agency helps businesses grow and succeed online
          through a range of services including SEO, PPC, social media
          marketing, and content creation.
        </p>

        <a
          href="#contact"
          className="
            mt-8
            bg-[#191A23]
            text-white
            px-7
            py-4
            rounded-xl
            text-[14px]
            hover:bg-[#B9FF66]
            hover:text-black
            transition-all
            duration-300
          "
        >
          Book a consultation
        </a>
      </div>

      {/* RIGHT ILLUSTRATION */}
      <div className="w-full min-w-0 flex justify-center md:justify-end items-center">
        <img
          src={heroIllustration}
          alt="Digital marketing illustration"
          className="
            w-full
            max-w-[600px]
            h-auto
            object-contain
          "
        />
      </div>
    </section>
  );
}

export default Hero;