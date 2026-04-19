"use client";

import { useState } from "react";

const CALENDLY_URL = "https://calendly.com/fitbymichcoaching/30min";
// SETUP REQUIRED: Go to https://formspree.io, create a free account,
// create a form pointed to fitbymichcoaching@gmail.com,
// and replace the placeholder below with your Formspree form ID.
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xzdyvzpa";

type FormState = "idle" | "sending" | "success" | "error";

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setFormState("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setFormState("error");
      }
    } catch {
      setFormState("error");
    }
  };

  return (
    <>
      {/* Header */}
      <section className="bg-[#faf7f2] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-4">
          <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
            Get In Touch
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#4a3520]">
            Contact Mich!
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Questions? Feedback? Fill out the form below and I&apos;ll be in
            contact with you shortly.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Form */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-[#4a3520]">
              Send a Message
            </h2>

            {formState === "success" ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center flex flex-col gap-3">
                <p className="text-2xl">✅</p>
                <p className="text-green-800 font-semibold">Message sent!</p>
                <p className="text-green-700 text-sm">
                  Thanks for reaching out. Michaela will get back to you shortly.
                </p>
                <button
                  onClick={() => setFormState("idle")}
                  className="text-sm text-green-700 underline mt-2"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="name"
                    className="text-sm font-semibold text-gray-700"
                  >
                    Full Name <span className="text-[#7c5c3a]">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Smith"
                    className="border border-[#e8ddd0] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7c5c3a] focus:border-transparent"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="email"
                    className="text-sm font-semibold text-gray-700"
                  >
                    Email Address <span className="text-[#7c5c3a]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="border border-[#e8ddd0] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7c5c3a] focus:border-transparent"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="subject"
                    className="text-sm font-semibold text-gray-700"
                  >
                    What are you interested in?
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="border border-[#e8ddd0] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7c5c3a] focus:border-transparent bg-white"
                  >
                    <option value="">Select a service...</option>
                    <option value="Online Coaching">Online Coaching</option>
                    <option value="Personal Training">Personal Training</option>
                    <option value="At-Home Training">At-Home Training</option>
                    <option value="Private Group Classes">
                      Private Group Classes
                    </option>
                    <option value="Group Classes">
                      Group Classes (Anytime Fitness)
                    </option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="message"
                    className="text-sm font-semibold text-gray-700"
                  >
                    Message <span className="text-[#7c5c3a]">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your goals or ask any questions you have..."
                    className="border border-[#e8ddd0] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7c5c3a] focus:border-transparent resize-none"
                  />
                </div>

                {formState === "error" && (
                  <p className="text-red-600 text-sm">
                    Something went wrong. Please try again or email directly at{" "}
                    <a
                      href="mailto:fitbymichcoaching@gmail.com"
                      className="underline"
                    >
                      fitbymichcoaching@gmail.com
                    </a>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={formState === "sending"}
                  className="bg-[#7c5c3a] text-white px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#4a3520] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {formState === "sending" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="text-2xl font-bold text-[#4a3520]">Connect</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Prefer to reach out directly? You can email, DM on Instagram,
                or book a free consultation call.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {/* Email */}
              <a
                href="mailto:fitbymichcoaching@gmail.com"
                className="flex items-center gap-4 p-4 rounded-xl border border-[#e8ddd0] hover:border-[#7c5c3a] transition-colors group"
              >
                <div className="w-10 h-10 bg-[#f0e9de] rounded-lg flex items-center justify-center text-[#7c5c3a] group-hover:bg-[#7c5c3a] group-hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#7c5c3a]">
                    Email
                  </p>
                  <p className="text-sm text-gray-700">
                    fitbymichcoaching@gmail.com
                  </p>
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/fitbymich_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-[#e8ddd0] hover:border-[#7c5c3a] transition-colors group"
              >
                <div className="w-10 h-10 bg-[#f0e9de] rounded-lg flex items-center justify-center text-[#7c5c3a] group-hover:bg-[#7c5c3a] group-hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#7c5c3a]">
                    Instagram
                  </p>
                  <p className="text-sm text-gray-700">@fitbymich_</p>
                </div>
              </a>

              {/* Book */}
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl border border-[#e8ddd0] hover:border-[#7c5c3a] transition-colors group"
              >
                <div className="w-10 h-10 bg-[#f0e9de] rounded-lg flex items-center justify-center text-[#7c5c3a] group-hover:bg-[#7c5c3a] group-hover:text-white transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                    <line x1="16" x2="16" y1="2" y2="6" />
                    <line x1="8" x2="8" y1="2" y2="6" />
                    <line x1="3" x2="21" y1="10" y2="10" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#7c5c3a]">
                    Book a Call
                  </p>
                  <p className="text-sm text-gray-700">
                    Free 30-min consultation
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
