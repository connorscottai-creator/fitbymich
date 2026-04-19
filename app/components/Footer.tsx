import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#4a3520] text-white">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <svg
              width="30"
              height="30"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="18" cy="18" r="7" fill="white" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                <line
                  key={i}
                  x1={18 + 9 * Math.cos((angle * Math.PI) / 180)}
                  y1={18 + 9 * Math.sin((angle * Math.PI) / 180)}
                  x2={18 + 16 * Math.cos((angle * Math.PI) / 180)}
                  y2={18 + 16 * Math.sin((angle * Math.PI) / 180)}
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              ))}
            </svg>
            <span className="font-semibold text-lg tracking-wide">Fit By Mich</span>
          </div>
          <p className="text-sm text-[#c8b09a] leading-relaxed">
            Helping you build strength from the inside out—physically, mentally,
            and confidently.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-sm tracking-widest uppercase text-[#c8b09a]">
            Quick Links
          </h3>
          {[
            { label: "About", href: "/about" },
            { label: "Services", href: "/services" },
            { label: "Testimonials", href: "/testimonials" },
            { label: "Contact", href: "/contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white hover:text-[#c8b09a] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3">
          <h3 className="font-semibold text-sm tracking-widest uppercase text-[#c8b09a]">
            Connect
          </h3>
          <a
            href="mailto:fitbymichcoaching@gmail.com"
            className="text-sm text-white hover:text-[#c8b09a] transition-colors"
          >
            fitbymichcoaching@gmail.com
          </a>
          <a
            href="https://www.instagram.com/fitbymich_"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-white hover:text-[#c8b09a] transition-colors flex items-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            @fitbymich_
          </a>
        </div>
      </div>

      <div className="border-t border-[#6b4f36] py-4">
        <p className="text-center text-xs text-[#c8b09a]">
          © {new Date().getFullYear()} Fit By Mich. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
