import React from "react";
import ctaIllustration from "../assets/Illustration(5).png";

function CTASection() {
  return (
    <section className="w-full mt-16 md:mt-20 lg:mt-24">
      <div className="
        relative
        w-full
        min-h-[300px]
        md:min-h-[320px]
        lg:min-h-[347px]
        bg-[#F3F3F3]
        rounded-[30px]
        lg:rounded-[45px]
        px-6
        sm:px-8
        md:px-9
        lg:px-[60px]
        py-8
        md:py-9
        grid
        grid-cols-1
        md:grid-cols-[1fr_0.9fr]
        items-center
        gap-6
        md:gap-5
        lg:gap-10
        overflow-hidden
      ">

        {/* LEFT CONTENT */}

        <div className="
          relative
          z-10
          w-full
          max-w-[450px]
        ">
          <h2 className="
            text-[24px]
            md:text-[26px]
            lg:text-[30px]
            font-semibold
            leading-[1.3]
            text-[#191A23]
            mb-4
          ">
            Let's make things happen
          </h2>

          <p className="
            text-[14px]
            md:text-[14px]
            lg:text-[15px]
            leading-[1.6]
            text-[#191A23]
            max-w-[430px]
          ">
            Contact us today to learn more about how our digital
            marketing services can help your business grow and
            succeed online.
          </p>

          <a
            href="#contact"
            className="
              inline-flex
              items-center
              justify-center
              mt-6
              bg-[#191A23]
              text-white
              px-6
              py-4
              rounded-xl
              text-[14px]
              hover:bg-[#B9FF66]
              hover:text-black
              transition-all
              duration-300
            "
          >
            Get your free proposal
          </a>
        </div>

        {/* RIGHT ILLUSTRATION */}

        <div className="
          w-full
          min-w-0
          h-[200px]
          md:h-[250px]
          lg:h-[300px]
          flex
          items-center
          justify-center
          md:justify-end
        ">
          <img
            src={ctaIllustration}
            alt="Let's make things happen illustration"
            className="
              w-full
              h-full
              max-w-[380px]
              object-contain
              object-center
              transition-transform
              duration-300
              hover:scale-105
            "
          />
        </div>

      </div>
    </section>
  );
}

export default CTASection;