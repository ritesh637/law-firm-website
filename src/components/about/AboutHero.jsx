export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#0B2545] text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/about-bg.jpg"
          alt="Professional law firm providing trusted legal services across Punjab, Haryana, Chandigarh and Himachal Pradesh"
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
            About the Firm
          </span>

          {/* Heading */}
          <h1 className="mt-6 font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight">
            A Tradition of <span className="text-[#F4C430]">Integrity</span>{" "}
            <br className="hidden sm:block" />& Legal Excellence
          </h1>

          {/* Jurisdiction Tag */}
          <p className="mt-5 text-xs uppercase tracking-widest text-white/60">
            Serving Punjab · Haryana · Chandigarh · Himachal Pradesh
          </p>

          {/* Description */}
          <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
            LexTrust Law is a professionally managed law firm delivering
            ethical, strategic, and outcome-focused legal representation. Our
            practice is built on disciplined legal analysis, professional
            discretion, and long-standing client trust.
          </p>

          {/* Accent Divider */}
          <div className="mt-10 h-[2px] w-28 bg-[#F4C430]" />
        </div>
      </div>
    </section>
  );
}
