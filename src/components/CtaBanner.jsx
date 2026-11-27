import React from 'react';

export default function CtaBanner() {
return ( <section id="about" className="py-12 md:py-16">

  <div className="
    bg-[#F3F3F3]
    rounded-[30px] md:rounded-[40px]
    px-7 py-10
    md:px-14 md:py-14
    relative
    flex flex-col lg:flex-row
    items-center justify-between
    gap-8
    overflow-hidden
  ">

    {/* LEFT CONTENT */}
    <div className="max-w-[500px] space-y-6 relative z-10">

      <h3 className="text-[26px] md:text-[30px] font-semibold leading-tight">
        Let’s make things happen
      </h3>

      <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#191A23]">
        Contact us today to learn more about how our digital marketing
        services can help your business grow and succeed online.
      </p>

      <a
        href="#contact"
        className="
          inline-flex items-center justify-center
          bg-[#191A23] text-white
          text-[16px] md:text-[18px]
          px-7 md:px-8 py-4 md:py-5
          rounded-[14px]
          border border-[#191A23]
          hover:bg-[#B9FF66]
          hover:text-black
          transition-all duration-300
        "
      >
        Get your free proposal
      </a>

    </div>

    {/* RIGHT ILLUSTRATION */}
    <div className="w-full lg:w-[400px] flex justify-center lg:justify-end">

      <img
        src="/assets/cta-illustration.png"
        alt="Let's make things happen"
        loading="lazy"
        className="
          w-60 sm:w-72 md:w-80 lg:w-full
          max-w-[380px]
          h-auto
          object-contain
          transition-transform duration-500
          hover:scale-105
        "
      />

    </div>

  </div>

</section>

);
}
