"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const CALENDLY_URL = "https://calendly.com/fitbymichcoaching/30min";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="w-full bg-white border-b border-[#e8ddd0] sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-transform group-hover:scale-105"
          >
            <circle cx="18" cy="18" r="7" fill="#7c5c3a" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
              <line
                key={i}
                x1={18 + 9 * Math.cos((angle * Math.PI) / 180)}
                y1={18 + 9 * Math.sin((angle * Math.PI) / 180)}
                x2={18 + 16 * Math.cos((angle * Math.PI) / 180)}
                y2={18 + 16 * Math.sin((angle * Math.PI) / 180)}
                stroke="#7c5c3a"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            ))}
          </svg>
          <span className="text-[#7c5c3a] font-semibold text-lg tracking-wide">
            Fit By Mich
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-[#7c5c3a] ${
                pathname === link.href
                  ? "text-[#7c5c3a] border-b-2 border-[#7c5c3a] pb-0.5"
                  : "text-gray-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#7c5c3a] text-white px-5 py-2 rounded text-sm font-semibold tracking-wide hover:bg-[#4a3520] transition-colors"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span
            className={`block w-6 h-0.5 bg-[#7c5c3a] transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#7c5c3a] transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#7c5c3a] transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[#e8ddd0] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-[#7c5c3a] ${
                pathname === link.href ? "text-[#7c5c3a]" : "text-gray-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="bg-[#7c5c3a] text-white px-5 py-2 rounded text-sm font-semibold tracking-wide hover:bg-[#4a3520] transition-colors text-center"
          >
            Book Now
          </a>
        </div>
      )}
    </header>
  );
}
