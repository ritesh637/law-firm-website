import { Scale, ShieldCheck, Globe, Handshake } from "lucide-react";

const values = [
  {
    title: "Ethical Legal Practice",
    desc: "Strict adherence to Bar Council of India regulations, ensuring professional integrity, lawful conduct, and responsible advocacy in every engagement.",
    icon: Scale,
  },
  {
    title: "Client Confidentiality",
    desc: "All client communications, documents, and case details are handled with complete discretion, privacy, and professional responsibility.",
    icon: ShieldCheck,
  },
  {
    title: "Regional Legal Strength",
    desc: "Deep litigation and advisory experience across Punjab, Haryana, Chandigarh, and Himachal Pradesh with strong local court presence.",
    icon: Globe,
  },
  {
    title: "Trusted Legal Counsel",
    desc: "Clear, practical, and honest legal advice focused on long-term protection, compliance, and lawful outcomes.",
    icon: Handshake,
  },
];

export default function ValuesSection() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-16 max-w-3xl">
          <span className="text-xs tracking-widest uppercase text-[#0B2545]/70">
            Our Core Values
          </span>

          <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545]">
            Principles That Define Our Legal Practice
          </h2>

          <p className="mt-5 text-gray-600 leading-relaxed">
            Our firm operates on clearly defined professional principles that
            ensure ethical advocacy, accountability, and dependable legal
            representation.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {values.map((item, index) => (
            <div
              key={item.title}
              className="
                group relative flex gap-6 rounded-2xl bg-white
                border border-[#0B2545]/10
                px-8 py-10
                shadow-[0_10px_28px_rgba(11,37,69,0.08)]
                transition-shadow duration-300
                hover:shadow-[0_18px_40px_rgba(11,37,69,0.14)]
              "
            >
              {/* Left Rule */}
              <div className="absolute left-0 top-6 bottom-6 w-[2px] bg-[#F4C430]" />

              {/* Index (Desktop only) */}
              <div className="hidden sm:flex flex-col items-center pr-2">
                <span className="text-xs font-semibold text-[#0B2545]/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 h-full w-[1px] bg-[#0B2545]/10" />
              </div>

              {/* Icon */}
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#0B2545]/20 bg-[#0B2545]/5">
                <item.icon className="h-6 w-6 text-[#0B2545]" />
              </div>

              {/* Content */}
              <div>
                <h3 className="font-heading text-lg font-semibold text-[#0B2545]">
                  {item.title}
                </h3>

                <div className="mt-3 h-[1px] w-12 bg-[#0B2545]/20" />

                <p className="mt-4 text-sm leading-relaxed text-gray-600">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
