import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/Logo.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "About us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Use Cases", href: "#case-studies" },
    { label: "Pricing", href: "#team" },
    { label: "Blog", href: "#testimonials" },
  ];

  return (
    <nav className="relative z-50 w-full flex items-center justify-between py-4">
      <a href="#about" className="shrink-0">
        <img
          src={logo}
          alt="Positivus"
          className="w-[150px] sm:w-[180px] h-auto object-contain"
        />
      </a>

      {/* Desktop navigation */}
      <div className="hidden lg:flex items-center gap-7 xl:gap-9">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-[14px] text-[#191A23] hover:text-gray-500 transition"
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contact"
          className="border border-[#191A23] rounded-xl px-6 py-4 text-[14px] hover:bg-[#B9FF66] transition-all duration-300"
        >
          Request a quote
        </a>
      </div>

      {/* Mobile menu button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="lg:hidden p-2"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-xl p-6 flex flex-col gap-5 lg:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[15px] text-[#191A23] hover:text-gray-500"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="text-center border border-[#191A23] rounded-xl px-5 py-3 hover:bg-[#B9FF66] transition"
          >
            Request a quote
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;