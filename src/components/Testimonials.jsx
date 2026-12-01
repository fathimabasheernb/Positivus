import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    review:
      "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
    name: "John Smith",
    position: "Marketing Director at XYZ Corp",
  },
  {
    id: 2,
    review:
      "Positivus has completely transformed our digital marketing strategy. Their creative approach and dedication have helped us reach new audiences and achieve excellent results.",
    name: "Sarah Johnson",
    position: "Marketing Manager at ABC Ltd",
  },
  {
    id: 3,
    review:
      "The team at Positivus understands our business goals and consistently delivers outstanding results. Their expertise and communication make them a valuable partner.",
    name: "Michael Brown",
    position: "CEO at Tech Solutions",
  },
  {
    id: 4,
    review:
      "Working with Positivus has been an excellent experience. Their SEO and social media strategies have helped our business grow significantly.",
    name: "Emily Davis",
    position: "Founder at Creative Studio",
  },
  {
    id: 5,
    review:
      "We appreciate the professionalism and creativity of the Positivus team. They always go above and beyond to deliver quality marketing solutions.",
    name: "David Wilson",
    position: "Director at Digital Works",
  },
];

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const active = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="w-full mt-20 md:mt-24 lg:mt-28"
    >
      {/* HEADING */}

      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-8 md:mb-10">
        <h2 className="text-[28px] lg:text-[30px] font-semibold shrink-0">
          <span className="bg-[#B9FF66] px-2 py-1 rounded-[5px]">
            Testimonials
          </span>
        </h2>

        <p className="text-[14px] leading-[1.5] max-w-[390px]">
          Hear From Our Satisfied Clients: Read Our Testimonials
          to Learn More about Our Digital Marketing Services
        </p>
      </div>

      {/* TESTIMONIAL CONTAINER */}

      <div className="
        w-full
        min-h-[340px]
        md:min-h-[360px]
        bg-[#191A23]
        rounded-[30px]
        lg:rounded-[40px]
        px-5
        sm:px-8
        md:px-10
        lg:px-14
        py-9
        md:py-12
        flex
        flex-col
        justify-between
        overflow-hidden
      ">

        {/* SLIDE */}

        <div className="w-full max-w-[680px] mx-auto">

          <div
            key={active.id}
            className="animate-[fadeIn_0.4s_ease-in-out]"
          >
            <div className="
              relative
              w-full
              min-h-[160px]
              md:min-h-[175px]
              border
              border-[#B9FF66]
              rounded-[25px]
              px-5
              sm:px-7
              md:px-9
              py-6
              flex
              items-center
            ">
              <p className="
                text-[13px]
                md:text-[14px]
                text-[#F3F3F3]
                leading-[1.7]
              ">
                "{active.review}"
              </p>

              {/* SPEECH BUBBLE TAIL */}

              <div className="
                absolute
                -bottom-[12px]
                left-10
                w-[22px]
                h-[22px]
                bg-[#191A23]
                border-r
                border-b
                border-[#B9FF66]
                rotate-45
              " />
            </div>

            {/* CLIENT DETAILS */}

            <div className="mt-7 ml-8">
              <h3 className="
                text-[#B9FF66]
                text-[15px]
                font-medium
              ">
                {active.name}
              </h3>

              <p className="
                text-white
                text-[12px]
                mt-1
              ">
                {active.position}
              </p>
            </div>
          </div>

        </div>

        {/* CONTROLS */}

        <div className="flex items-center justify-center gap-7 sm:gap-12 mt-8">

          <button
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className="text-white hover:text-[#B9FF66] transition"
          >
            <ArrowLeft size={23} />
          </button>

          <div className="flex items-center gap-3">
            {testimonials.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              >
                <Star
                  size={13}
                  className={
                    activeIndex === index
                      ? "fill-[#B9FF66] text-[#B9FF66]"
                      : "fill-white text-white"
                  }
                />
              </button>
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="text-white hover:text-[#B9FF66] transition"
          >
            <ArrowRight size={23} />
          </button>

        </div>
      </div>
    </section>
  );
}

export default Testimonials;