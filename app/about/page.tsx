import Link from "next/link";

const CALENDLY_URL = "https://calendly.com/fitbymichcoaching/30min";

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-[#faf7f2] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-4">
          <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
            Get to Know Me
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#4a3520]">
            A little about me!
          </h1>
        </div>
      </section>

      {/* Main About Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="bg-[#f0e9de] rounded-2xl aspect-[3/4] flex items-center justify-center text-[#a07850] text-sm">
            <span className="text-center px-8 opacity-60">
              Photo of Michaela
              <br />
              <span className="text-xs">(add image to /public/images/michaela.jpg)</span>
            </span>
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-2xl md:text-3xl font-bold text-[#4a3520]">
              Hi, I&apos;m <em>Michaela!</em>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              I&apos;m a certified personal trainer and gym manager who believes
              movement is one of the most powerful tools we have—for both
              physical health and mental well-being.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I found my way to strength training as a way to overcome personal
              challenges, and it changed everything for me. That experience
              shapes how I train my clients today — with empathy, structure, and
              a whole lot of encouragement.
            </p>
            <p className="text-gray-600 leading-relaxed">
              My background spans competitive sports and social services, which
              means I understand that fitness is about so much more than just
              the physical. I bring that whole-person approach to every session.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Fitness isn&apos;t about perfection — it&apos;s about showing up.
              Whether you&apos;re a complete beginner or looking to push past a
              plateau, I&apos;m here to help you build sustainable strength and
              realistic routines that actually fit your life.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#7c5c3a] py-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "Strength", desc: "Physical & mental" },
            { value: "Confidence", desc: "Built from within" },
            { value: "Energy", desc: "Feel it daily" },
            { value: "Balance", desc: "Sustainable habits" },
          ].map((item) => (
            <div key={item.value} className="text-center flex flex-col gap-1">
              <p className="text-white font-bold text-xl tracking-wide">
                {item.value}
              </p>
              <p className="text-[#c8b09a] text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications / Badge */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
              Credentials
            </p>
            <h2 className="text-3xl font-bold text-[#4a3520]">
              Certified. Experienced. Passionate.
            </h2>
            <ul className="flex flex-col gap-3">
              {[
                "Certified Personal Trainer",
                "Gym Manager — Anytime Fitness, Parry Sound ON",
                "Group Fitness Instructor",
                "Background in Competitive Sports",
                "Background in Social Services",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-gray-600">
                  <span className="w-2 h-2 rounded-full bg-[#7c5c3a] flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#f0e9de] rounded-2xl aspect-square flex items-center justify-center text-[#a07850] text-sm">
            <span className="text-center px-8 opacity-60">
              Certification Badge
              <br />
              <span className="text-xs">(add image to /public/images/badge.png)</span>
            </span>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#4a3520] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            HOW BAD DO YOU WANT IT?
          </h2>
          <p className="text-[#c8b09a] text-lg">Let&apos;s find out—together.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#7c5c3a] text-white px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#5d4530] transition-colors"
            >
              Book a Consultation
            </a>
            <Link
              href="/services"
              className="border-2 border-[#c8b09a] text-[#c8b09a] px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#c8b09a] hover:text-[#4a3520] transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
