import React, { useState } from 'react';

export default function Footer({ onSubscribed }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();

    if (!newsletterEmail) return;

    onSubscribed?.('Subscribed to Positivus news!');
    setNewsletterEmail('');
  };

  return (
    <footer
      id="footer"
      className="max-w-[1240px] mx-auto px-5 md:px-10 pt-8"
    >
      <div className="
        bg-[#191A23]
        text-white
        rounded-t-[25px] md:rounded-t-[35px]
        px-6 sm:px-9 md:px-12
        py-10 md:py-12
      ">

        {/* TOP FOOTER */}
        <div className="
          flex flex-col
          lg:flex-row
          items-center
          justify-between
          gap-7
          pb-9 md:pb-11
        ">

          {/* LOGO */}
          <a href="#" className="shrink-0">
            <img
              src="/assets/Logo.png"
              alt="Positivus"
              className="h-8 md:h-9 w-auto object-contain brightness-0 invert"
            />
          </a>

          {/* NAVIGATION */}
          <nav className="
            flex flex-wrap
            justify-center
            gap-x-5 gap-y-3
            md:gap-x-7
            text-[14px] md:text-[15px]
            underline underline-offset-4
          ">
            <a href="#about" className="hover:text-[#B9FF66] transition-colors">
              About us
            </a>

            <a href="#services" className="hover:text-[#B9FF66] transition-colors">
              Services
            </a>

            <a href="#use-cases" className="hover:text-[#B9FF66] transition-colors">
              Use Cases
            </a>

            <a href="#process" className="hover:text-[#B9FF66] transition-colors">
              Pricing
            </a>

            <a href="#testimonials" className="hover:text-[#B9FF66] transition-colors">
              Blog
            </a>
          </nav>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-3">

            {['in', 'f', 't'].map((icon) => (
              <a
                key={icon}
                href="#footer"
                aria-label={`Social media ${icon}`}
                className="
                  w-8 h-8
                  rounded-full
                  bg-white
                  text-[#191A23]
                  hover:bg-[#B9FF66]
                  flex items-center justify-center
                  font-bold text-sm
                  transition-colors duration-300
                "
              >
                {icon}
              </a>
            ))}

          </div>
        </div>

        {/* CONTACT AND NEWSLETTER */}
        <div className="
          flex flex-col
          lg:flex-row
          justify-between
          items-center lg:items-start
          gap-9
          pb-9 md:pb-11
          border-b border-white/25
        ">

          {/* CONTACT DETAILS */}
          <div className="
            space-y-4
            text-center lg:text-left
          ">

            <span className="
              inline-block
              bg-[#B9FF66]
              text-black
              font-medium
              text-[18px]
              px-2 py-1
              rounded-[7px]
            ">
              Contact us:
            </span>

            <p className="text-[14px] md:text-[15px]">
              Email: info@positivus.com
            </p>

            <p className="text-[14px] md:text-[15px]">
              Phone: 555-567-8901
            </p>

            <p className="text-[14px] md:text-[15px] leading-relaxed">
              Address: 1234 Main St
              <br />
              Moonstone City, Stardust State 12345
            </p>

          </div>

          {/* NEWSLETTER */}
          <form
            onSubmit={handleNewsletterSubmit}
            className="
              bg-[#292A32]
              rounded-[14px]
              p-5 sm:p-7
              flex flex-col
              sm:flex-row
              items-center
              gap-4
              w-full
              lg:w-[58%]
            "
          >

            <input
              type="email"
              required
              placeholder="Email"
              aria-label="Newsletter email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="
                w-full
                bg-transparent
                border border-white
                rounded-[12px]
                px-5 py-4
                text-[15px]
                text-white
                placeholder:text-white/70
                focus:outline-none
                focus:border-[#B9FF66]
                transition-colors
              "
            />

            <button
              type="submit"
              className="
                w-full sm:w-auto
                bg-[#B9FF66]
                text-black
                font-medium
                text-[15px]
                px-7 py-4
                rounded-[12px]
                hover:bg-white
                transition-colors duration-300
                whitespace-nowrap
              "
            >
              Subscribe to news
            </button>

          </form>

        </div>

        {/* COPYRIGHT */}
        <div className="
          pt-7
          flex flex-col
          sm:flex-row
          items-center
          justify-center sm:justify-start
          gap-4 sm:gap-8
          text-[13px] md:text-[14px]
          text-white/90
        ">

          <p>
            © 2023 Positivus. All Rights Reserved.
          </p>

          <a
            href="#privacy"
            className="
              underline underline-offset-4
              hover:text-[#B9FF66]
              transition-colors
            "
          >
            Privacy Policy
          </a>

        </div>

      </div>
    </footer>
  );
}