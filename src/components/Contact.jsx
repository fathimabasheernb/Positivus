import React, { useState } from 'react';
import SectionHeader from './SectionHeader';

export default function Contact({ onSubmitted }) {
  const [contactType, setContactType] = useState('say-hi');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmitted?.(
      'Message sent! Our team will get back to you shortly.'
    );

    setFormData({
      name: '',
      email: '',
      message: '',
    });
  };

  const inputClass = `
    w-full
    bg-white
    border border-[#191A23]
    rounded-[12px]
    px-5 py-4
    text-[15px] md:text-[16px]
    placeholder:text-black/50
    focus:outline-none
    focus:ring-2
    focus:ring-[#B9FF66]
    transition-all duration-200
  `;

  return (
    <section id="contact" className="py-12 md:py-16">

      <SectionHeader
        title="Contact Us"
        subtitle="Connect with Us: Let's Discuss Your Digital Marketing Needs"
      />

      {/* CONTACT CARD */}
      <div className="
        bg-[#F3F3F3]
        rounded-[25px] md:rounded-[35px]
        p-6 sm:p-9 md:p-12 lg:p-14
        relative
        overflow-hidden
        flex
        justify-between
        items-center
      ">

        {/* CONTACT FORM */}
        <form
          onSubmit={handleSubmit}
          className="
            w-full
            lg:w-[55%]
            max-w-[560px]
            space-y-5
            relative z-10
          "
        >

          {/* CONTACT TYPE */}
          <div className="
            flex items-center
            gap-6 sm:gap-9
            pb-3
          ">

            <label className="
              flex items-center
              gap-2.5
              cursor-pointer
              text-[15px] md:text-[16px]
            ">
              <input
                type="radio"
                name="contactType"
                value="say-hi"
                checked={contactType === 'say-hi'}
                onChange={() => setContactType('say-hi')}
                className="sr-only"
              />

              <span className="
                w-6 h-6
                rounded-full
                border border-[#191A23]
                bg-white
                flex items-center justify-center
              ">
                {contactType === 'say-hi' && (
                  <span className="
                    w-3.5 h-3.5
                    rounded-full
                    bg-[#B9FF66]
                  " />
                )}
              </span>

              <span>Say Hi</span>
            </label>

            <label className="
              flex items-center
              gap-2.5
              cursor-pointer
              text-[15px] md:text-[16px]
            ">
              <input
                type="radio"
                name="contactType"
                value="get-quote"
                checked={contactType === 'get-quote'}
                onChange={() => setContactType('get-quote')}
                className="sr-only"
              />

              <span className="
                w-6 h-6
                rounded-full
                border border-[#191A23]
                bg-white
                flex items-center justify-center
              ">
                {contactType === 'get-quote' && (
                  <span className="
                    w-3.5 h-3.5
                    rounded-full
                    bg-[#B9FF66]
                  " />
                )}
              </span>

              <span>Get a Quote</span>
            </label>

          </div>

          {/* NAME */}
          <div>
            <label
              htmlFor="contact-name"
              className="block text-[14px] mb-2"
            >
              Name
            </label>

            <input
              id="contact-name"
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>

          {/* EMAIL */}
          <div>
            <label
              htmlFor="contact-email"
              className="block text-[14px] mb-2"
            >
              Email*
            </label>

            <input
              id="contact-email"
              type="email"
              required
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              className={inputClass}
            />
          </div>

          {/* MESSAGE */}
          <div>
            <label
              htmlFor="contact-message"
              className="block text-[14px] mb-2"
            >
              Message*
            </label>

            <textarea
              id="contact-message"
              rows="5"
              required
              placeholder="Message"
              value={formData.message}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  message: e.target.value,
                })
              }
              className={`${inputClass} resize-none`}
            />
          </div>

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="
              w-full
              bg-[#191A23]
              text-white
              text-[16px]
              py-4
              rounded-[12px]
              border border-[#191A23]
              hover:bg-[#B9FF66]
              hover:text-black
              transition-all duration-300
            "
          >
            Send Message
          </button>

        </form>

        {/* RIGHT ILLUSTRATION */}
        <div className="
          hidden lg:block
          absolute
          right-0
          top-1/2
          -translate-y-1/2
          w-[38%]
          h-[85%]
          pointer-events-none
          select-none
        ">

          <img
            src="/assets/Mask group(2).png"
            alt=""
            aria-hidden="true"
            className="
              w-full h-full
              object-contain
              object-right
            "
          />

          {/* BLACK STAR */}
          <svg
            viewBox="0 0 100 100"
            className="
              w-32 h-32 xl:w-40 xl:h-40
              absolute
              top-[24%]
              left-[20%]
              text-[#191A23]
            "
            fill="currentColor"
          >
            <path d="
              M50 0 C54 34 66 46 100 50
              C66 54 54 66 50 100
              C46 66 34 54 0 50
              C34 46 46 34 50 0 Z
            " />
          </svg>

          {/* GREEN STAR */}
          <svg
            viewBox="0 0 100 100"
            className="
              w-16 h-16 xl:w-20 xl:h-20
              absolute
              bottom-[18%]
              left-[10%]
              text-[#B9FF66]
            "
            fill="currentColor"
          >
            <path d="
              M50 0 C54 34 66 46 100 50
              C66 54 54 66 50 100
              C46 66 34 54 0 50
              C34 46 46 34 50 0 Z
            " />
          </svg>

        </div>

      </div>
    </section>
  );
}