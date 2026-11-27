import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/data';
import SectionHeader from './SectionHeader';

export default function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);

  if (!TESTIMONIALS?.length) return null;

  const prevSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? TESTIMONIALS.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setActiveSlide((prev) =>
      prev === TESTIMONIALS.length - 1 ? 0 : prev + 1
    );
  };

  const testimonial = TESTIMONIALS[activeSlide];

  return (
    <section id="testimonials" className="py-12 md:py-16">

      <SectionHeader
        title="Testimonials"
        subtitle="Hear from Our Satisfied Clients: Read Our Testimonials to Learn More about Our Digital Marketing Services"
      />

      {/* TESTIMONIAL SLIDER */}
      <div className="
        bg-[#191A23]
        text-white
        rounded-[25px] md:rounded-[35px]
        px-5 sm:px-8 md:px-12
        py-10 md:py-14
        overflow-hidden
      ">

        {/* QUOTE CARD */}
        <div className="max-w-[750px] mx-auto">

          <div className="
            relative
            border border-[#B9FF66]
            rounded-[25px] md:rounded-[30px]
            p-6 sm:p-9 md:p-11
          ">

            <p className="
              text-[15px] sm:text-[17px] md:text-[18px]
              leading-[1.8]
              text-white
            ">
              “{testimonial.quote}”
            </p>

            {/* SPEECH BUBBLE POINTER */}
            <div className="
              absolute
              -bottom-[13px]
              left-10 sm:left-14
              w-6 h-6
              bg-[#191A23]
              border-r border-b
              border-[#B9FF66]
              rotate-45
            " />

          </div>

          {/* AUTHOR DETAILS */}
          <div className="mt-8 pl-10 sm:pl-14">

            <h3 className="
              text-[#B9FF66]
              text-[17px] sm:text-[19px]
              font-medium
            ">
              {testimonial.author}
            </h3>

            <p className="
              text-white/80
              text-[14px] sm:text-[16px]
              mt-1
            ">
              {testimonial.role}
            </p>

          </div>

        </div>

        {/* SLIDER CONTROLS */}
        <div className="
          max-w-[600px]
          mx-auto
          mt-12 md:mt-14
          flex items-center justify-between
          gap-3
        ">

          {/* PREVIOUS */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className="
              text-white
              hover:text-[#B9FF66]
              transition-colors
              p-2
            "
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M19 12H5M5 12L12 19M5 12L12 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {/* SLIDE INDICATORS */}
          <div className="flex items-center justify-center gap-3 sm:gap-4">

            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                aria-current={activeSlide === idx ? 'true' : undefined}
                className="
                  p-1
                  transition-transform
                  hover:scale-125
                "
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M12 0L15.2 8.8L24 12L15.2 15.2L12 24L8.8 15.2L0 12L8.8 8.8L12 0Z"
                    fill={
                      activeSlide === idx
                        ? '#B9FF66'
                        : '#FFFFFF'
                    }
                  />
                </svg>
              </button>
            ))}

          </div>

          {/* NEXT */}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="
              text-white
              hover:text-[#B9FF66]
              transition-colors
              p-2
            "
          >
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

        </div>

      </div>
    </section>
  );
}