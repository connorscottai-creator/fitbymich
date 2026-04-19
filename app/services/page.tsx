import Link from "next/link";

const CALENDLY_URL = "https://calendly.com/fitbymichcoaching/30min";

const personalServices = [
  {
    title: "Personal Training",
    location: "Anytime Fitness, Parry Sound, ON",
    price: "Message for pricing",
    description:
      "One-on-one training in a fully equipped gym environment. Focused on strength, mobility, and expert guidance tailored to your goals.",
    features: [
      "Customized workout programming",
      "Strength & mobility focus",
      "Expert form coaching",
      "Fully equipped gym at Anytime Fitness, Parry Sound",
    ],
  },
  {
    title: "Online Coaching",
    location: "Anywhere",
    price: "$150/month",
    description:
      "Train with structure, support, and accountability—wherever you are. Everything you need to reach your goals, delivered digitally.",
    features: [
      "Personalized workout programming",
      "Weekly check-ins",
      "Form review videos",
      "Ongoing support & accountability",
    ],
    featured: true,
  },
  {
    title: "At-Home Personal Training",
    location: "Muskoka & Georgian Bay",
    price: "Message for pricing",
    description:
      "Can't make it to the gym? No problem. I bring the workout to you. Works with or without home gym equipment.",
    features: [
      "Training at your home or outdoor space",
      "Works with any equipment (or none!)",
      "Flexible scheduling",
      "Available in Muskoka & Georgian Bay",
    ],
  },
  {
    title: "Private Group Classes",
    location: "Muskoka & Georgian Bay",
    price: "Message for pricing",
    description:
      "The perfect addition to your cottage weekend, corporate event, or any gathering. High energy, fun, and inclusive for all fitness levels.",
    features: [
      "Cottage & outdoor classes",
      "Corporate wellness sessions",
      "Special event fitness",
      "All fitness levels welcome",
    ],
  },
];

const groupClasses = [
  {
    name: "Strength & Conditioning",
    schedule: ["Mon/Thu — 12:00 PM", "Tue/Thu — 9:30 AM"],
    description:
      "Full-body workout combining weights, bodyweight movements, and dynamic exercise. All levels welcome.",
  },
  {
    name: "Spin & Strength",
    schedule: ["Mon/Wed — 6:30 AM", "Fri — 5:00 PM"],
    description:
      "High-energy red-light cycling paired with strength circuits. A serious calorie burn with serious results.",
  },
];

const classPricing = [
  {
    label: "Drop-In",
    member: "$15",
    nonMember: "$20",
  },
  {
    label: "5 Classes",
    member: "$60",
    nonMember: "$80",
  },
  {
    label: "10 Classes",
    member: "$100",
    nonMember: "$140",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#faf7f2] py-20 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col gap-4">
          <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
            What I Offer
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-[#4a3520]">
            Services
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Personalized fitness solutions to meet you where you&apos;re at.
            One-on-one training, group coaching, and classes — all built around
            your goals.
          </p>
        </div>
      </section>

      {/* Personal Services */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          <div className="text-center flex flex-col gap-2">
            <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
              1-on-1 & Online
            </p>
            <h2 className="text-3xl font-bold text-[#4a3520]">
              Personal Training Options
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {personalServices.map((service) => (
              <div
                key={service.title}
                className={`rounded-2xl p-8 flex flex-col gap-5 border ${
                  service.featured
                    ? "border-[#7c5c3a] bg-[#faf7f2] ring-2 ring-[#7c5c3a]/20"
                    : "border-[#e8ddd0] bg-white"
                }`}
              >
                {service.featured && (
                  <span className="self-start bg-[#7c5c3a] text-white text-xs font-bold px-3 py-1 rounded-full tracking-wide uppercase">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-bold text-[#4a3520]">
                    {service.title}
                  </h3>
                  <p className="text-[#7c5c3a] text-sm mt-1">
                    📍 {service.location}
                  </p>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
                <ul className="flex flex-col gap-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="text-[#7c5c3a] mt-0.5">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-4 border-t border-[#e8ddd0] flex items-center justify-between">
                  <p className="text-[#7c5c3a] font-bold text-lg">
                    {service.price}
                  </p>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#7c5c3a] text-white px-5 py-2 rounded font-semibold text-sm hover:bg-[#4a3520] transition-colors"
                  >
                    Book Consultation
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Group Classes */}
      <section className="bg-[#faf7f2] py-20 px-6">
        <div className="max-w-6xl mx-auto flex flex-col gap-12">
          <div className="text-center flex flex-col gap-2">
            <p className="text-[#7c5c3a] text-sm font-semibold tracking-widest uppercase">
              Anytime Fitness — Parry Sound, ON
            </p>
            <h2 className="text-3xl font-bold text-[#4a3520]">Group Classes</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Building confidence one class at a time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {groupClasses.map((cls) => (
              <div
                key={cls.name}
                className="bg-white rounded-2xl p-8 border border-[#e8ddd0] flex flex-col gap-4"
              >
                <h3 className="text-xl font-bold text-[#4a3520]">{cls.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {cls.description}
                </p>
                <div className="flex flex-col gap-1 mt-2">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#7c5c3a]">
                    Schedule
                  </p>
                  {cls.schedule.map((s) => (
                    <p key={s} className="text-sm text-gray-600">
                      {s}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Class Pricing Table */}
          <div className="bg-white rounded-2xl border border-[#e8ddd0] overflow-hidden">
            <div className="bg-[#4a3520] px-8 py-4">
              <h3 className="text-white font-bold text-lg">Class Pricing</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#f0e9de]">
                    <th className="text-left px-8 py-3 text-sm font-semibold text-[#4a3520]">
                      Package
                    </th>
                    <th className="text-center px-8 py-3 text-sm font-semibold text-[#4a3520]">
                      Members
                    </th>
                    <th className="text-center px-8 py-3 text-sm font-semibold text-[#4a3520]">
                      Non-Members
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {classPricing.map((row, i) => (
                    <tr
                      key={row.label}
                      className={i % 2 === 0 ? "bg-white" : "bg-[#faf7f2]"}
                    >
                      <td className="px-8 py-4 text-sm font-medium text-gray-700">
                        {row.label}
                      </td>
                      <td className="px-8 py-4 text-sm text-center text-[#7c5c3a] font-semibold">
                        {row.member}
                      </td>
                      <td className="px-8 py-4 text-sm text-center text-gray-600">
                        {row.nonMember}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="text-center">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#7c5c3a] text-white px-8 py-3 rounded font-semibold tracking-wide hover:bg-[#4a3520] transition-colors"
            >
              Book a Free Consultation
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#7c5c3a] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Not sure where to start?
          </h2>
          <p className="text-[#f0e9de] leading-relaxed max-w-xl">
            Book a free 30-minute consultation and we&apos;ll figure out the
            best fit for your goals, schedule, and lifestyle.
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
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded font-semibold tracking-wide hover:bg-white hover:text-[#7c5c3a] transition-colors"
            >
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
