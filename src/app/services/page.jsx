import CTASection from "@/components/about/CTASection";

const services = [
  {
    title: "Corporate & Commercial Law",
    tag: "For Businesses & Enterprises",
    description:
      "We advise corporations, startups, and enterprises on governance, transactions, and regulatory compliance with a focus on risk mitigation and long-term legal stability.",
    points: [
      "Company incorporation & statutory compliance",
      "Shareholder & commercial agreements",
      "Legal due diligence & advisory",
      "Regulatory & compliance support",
    ],
  },
  {
    title: "Civil Litigation",
    tag: "Dispute Resolution",
    description:
      "Strategic representation in civil disputes before courts and tribunals, handled with precision, preparation, and ethical advocacy.",
    points: [
      "Property & title disputes",
      "Contract enforcement & recovery",
      "Injunction & declaratory relief",
      "Civil appeals & revisions",
    ],
  },
  {
    title: "Criminal Law",
    tag: "Defense & Advisory",
    description:
      "Professional legal defense and advisory services ensuring protection of rights at investigation, trial, and appellate stages.",
    points: [
      "Bail & anticipatory bail matters",
      "Trial court representation",
      "Criminal appeals & revisions",
      "White-collar crime advisory",
    ],
  },
  {
    title: "Family & Matrimonial Law",
    tag: "Personal Legal Matters",
    description:
      "Discreet and sensitive handling of matrimonial and family disputes with a balanced legal and humane approach.",
    points: [
      "Divorce & judicial separation",
      "Maintenance & alimony",
      "Child custody & visitation",
      "Mutual consent settlements",
    ],
  },
  {
    title: "Legal Documentation & Advisory",
    tag: "Preventive Legal Support",
    description:
      "Precise drafting and legal opinions to help individuals and businesses take informed and lawful decisions.",
    points: [
      "Legal notices & replies",
      "Agreements & affidavits",
      "Property documentation",
      "Legal opinions & consultations",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/service-bg.jpg"
            alt="Legal practice areas and professional legal services"
            className="h-full w-full object-cover"
          />

          {/* Premium layered overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/85 to-[#0B2545]/70" />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <div className="max-w-3xl">
            {/* Section Label */}
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-white/70">
              <span className="h-[1px] w-12 bg-[#F4C430]" />
              Practice Areas
            </span>

            {/* Heading */}
            <h1 className="mt-6 font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight">
              Legal Services Delivered With{" "}
              <span className="text-[#F4C430]">Integrity</span> & Precision
            </h1>

            {/* Trust Tag */}
            <p className="mt-5 text-xs uppercase tracking-widest text-white/60">
              Ethical · Compliant · Client-Centered
            </p>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
              Our practice provides principled legal representation and advisory
              services across key areas of law, delivered with discretion,
              professionalism, and strict adherence to the Bar Council of India.
            </p>

            {/* Accent Divider */}
            <div className="mt-10 h-[2px] w-28 bg-[#F4C430]" />
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="space-y-24 sm:space-y-32">
            {services.map((service, index) => (
              <div key={index} className="relative">
                <div className="grid gap-12 md:grid-cols-12">
                  {/* LEFT — PRACTICE IDENTITY */}
                  <div className="md:col-span-4">
                    <div className="sticky top-28">
                      <span className="text-xs tracking-widest uppercase text-[#0B2545]/60">
                        {service.tag}
                      </span>

                      <h3 className="mt-4 font-heading text-2xl md:text-3xl font-semibold text-[#0B2545] leading-snug">
                        {service.title}
                      </h3>

                      <div className="mt-6 h-[2px] w-16 bg-[#F4C430]" />
                    </div>
                  </div>

                  {/* RIGHT — CONTENT */}
                  <div className="md:col-span-8">
                    <p className="max-w-3xl text-base md:text-lg text-gray-600 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Key Coverage Box */}
                    <div
                      className="
                  mt-10 rounded-2xl
                  border border-[#0B2545]/10
                  bg-gray-50/70
                  p-6 sm:p-8
                "
                    >
                      <h4 className="mb-5 text-sm font-semibold uppercase tracking-wider text-[#0B2545]">
                        Scope of Legal Assistance
                      </h4>

                      <ul className="grid gap-4 sm:grid-cols-2 text-sm text-gray-700">
                        {service.points.map((point, i) => (
                          <li key={i} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#F4C430]" />
                            <span className="leading-relaxed">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* SECTION DIVIDER */}
                {index !== services.length - 1 && (
                  <div className="mt-20 sm:mt-28 h-px w-full bg-gradient-to-r from-transparent via-[#0B2545]/15 to-transparent" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection />
    </>
  );
}
