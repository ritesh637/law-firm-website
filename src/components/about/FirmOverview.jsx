export default function FirmOverview() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-14 lg:grid-cols-2 items-start">
          {/* LEFT CONTENT */}
          <div>
            <span className="text-xs tracking-widest uppercase text-[#0B2545]/70">
              About the Firm
            </span>

            <h2 className="mt-4 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
              Trusted Legal Advisors <br className="hidden sm:block" />
              Across Northern India
            </h2>

            <div className="mt-6 h-[2px] w-20 bg-[#F4C430]" />

            <p className="mt-6 text-gray-600 leading-relaxed">
              LexTrust Law is a professionally managed, multi-disciplinary law
              firm providing strategic legal representation to individuals,
              families, and institutions.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              With an established presence across{" "}
              <strong className="font-medium text-gray-700">
                Punjab, Haryana, Chandigarh, and Himachal Pradesh
              </strong>
              , our firm is recognized for its disciplined approach to
              litigation, advisory services, and NRI legal matters.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed">
              Our practice emphasizes legal clarity, procedural accuracy, and
              long-term client trust over short-term outcomes.
            </p>
          </div>

          {/* RIGHT AUTHORITY CARD */}
          <div className="relative rounded-2xl border border-[#0B2545]/10 bg-gray-50 p-10 shadow-[0_15px_35px_rgba(11,37,69,0.08)]">
            {/* Accent */}
            <div className="absolute inset-x-0 top-0 h-[3px] bg-[#F4C430]" />

            <h3 className="font-heading text-lg font-semibold text-[#0B2545]">
              Our Practice Philosophy
            </h3>

            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              Every matter entrusted to us is handled with professional rigor,
              ethical responsibility, and strategic foresight.
            </p>

            <ul className="mt-8 space-y-5 text-sm text-gray-700">
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F4C430]" />
                Ethical, transparent, and compliant legal practice
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F4C430]" />
                Structured case assessment and legal strategy
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F4C430]" />
                Clear communication and procedural accountability
              </li>
              <li className="flex gap-3">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F4C430]" />
                Long-term legal protection and client confidence
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
