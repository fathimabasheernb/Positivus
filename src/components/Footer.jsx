import React from "react";

function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    alert("Thank you for subscribing!");
  };

  return (
    <footer className="w-full mt-16 mb-0">

      <div className="
        w-full
        bg-[#191A23]
        text-white
        rounded-t-[30px]
        md:rounded-[35px]
        lg:rounded-[40px]
        px-6
        sm:px-8
        md:px-8
        lg:px-10
        py-8
        md:py-9
        lg:py-10
      ">

        {/* TOP SECTION */}

        <div className="
          flex
          flex-col
          md:flex-row
          md:items-center
          justify-between
          gap-6
          mb-9
        ">

          {/* LOGO */}

          <a href="#about" className="flex items-center gap-2 shrink-0">

            <svg
              width="25"
              height="25"
              viewBox="0 0 23 23"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 1L11.5 5L21 1L18 11.5L21 22L11.5 18L2 22L5 11.5L2 1Z"
                fill="white"
              />
            </svg>

            <span className="text-[23px] font-semibold tracking-tight">
              Positivus
            </span>

          </a>

          {/* NAVIGATION */}

          <nav className="
            flex
            flex-wrap
            items-center
            gap-x-5
            gap-y-3
            lg:gap-6
            text-[12px]
          ">
            <a href="#about" className="underline underline-offset-2 hover:text-[#B9FF66]">
              About us
            </a>

            <a href="#services" className="underline underline-offset-2 hover:text-[#B9FF66]">
              Services
            </a>

            <a href="#case-studies" className="underline underline-offset-2 hover:text-[#B9FF66]">
              Use Cases
            </a>

            <a href="#team" className="underline underline-offset-2 hover:text-[#B9FF66]">
              Team
            </a>

            <a href="#testimonials" className="underline underline-offset-2 hover:text-[#B9FF66]">
              Testimonials
            </a>
          </nav>

          {/* SOCIAL LINKS */}

          <div className="flex items-center gap-3">

            {["in", "f", "𝕏"].map((social) => (
              <a
                key={social}
                href="#contact"
                aria-label={`Social link ${social}`}
                className="
                  w-[28px]
                  h-[28px]
                  rounded-full
                  bg-white
                  text-[#191A23]
                  flex
                  items-center
                  justify-center
                  font-bold
                  text-[13px]
                  hover:bg-[#B9FF66]
                  transition
                "
              >
                {social}
              </a>
            ))}

          </div>

        </div>

        {/* MAIN FOOTER CONTENT */}

        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          gap-8
          md:gap-6
          lg:gap-10
          items-center
        ">

          {/* CONTACT DETAILS */}

          <div className="flex flex-col items-start gap-4">

            <h3 className="text-[14px] font-medium">
              <span className="
                bg-[#B9FF66]
                text-[#191A23]
                px-2
                py-1
                rounded-[5px]
              ">
                Contact us:
              </span>
            </h3>

            <div className="text-[12px] leading-[1.8] space-y-2">
              <p>Email: info@positivus.com</p>
              <p>Phone: 555-567-8901</p>

              <p>
                Address: 1234 Main St
                <br />
                Moonstone City, Stardust State 12345
              </p>
            </div>

          </div>

          {/* NEWSLETTER */}

          <div className="
            w-full
            min-w-0
            bg-[#292A32]
            rounded-[15px]
            p-5
            md:p-5
            lg:p-7
          ">

            <form
              onSubmit={handleSubscribe}
              className="
                flex
                flex-col
                lg:flex-row
                items-stretch
                gap-3
              "
            >

              <input
                type="email"
                placeholder="Email"
                required
                className="
                  w-full
                  min-w-0
                  h-[48px]
                  px-4
                  bg-transparent
                  border border-white
                  rounded-[10px]
                  text-white
                  text-[13px]
                  outline-none
                  placeholder:text-white
                  focus:border-[#B9FF66]
                "
              />

              <button
                type="submit"
                className="
                  w-full
                  lg:w-auto
                  lg:min-w-[150px]
                  h-[48px]
                  px-4
                  bg-[#B9FF66]
                  text-[#191A23]
                  rounded-[10px]
                  text-[13px]
                  font-medium
                  whitespace-nowrap
                  hover:bg-white
                  transition-all duration-300
                "
              >
                Subscribe to news
              </button>

            </form>

          </div>

        </div>

        {/* DIVIDER */}

        <div className="w-full border-t border-white/40 mt-8 mb-6" />

        {/* COPYRIGHT */}

        <div className="
          flex
          flex-col
          sm:flex-row
          items-start
          sm:items-center
          gap-4
          sm:gap-8
          text-[11px]
        ">
          <p>© 2023 Positivus. All Rights Reserved.</p>

          <a
            href="#privacy"
            className="underline underline-offset-2 hover:text-[#B9FF66]"
          >
            Privacy Policy
          </a>
        </div>

      </div>

    </footer>
  );
}

export default Footer;