import Link from "next/link";

const CALENDLY_URL = "https://calendly.com/fitbymichcoaching/30min";

const services = [
  {
    title: "Online Coaching",
    description:
      "Train with structure, support, and accountability—wherever you are.",
    price: "$150/month",
    details: "Personalized programming, weekly check-ins, form reviews & ongoing support.",
  },
  {
    title: "At-Home Personal Training",
    description: "Sweat, Strength, and Success—Right from Home!",
    price: "Message for pricing",
    details: "Available in Muskoka & Georgian Bay. Works with or without home gym equipment.",
  },
  {
    title: "Private Group Classes",
    description: "At the Cottage, Your Event, or Workplace!",
    price: "Message for pricing",
    details: "Available in Muskoka & Georgian Bay. Perfect for cottages, workplaces & special events.",
  },
];

const testimonials = [
  {
    quote:
      "Michaela's workout was excellent! She is very friendly, professional and provides great guidance and lots of encouragement.",
    name: "Debbie",
  },
  {
    quote:
      "Training with Michaela has transformed both my physical and mental well-being.",
    name: "Taylor",
  },
  {
    quote:
      "I was able to see genuine results after Michaela made a specific plan built for my goals.",
    name: "Robin",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#faf7f2] py-24 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
            Fit By Mich
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-[#4a3520] leading-tight">
            HOW BAD DO YOU WANT IT?
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl leading-relaxed">
            Helping you build strength from the inside out—physically, mentally,
            and confidently.
          </p>
          <p className="text-base text-gray-500 max-w-xl leading-relaxed">
            If you&apos;re looking to feel stronger, build confidence, move better,
            and finally create a fitness routine that works for you, you&apos;re in
            the right place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#7c5c3a] text-white px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#4a3520] transition-colors"
            >
              Book a Free Consultation
            </a>
            <Link
              href="/services"
              className="border-2 border-[#7c5c3a] text-[#7c5c3a] px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#7c5c3a] hover:text-white transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

      {/* Values Banner */}
      <section className="bg-[#7c5c3a] py-4">
        <div className="max-w-5xl mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-16">
          {["Strength", "Confidence", "Energy", "Balance"].map((val) => (
            <span
              key={val}
              className="text-white font-semibold tracking-widest uppercase text-sm"
            >
              {val}
            </span>
          ))}
        </div>
      </section>

      {/* About Intro Section */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="bg-[#f0e9de] rounded-2xl aspect-[3/4] flex items-center justify-center text-[#a07850] text-sm">
            <span className="text-center px-8 opacity-60">
              Photo of Michaela
              <br />
              <span className="text-xs">(add image to /public/images/michaela.jpg)</span>
            </span>
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
              Meet Your Trainer
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#4a3520]">
              Hi, I&apos;m your instructor, <em>Michaela!</em>
            </h2>
            <p className="text-gray-600 leading-relaxed">
              I&apos;m a certified personal trainer and gym manager who believes
              movement is one of the most powerful tools we have—for both
              physical health and mental well-being.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Fitness isn&apos;t about perfection — it&apos;s about showing up.
              I&apos;m here to help you build sustainable strength and realistic
              routines that actually fit your life.
            </p>
            <Link
              href="/about"
              className="self-start border-2 border-[#7c5c3a] text-[#7c5c3a] px-6 py-2.5 rounded font-semibold tracking-wide hover:bg-[#7c5c3a] hover:text-white transition-colors text-sm"
            >
              About Me
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-[#faf7f2] py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-12">
          <div className="text-center flex flex-col gap-3">
            <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
              What I Offer
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#4a3520]">
              Services
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Personalized fitness solutions to meet you where you&apos;re at.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl p-8 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow border border-[#e8ddd0]"
              >
                <h3 className="text-xl font-bold text-[#4a3520]">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {service.details}
                </p>
                <div className="mt-auto pt-4 border-t border-[#e8ddd0]">
                  <p className="text-[#7c5c3a] font-bold text-lg">
                    {service.price}
                  </p>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 block text-center bg-[#7c5c3a] text-white px-5 py-2.5 rounded font-semibold text-sm hover:bg-[#4a3520] transition-colors"
                  >
                    Book Consultation
                  </a>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/services"
            className="border-2 border-[#7c5c3a] text-[#7c5c3a] px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#7c5c3a] hover:text-white transition-colors"
          >
            View All Services
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-[#4a3520] py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col items-center gap-12">
          <div className="text-center flex flex-col gap-3">
            <p className="text-[#c8b09a] text-sm font-semibold tracking-widest uppercase">
              Kind Words
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              What Clients Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-[#5d4530] rounded-2xl p-8 flex flex-col gap-4"
              >
                <p className="text-[#c8b09a] text-2xl leading-none">&ldquo;</p>
                <p className="text-white text-sm leading-relaxed italic">
                  {t.quote}
                </p>
                <p className="text-[#c8b09a] font-semibold text-sm mt-auto">
                  — {t.name}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/testimonials"
            className="border-2 border-[#c8b09a] text-[#c8b09a] px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#c8b09a] hover:text-[#4a3520] transition-colors"
          >
            More Testimonials
          </Link>
        </div>
      </section>

      {/* Explore Classes CTA */}
      <section className="bg-[#faf7f2] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
            Group Classes
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#4a3520]">
            EXPLORE CLASSES
          </h2>
          <p className="text-gray-600 max-w-xl leading-relaxed">
            Whether you&apos;re new to fitness or looking to push your limits,
            classes are designed to energize, challenge, and inspire.
          </p>
          <Link
            href="/services"
            className="bg-[#7c5c3a] text-white px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#4a3520] transition-colors"
          >
            View Classes
          </Link>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#7c5c3a] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            HOW BAD DO YOU WANT IT?
          </h2>
          <p className="text-[#f0e9de] text-lg">
            Let&apos;s find out—together.
          </p>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-[#7c5c3a] px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#f0e9de] transition-colors"
          >
            Book a Free Consultation
          </a>
        </div>
      </section>
    </>
  );
}
