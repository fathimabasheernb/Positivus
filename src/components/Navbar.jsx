import React, { useState } from 'react';

const NAV_LINKS = [
  { label: 'About us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'Pricing', href: '#process' },
  { label: 'Blog', href: '#testimonials' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="max-w-[1240px] mx-auto px-5 md:px-10 pt-6 pb-4 relative z-50">

      <div className="flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center">
          <img
            src="/assets/Logo.png"
            alt="Positivus"
            className="h-8 md:h-10 w-auto object-contain"
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7 xl:gap-9 text-[16px] xl:text-[18px]">

          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-gray-500 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            className="border border-[#191A23] rounded-[14px] px-6 xl:px-7 py-3.5 hover:bg-[#191A23] hover:text-white transition-all duration-300"
          >
            Request a quote
          </a>

        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-[#F3F3F3] transition"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute left-5 right-5 top-full pt-3">

          <div className="bg-[#F3F3F3] border border-[#191A23] rounded-[20px] p-6 flex flex-col gap-5 text-[17px] shadow-[0_5px_0_#191A23]">

            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-gray-500 transition-colors"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="border border-[#191A23] bg-white text-center rounded-[14px] py-3 hover:bg-[#191A23] hover:text-white transition"
            >
              Request a quote
            </a>

          </div>
        </div>
      )}

    </header>
  );
}