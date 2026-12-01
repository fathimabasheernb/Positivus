import React, { useState } from "react";
import contactImage from "../assets/Mask group(2).png";

function ContactSection() {
  const [contactType, setContactType] = useState("say-hi");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
  };

  return (
    <section
      id="contact"
      className="w-full mt-20 md:mt-24 lg:mt-28 mb-16"
    >
      {/* SECTION HEADING */}

      <div className="
        flex flex-col
        md:flex-row
        md:items-center
        gap-4 md:gap-6
        mb-8 md:mb-10
      ">
        <h2 className="text-[28px] lg:text-[30px] font-semibold shrink-0">
          <span className="bg-[#B9FF66] px-2 py-1 rounded-[5px]">
            Contact Us
          </span>
        </h2>

        <p className="text-[14px] leading-[1.5] max-w-[350px]">
          Connect with Us: Let's Discuss Your
          Digital Marketing Needs
        </p>
      </div>

      {/* CONTACT CONTAINER */}

      <div className="
        relative
        w-full
        min-h-[440px]
        bg-[#F3F3F3]
        rounded-[30px]
        lg:rounded-[35px]
        px-6
        sm:px-8
        md:px-8
        lg:px-[60px]
        py-9
        md:py-10
        grid
        grid-cols-1
        md:grid-cols-[1fr_0.85fr]
        items-center
        gap-5
        md:gap-3
        lg:gap-8
        overflow-hidden
      ">

        {/* FORM */}

        <div className="relative z-10 w-full min-w-0 max-w-[550px]">

          <form onSubmit={handleSubmit}>

            {/* RADIO BUTTONS */}

            <div className="flex items-center gap-6 mb-6">

              <label className="flex items-center gap-2 text-[13px] cursor-pointer">
                <input
                  type="radio"
                  name="contactType"
                  value="say-hi"
                  checked={contactType === "say-hi"}
                  onChange={(e) => setContactType(e.target.value)}
                  className="w-[17px] h-[17px] accent-[#B9FF66]"
                />
                Say Hi
              </label>

              <label className="flex items-center gap-2 text-[13px] cursor-pointer">
                <input
                  type="radio"
                  name="contactType"
                  value="get-quote"
                  checked={contactType === "get-quote"}
                  onChange={(e) => setContactType(e.target.value)}
                  className="w-[17px] h-[17px] accent-[#B9FF66]"
                />
                Get a Quote
              </label>

            </div>

            {/* NAME */}

            <div className="mb-4">
              <label className="block text-[12px] mb-2">
                Name*
              </label>

              <input
                type="text"
                placeholder="Name"
                required
                className="
                  w-full
                  h-[45px]
                  px-4
                  bg-white
                  border border-[#191A23]
                  rounded-[10px]
                  text-[13px]
                  outline-none
                  focus:border-[#B9FF66]
                  focus:ring-2
                  focus:ring-[#B9FF66]/40
                "
              />
            </div>

            {/* EMAIL */}

            <div className="mb-4">
              <label className="block text-[12px] mb-2">
                Email*
              </label>

              <input
                type="email"
                placeholder="Email"
                required
                className="
                  w-full
                  h-[45px]
                  px-4
                  bg-white
                  border border-[#191A23]
                  rounded-[10px]
                  text-[13px]
                  outline-none
                  focus:border-[#B9FF66]
                  focus:ring-2
                  focus:ring-[#B9FF66]/40
                "
              />
            </div>

            {/* MESSAGE */}

            <div className="mb-4">
              <label className="block text-[12px] mb-2">
                Message*
              </label>

              <textarea
                placeholder="Message"
                required
                rows="4"
                className="
                  w-full
                  h-[100px]
                  px-4 py-3
                  bg-white
                  border border-[#191A23]
                  rounded-[10px]
                  text-[13px]
                  outline-none
                  resize-none
                  focus:border-[#B9FF66]
                  focus:ring-2
                  focus:ring-[#B9FF66]/40
                "
              />
            </div>

            {/* BUTTON */}

            <button
              type="submit"
              className="
                w-full
                h-[47px]
                bg-[#191A23]
                text-white
                text-[13px]
                rounded-[10px]
                hover:bg-[#B9FF66]
                hover:text-[#191A23]
                transition-all duration-300
              "
            >
              Send Message
            </button>

          </form>
        </div>

        {/* CONTACT ILLUSTRATION */}

        <div className="
          relative
          w-full
          min-w-0
          h-[220px]
          md:h-[340px]
          lg:h-[390px]
          flex
          items-center
          justify-center
          md:justify-end
          pointer-events-none
        ">
          <img
            src={contactImage}
            alt="Contact illustration"
            className="
              w-full
              h-full
              object-contain
              object-center
            "
          />
        </div>

      </div>
    </section>
  );
}

export default ContactSection;