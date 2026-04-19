import Link from "next/link";

const CALENDLY_URL = "https://calendly.com/fitbymichcoaching/30min";

const testimonials = [
  {
    name: "Destiny",
    featured: true,
    quote: [
      "Working with Michaela has been one of the best decisions I've made for my health. Since starting, I've noticed significant improvements in my strength, confidence, and overall endurance.",
      "I'd been going to the gym on my own for a while but wasn't seeing the results I wanted. I needed someone to help me train smarter, not just harder — and that's exactly what Michaela did.",
      "I can't recommend her enough. She genuinely cares about her clients and makes you feel capable of more than you thought possible. She builds your confidence while pushing you to grow.",
    ],
  },
  {
    name: "Taylor",
    quote:
      "Training with Michaela has transformed both my physical and mental well-being.",
  },
  {
    name: "Janet",
    quote: "Michaela was attentive, encouraging and helpful.",
  },
  {
    name: "Robin",
    quote:
      "I was able to see genuine results after Michaela made a specific plan built for my goals.",
  },
  {
    name: "David",
    quote:
      "My form and tempo have improved dramatically since working with Michaela. She pays attention to the details that make a real difference.",
  },
  {
    name: "Cydni",
    quote:
      "Her positive energy is contagious! I love the variety in our workouts — no two sessions feel the same.",
  },
  {
    name: "Don",
    quote:
      "The workouts are challenging in the best way. Michaela always knows how to push you while keeping it fun and motivating.",
  },
  {
    name: "Carrie",
    quote:
      "Michaela is very friendly, professional and provides great guidance and lots of encouragement throughout every session.",
  },
  {
    name: "Debbie",
    quote:
      "Michaela's workout was excellent! She is very friendly, professional and provides great guidance and lots of encouragement.",
  },
];

const featured = testimonials.find((t) => t.featured);
const rest = testimonials.filter((t) => !t.featured);

export default function TestimonialsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#faf7f2] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-4">
          <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
            Client Stories
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#4a3520]">
            Featured Testimonials
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Real results from real people. Here&apos;s what clients have to say
            about working with Fit By Mich.
          </p>
        </div>
      </section>

      {/* Featured Testimonial */}
      {featured && Array.isArray(featured.quote) && (
        <section className="bg-[#4a3520] py-20 px-6">
          <div className="max-w-4xl mx-auto flex flex-col gap-6">
            <p className="text-[#c8b09a] text-6xl leading-none font-serif">
              &ldquo;
            </p>
            <div className="flex flex-col gap-5">
              {featured.quote.map((para, i) => (
                <p
                  key={i}
                  className="text-white text-lg leading-relaxed italic"
                >
                  {para}
                </p>
              ))}
            </div>
            <p className="text-[#c8b09a] font-semibold text-lg">
              — {featured.name}
            </p>
          </div>
        </section>
      )}

      {/* All Testimonials Grid */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {rest.map((t) => (
            <div
              key={t.name}
              className="bg-[#faf7f2] rounded-2xl p-8 flex flex-col gap-4 border border-[#e8ddd0]"
            >
              <p className="text-[#7c5c3a] text-3xl leading-none font-serif">
                &ldquo;
              </p>
              <p className="text-gray-700 text-sm leading-relaxed italic flex-1">
                {typeof t.quote === "string" ? t.quote : ""}
              </p>
              <p className="text-[#7c5c3a] font-semibold text-sm">
                — {t.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#7c5c3a] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to write your own story?
          </h2>
          <p className="text-[#f0e9de] leading-relaxed max-w-xl">
            Join the clients who&apos;ve built real strength, real confidence,
            and real results with Fit By Mich.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#7c5c3a] px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#f0e9de] transition-colors"
            >
              Book Free Consultation
            </a>
            <Link
              href="/services"
              className="border-2 border-white text-white px-8 py-3 rounded font-semibold tracking-wide hover:bg-white hover:text-[#7c5c3a] transition-colors"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
