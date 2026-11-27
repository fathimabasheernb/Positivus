import React from 'react';
import { CLIENT_LOGOS } from '../data/data';

export default function Hero() {
  return (
    <>
      {/* HERO SECTION */}
      <section
        id="home"
        className="max-w-[1240px] mx-auto px-5 md:px-10 py-10 md:py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
      >

        {/* LEFT CONTENT */}
        <div className="lg:col-span-6 space-y-6 md:space-y-8">

          <h1 className="text-[40px] sm:text-[48px] md:text-[56px] lg:text-[60px] font-medium leading-[1.12] tracking-tight max-w-[570px]">
            Navigating the digital landscape for success
          </h1>

          <p className="text-[16px] md:text-[18px] leading-[1.7] text-[#191A23] max-w-[480px]">
            Our digital marketing agency helps businesses grow and succeed
            online through a range of services including SEO, PPC, social
            media marketing, and content creation.
          </p>

          <div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-[#191A23] text-white text-[16px] md:text-[18px] px-7 md:px-8 py-4 md:py-5 rounded-[14px] border border-[#191A23] hover:bg-[#B9FF66] hover:text-black transition-all duration-300"
            >
              Book a consultation
            </a>
          </div>

        </div>

        {/* RIGHT ILLUSTRATION */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">

          <img
            src="/assets/Illustration.png"
            alt="Digital marketing megaphone illustration"
            className="w-full max-w-[550px] h-auto object-contain"
          />

        </div>

      </section>

      {/* CLIENT LOGOS SECTION */}
      <section className="max-w-[1240px] mx-auto px-5 md:px-10 py-8 md:py-12">

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-10 items-center justify-items-center">

          {CLIENT_LOGOS.map((logo) => (
            <div
              key={logo.name}
              className="flex items-center justify-center w-full"
            >
              <img
                src={logo.src}
                alt={logo.name}
                className="h-7 sm:h-8 md:h-10 w-auto max-w-[125px] object-contain grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              />
            </div>
          ))}

        </div>

      </section>
    </>
  );
}