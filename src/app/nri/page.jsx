"use client";

import { Button } from "@/components/ui/button";
import {
  Globe,
  Home,
  Scale,
  FileCheck,
  ShieldCheck,
  Users,
} from "lucide-react";

export default function NRIServicesPage() {
  return (
    <main className="bg-white">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/service-bg.jpg"
            alt="Trusted NRI legal services in India"
            className="h-full w-full object-cover"
          />

          {/* Premium layered overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/85 to-[#0B2545]/70" />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <div className="max-w-3xl">
            {/* Section Label */}
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-white/70">
              <span className="h-[1px] w-12 bg-[#F4C430]" />
              NRI Legal Services
            </span>

            {/* Heading */}
            <h1 className="mt-6 font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight">
              Trusted Legal Representation{" "}
              <span className="text-[#F4C430]">for Non-Resident Indians</span>
            </h1>

            {/* Trust Tag */}
            <p className="mt-5 text-xs uppercase tracking-widest text-white/60">
              Remote Handling · Ethical Practice · Complete Transparency
            </p>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
              We deliver structured and fully managed legal solutions in India
              for NRIs—covering property protection, litigation, and family law
              matters, handled remotely with clarity, accountability, and
              professional care.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Button className="rounded-full bg-[#F4C430] px-10 py-6 text-sm font-medium text-black hover:bg-[#e0b020] transition-colors">
                Request Consultation
              </Button>

              <Button
                className="rounded-full
          bg-transparent
          border border-white/40
          px-10 py-6
          text-sm font-medium
          text-white
          hover:bg-white
          hover:text-[#0B2545]
          transition-colors"
              >
                Contact NRI Desk
              </Button>
            </div>

            {/* Accent Divider */}
            <div className="mt-12 h-[2px] w-28 bg-[#F4C430]" />
          </div>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="relative overflow-hidden bg-[#F9FAFB] py-20 sm:py-28">
        {/* Background Accents */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -right-32 h-[26rem] w-[26rem] rounded-full bg-[#F4C430]/10 blur-3xl" />
          <div className="absolute bottom-0 left-[-10%] h-[22rem] w-[22rem] rounded-full bg-[#0B2545]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid items-start gap-16 lg:grid-cols-2">
            {/* LEFT CONTENT */}
            <div>
              <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#0B2545]/70">
                <span className="h-[1px] w-10 bg-[#F4C430]" />
                NRI Legal Services
              </span>

              <h2 className="mt-6 max-w-xl font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
                Trusted Legal Representation in India for{" "}
                <span className="text-[#F4C430]">Non-Resident Indians</span>
              </h2>

              <p className="mt-6 max-w-xl text-gray-600 leading-relaxed">
                We assist Non-Resident Indians with structured, compliant, and
                result-oriented legal solutions for matters requiring reliable
                legal representation within India.
              </p>

              <p className="mt-4 max-w-xl text-gray-600 leading-relaxed">
                Our firm handles NRI property protection, litigation management,
                inheritance disputes, and legal documentation with complete
                transparency, remote execution, and time-zone aligned
                communication.
              </p>
              <div className="mt-8 h-[2px] w-28 bg-[#F4C430]" />
            </div>

            {/* RIGHT – GLOBAL PRESENCE */}
            <div
              className="
    group relative overflow-hidden
    rounded-3xl border border-[#0B2545]/10
    bg-white/70 backdrop-blur-xl
    p-8 sm:p-10
    shadow-[0_25px_70px_rgba(11,37,69,0.10)]
    transition-all duration-500
    hover:shadow-[0_35px_90px_rgba(11,37,69,0.16)]
  "
            >
              {/* Header */}
              <div className="relative">
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#0B2545]/60">
                  <span className="h-[1px] w-10 bg-[#F4C430]" />
                  Global Reach
                </span>

                <h3 className="mt-4 font-heading text-xl font-semibold text-[#0B2545]">
                  International Clientele
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600">
                  Supporting Non-Resident Indians worldwide with trusted legal
                  representation and court-ready execution within India.
                </p>
              </div>

              {/* Regions Grid */}
              <div className="relative mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {[
                  "United States",
                  "Canada",
                  "United Kingdom",
                  "Australia",
                  "Europe",
                  "Middle East",
                ].map((region, i) => (
                  <div
                    key={region}
                    className="
          group/region relative overflow-hidden
          flex items-center justify-center
          rounded-xl border border-[#0B2545]/15
          bg-white/80 backdrop-blur
          py-4 text-sm font-medium text-[#0B2545]
          shadow-sm
          transition-all duration-300
          hover:-translate-y-0.5
          hover:border-[#F4C430]/50
          hover:shadow-lg
        "
                  >
                    {/* Index watermark */}
                    <span className="absolute right-2 top-2 text-[10px] font-semibold text-[#0B2545]/20">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="relative z-10">{region}</span>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#F4C430]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover/region:opacity-100" />
                  </div>
                ))}
              </div>

              {/* Trust Statement */}
              <div className="relative mt-10 flex items-center gap-3">
                <div className="h-[1px] flex-1 bg-[#0B2545]/10" />
                <span className="text-xs uppercase tracking-widest text-[#0B2545]/60">
                  Globally Accessible · Locally Accountable
                </span>
                <div className="h-[1px] flex-1 bg-[#0B2545]/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="relative bg-white py-24 max-sm:py-16 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
          <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#0B2545]/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          {/* Header */}
          <div className="mb-14 max-w-3xl mx-auto text-center">
            <span className="inline-block mb-3 text-xs tracking-widest uppercase text-[#0B2545]/70">
              NRI Legal Services
            </span>

            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
              Comprehensive Legal Support for
              <br className="hidden sm:block" /> Non-Resident Indians
            </h2>

            <p className="mt-5 text-gray-600 text-base md:text-lg leading-relaxed">
              We provide legally compliant, end-to-end representation for NRIs
              in India—ensuring asset protection, dispute resolution, and
              seamless legal execution without the need for physical presence.
            </p>

            <div className="mt-6 h-[2px] w-24 mx-auto bg-[#F4C430]" />
          </div>

          {/* Services Grid */}
          <div className="grid gap-8 md:grid-cols-2">
            {nriServices.map((item, index) => (
              <div
                key={item.title}
                className="group relative flex gap-6 rounded-xl border border-[#0B2545]/10 bg-white/70 backdrop-blur-md p-7 sm:p-8 transition-all duration-300 hover:shadow-xl hover:border-[#F4C430]/30"
              >
                {/* Index / Icon Column */}
                <div className="flex flex-col items-center">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#F4C430]/20">
                    <item.icon className="h-5 w-5 text-[#0B2545]" />
                  </div>

                  <span className="hidden sm:block h-full w-[1px] bg-[#0B2545]/10" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="font-heading text-base sm:text-lg font-semibold text-[#0B2545]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-600">
                    {item.desc}
                  </p>

                  <span className="mt-4 inline-block text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#0B2545]/60 group-hover:text-[#0B2545] transition-colors">
                    Structured Legal Assistance →
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-[#F4C430]/15 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                {/* Index Watermark */}
                <div className="absolute bottom-4 right-5 hidden lg:block text-5xl font-heading font-semibold text-[#0B2545]/5">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="relative overflow-hidden bg-[#F8F9FB] py-20 sm:py-28">
        {/* Ambient Background Accents */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#0B2545]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          {/* Header */}
          <div className="mb-20 max-w-3xl">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#0B2545]/70">
              <span className="h-[1px] w-10 bg-[#F4C430]" />
              How We Work for NRI Clients
            </span>

            <h2 className="mt-6 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
              A Structured & Remote-Friendly
              <br className="hidden sm:block" /> Legal Process
            </h2>

            <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed">
              Our workflow is designed for NRIs who require transparency,
              accountability, and continuous updates—without being physically
              present in India.
            </p>
            <div className="mt-8 h-[2px] w-28 bg-[#F4C430]" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Spine */}
            <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-[#F4C430] via-[#0B2545]/30 to-transparent md:block" />

            <div className="space-y-16">
              {process.map((step, index) => (
                <div
                  key={index}
                  className="group relative flex flex-col gap-6 md:flex-row"
                >
                  {/* Step Node */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white border border-[#0B2545]/30 shadow-md transition-all duration-300 group-hover:border-[#F4C430] group-hover:shadow-[0_0_0_6px_rgba(244,196,48,0.15)]">
                    <span className="font-heading text-sm font-semibold text-[#0B2545]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Content Card */}
                  <div className="relative w-full rounded-2xl border border-[#0B2545]/10 bg-white/80 backdrop-blur-md p-8 sm:p-10 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_25px_55px_rgba(11,37,69,0.15)]">
                    {/* Accent Line */}
                    <div className="absolute left-0 top-6 h-12 w-[3px] rounded-full bg-gradient-to-b from-[#F4C430] to-[#e0b020]" />

                    <h4 className="font-heading text-lg sm:text-xl font-semibold text-[#0B2545]">
                      {step.title}
                    </h4>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-600">
                      {step.desc}
                    </p>

                    {step.note && (
                      <div className="mt-6 rounded-xl border border-[#0B2545]/10 bg-[#0B2545]/5 px-5 py-4">
                        <p className="text-xs sm:text-sm text-[#0B2545]/80 italic">
                          {step.note}
                        </p>
                      </div>
                    )}

                    {/* Subtle Footer Tag */}
                    <div className="mt-6">
                      <span className="text-[11px] uppercase tracking-wider text-[#0B2545]/60">
                        Remote · Secure · Documented
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative bg-[#0B2545] py-20 md:py-28 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          {/* Accent Line */}
          <div className="mx-auto mb-6 h-[2px] w-16 bg-[#F4C430]" />

          <h2 className="font-heading text-3xl md:text-4xl font-semibold leading-tight">
            Trusted Legal Support for NRIs, Anywhere in the World
          </h2>

          <p className="mt-5 text-base md:text-lg text-white/80 max-w-2xl mx-auto">
            Consult experienced legal professionals in India for property,
            family, and civil matters — handled with confidentiality, clarity,
            and precision.
          </p>

          <div className="mt-10 flex justify-center">
            <Button
              className="
          rounded-full 
          bg-[#F4C430] 
          px-12 
          py-6 
          text-sm 
          md:text-base 
          font-semibold 
          text-black 
          shadow-lg 
          hover:bg-[#e0b020] 
          transition-all
        "
            >
              Book a Confidential Consultation
            </Button>
          </div>

          {/* Trust Text */}
          <p className="mt-6 text-xs md:text-sm text-white/60">
            No travel required • Secure communication • Transparent process
          </p>
        </div>
      </section>
    </main>
  );
}

/* ================= DATA ================= */

const nriServices = [
  {
    title: "NRI Property Management",
    desc: "Purchase, sale, leasing, and protection of properties in India with full legal oversight.",
    icon: Home,
  },
  {
    title: "Property Due Diligence",
    desc: "Title verification, encumbrance checks, and legal risk assessment before transactions.",
    icon: FileCheck,
  },
  {
    title: "Litigation Representation",
    desc: "Civil, criminal, and property dispute handling without physical presence in India.",
    icon: Scale,
  },
  {
    title: "Family & Matrimonial Matters",
    desc: "Divorce, custody, maintenance, and family disputes for NRIs.",
    icon: Users,
  },
  {
    title: "Power of Attorney & Documentation",
    desc: "Drafting, registration, and execution of POA and legal documents.",
    icon: ShieldCheck,
  },
  {
    title: "Compliance & Advisory",
    desc: "Ongoing legal compliance guidance under Indian laws.",
    icon: Globe,
  },
];

const process = [
  {
    title: "Initial Consultation & Case Review",
    desc: "We begin with a detailed consultation via video call to understand the legal issue, jurisdiction, and documentation involved.",
    note: "Consultation conducted remotely for NRIs.",
  },
  {
    title: "Documentation & Authorization",
    desc: "Collection of required documents and execution of Power of Attorney or affidavits, duly notarized and apostilled if required.",
  },
  {
    title: "Legal Action & Representation",
    desc: "Our advocates represent your interests before courts, authorities, or institutions while keeping you informed at every stage.",
  },
  {
    title: "Resolution & Ongoing Support",
    desc: "Case closure, compliance updates, and continued legal support for future requirements in India.",
  },
];
