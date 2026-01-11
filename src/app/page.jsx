"use client";

import { Button } from "@/components/ui/button";

import {
  Scale,
  ShieldCheck,
  Users,
  Globe,
  Home,
  FileText,
  Shield,
  Gavel,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";

/* =========================
   HERO SECTION
========================= */
function Hero() {
  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Trusted Law Firm in Punjab, Haryana, Chandigarh & Himachal Pradesh"
          className="h-full w-full object-cover"
        />

        {/* Premium layered overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/85 to-[#0B2545]/70" />
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-[95%] px-6 py-24 max-sm:py-10">
        <div className="max-w-3xl">
          {/* Trust Badge */}
          <span className="inline-flex items-center gap-2 mb-6 max-sm:mb-4 rounded-full border border-white/30 bg-white/5 px-5 py-2 text-xs max-sm:text-[10px] tracking-widest uppercase text-white/80 backdrop-blur">
            Legal Excellence & Integrity
          </span>

          {/* Headline */}
          <h1 className="font-heading text-3xl sm:text-5xl xl:text-6xl font-semibold leading-tight tracking-wide">
            Trusted Law Firm in{" "}
            <span className="text-[#F4C430]">Punjab, Haryana & Chandigarh</span>
            <br className="hidden sm:block" />
            <span className="text-white/90"> Himachal Pradesh</span>
          </h1>

          {/* Description */}
          <p className="font-body mt-8 max-sm:mt-5 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            Providing strategic and reliable legal representation in{" "}
            <strong className="text-white font-medium">
              Real Estate, Criminal Defense, Family Law, and NRI Legal Matters
            </strong>{" "}
            with professionalism, discretion, and integrity.
          </p>

          {/* CTA */}
          <div className="mt-12 max-sm:mt-6 flex flex-col sm:flex-row gap-4">
            <Button className="rounded-full bg-[#F4C430] px-10 py-6 text-sm font-medium text-black shadow-xl hover:bg-[#e0b020]">
              Book Free Consultation
            </Button>

            <Button
              className="
    rounded-full
    bg-transparent
    border border-white/40
    px-10 py-6
    text-sm font-medium
    text-white
    hover:bg-white
    hover:text-[#0B2545]
    transition-colors
  "
            >
              View Practice Areas
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom fade (premium touch) */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-[#0B2545] to-transparent" />
    </section>
  );
}

/* =========================
   ABOUT SECTION
========================= */
function About() {
  const features = [
    {
      title: "Legal Excellence",
      desc: "Meticulous legal analysis and strategic advocacy backed by experience, integrity, and in-depth domain knowledge.",
      icon: Scale,
    },
    {
      title: "Trusted Advocacy",
      desc: "A reputation built on discretion, reliability, and strong courtroom representation across complex matters.",
      icon: ShieldCheck,
    },
    {
      title: "Client-First Approach",
      desc: "Personalized legal solutions focused on clarity, transparency, and long-term trust with every client.",
      icon: Users,
    },
  ];
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gray-50 py-24 max-sm:py-16"
    >
      {/* Background Accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        {/* Section Label */}
        <span className="inline-block mb-4 text-xs tracking-widest uppercase text-[#0B2545]/70">
          Who We Are
        </span>

        {/* Heading */}
        <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
          A Law Firm Built on Trust & Expertise
        </h2>

        {/* Description */}
        <p className="font-body mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-gray-600">
          We are a full-service law firm delivering strategic, ethical, and
          result-driven legal representation across{" "}
          <strong className="font-medium text-gray-700">
            Punjab, Haryana, Chandigarh, and Himachal Pradesh
          </strong>
          . Our practice is recognized for excellence in real estate due
          diligence, criminal defense, family law, and comprehensive NRI legal
          services.
        </p>

        {/* Divider */}
        <div className="mt-6 h-[2px] w-24 bg-[#F4C430] mx-auto" />

        {/* Feature Grid */}
        <div className="mt-16 max-sm:mt-10 grid gap-8 max-sm:gap-5 sm:grid-cols-2 md:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="relative group rounded-xl border border-[#0B2545]/10 bg-white backdrop-blur-md p-10 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:bg-white/10"
            >
              {/* Icon */}
              <div className="mb-4 flex justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#0B2545]/20 bg-[#0B2545]/5 transition-all duration-300 group-hover:bg-[#F4C430]/20 group-hover:border-[#F4C430]/40">
                  <item.icon className="h-7 w-7 text-[#0B2545] group-hover:text-[#F4C430]" />
                </div>
              </div>

              {/* Title */}
              <h3 className="font-heading text-lg font-semibold text-[#0B2545] group-hover:text-[#F4C430] transition-colors duration-300">
                {item.title}
              </h3>

              {/* Divider */}
              <div className="mx-auto mt-4 h-[1px] w-12 bg-[#F4C430]" />

              {/* Description */}
              <p className="mt-6 text-sm leading-relaxed text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const points = [
    {
      title: "Ethical & Transparent Practice",
      desc: "Strict adherence to Bar Council of India regulations, ensuring responsible representation without solicitation or misleading assurances.",
    },
    {
      title: "Strong Regional Presence",
      desc: "Extensive litigation and advisory experience across Punjab, Haryana, Chandigarh, and Himachal Pradesh.",
    },
    {
      title: "NRI-Focused Legal Expertise",
      desc: "Dedicated handling of NRI property, family, and litigation matters with seamless remote coordination.",
    },
    {
      title: "Strategic Case Handling",
      desc: "Every matter is guided by structured legal analysis, risk evaluation, and outcome-focused strategy.",
    },
  ];

  return (
    <section className="bg-white py-10 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          {/* LEFT – Authority Block */}
          <div>
            <span className="text-xs tracking-widest uppercase text-[#0B2545]/70">
              Why Choose Us
            </span>

            <h2 className="mt-4 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
              A Practice Built on <br className="hidden sm:block" />
              Integrity, Strategy & Trust
            </h2>

            <p className="mt-6 max-w-md text-gray-600 leading-relaxed">
              Our firm combines ethical responsibility, regional legal insight,
              and disciplined case strategy to deliver dependable legal
              representation in sensitive and complex matters.
            </p>

            {/* Decorative Line */}
            <div className="mt-5 h-[2px] w-24 bg-[#F4C430]" />
          </div>

          {/* RIGHT – Principles */}
          <div className="relative">
            {/* Vertical Accent Line (desktop only) */}
            <div className="absolute left-0 top-0 hidden h-full w-[2px] bg-[#0B2545]/10 lg:block" />

            <div className="space-y-10 max-sm:space-y-6 lg:pl-12">
              {points.map((item, index) => (
                <div key={item.title} className="relative">
                  {/* Index */}
                  <span className="block text-sm font-semibold tracking-widest text-[#F4C430]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-2 font-heading text-lg font-semibold text-[#0B2545]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-600 max-w-2xl">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================
   SERVICES SECTION
========================= */
function Services() {
  const services = [
    {
      title: "Real Estate Due Diligence",
      desc: "Title verification, ownership validation, and risk analysis for secure property transactions.",
      icon: Home,
    },
    {
      title: "NRI Legal Services",
      desc: "Comprehensive legal representation and property management for overseas clients.",
      icon: Users,
    },
    {
      title: "Criminal Law & Bail",
      desc: "Defense strategy, anticipatory bail, and trial advocacy across courts.",
      icon: ShieldCheck,
    },
    {
      title: "Cheque Bounce (Section 138)",
      desc: "Swift remedies and representation under the Negotiable Instruments Act.",
      icon: FileText,
    },
    {
      title: "RERA & Builder Disputes",
      desc: "Regulatory compliance, delayed possession, and consumer protection.",
      icon: Scale,
    },
    {
      title: "Family & Matrimonial Law",
      desc: "Divorce, custody, maintenance, and settlement proceedings.",
      icon: Users,
    },
    {
      title: "Cyber Crime & Fraud",
      desc: "Legal action for digital frauds, impersonation, and cyber offences.",
      icon: ShieldCheck,
    },
    {
      title: "Property Disputes & Recovery",
      desc: "Civil litigation, injunctions, and recovery suits.",
      icon: Gavel,
    },
  ];
  return (
    <section
      id="services"
      className="relative bg-white py-24 max-sm:py-16 overflow-hidden"
    >
      {/* Background Accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-12 max-w-3xl text-center mx-auto">
          <span className="inline-block mb-3 text-xs tracking-widest uppercase text-[#0B2545]/70">
            Practice Areas
          </span>

          <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
            Areas of Legal Practice
          </h2>

          <p className="mt-5 text-gray-600 text-lg md:text-xl leading-relaxed">
            Our firm represents individuals, families, and institutions across a
            broad spectrum of civil and criminal matters with clarity, strategy,
            and discretion.
          </p>

          <div className="mt-6 h-[2px] w-24 mx-auto bg-[#F4C430]" />
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 md:grid-cols-2">
          {services.map((item, index) => (
            <div
              key={index}
              className="group relative flex gap-6 rounded-xl border border-[#0B2545]/10 bg-white/5 backdrop-blur-md p-6 transition-all duration-300 hover:shadow-lg hover:bg-[#F4C430]/10 hover:border-[#F4C430]/30"
            >
              {/* Index Column */}
              <div className="flex flex-col items-center">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F4C430]/20 text-[#F4C430] font-semibold">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <span className="hidden sm:block h-full w-[1px] bg-[#0B2545]/10" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h3 className="font-heading text-base sm:text-lg font-semibold text-[#0B2545]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.desc}
                </p>

                <span className="mt-3 inline-block text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#0B2545]/70 group-hover:text-[#0B2545]">
                  View Details →
                </span>
              </div>

              {/* Subtle Hover Overlay */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-[#F4C430]/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================
   NRI SERVICES
========================= */
function NRISection() {
  return (
    <section
      id="nri"
      className="relative overflow-hidden bg-[#0B2545] py-24 max-sm:py-10 text-white"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-full w-1 bg-[#F4C430]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(244,196,48,0.12),transparent_45%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div>
            <span className="inline-block mb-4 text-xs tracking-widest uppercase text-[#F4C430]/90">
              International Legal Assistance
            </span>

            <h2 className="font-heading text-3xl md:text-4xl  font-semibold leading-tight">
              Dedicated NRI Legal Services
            </h2>

            <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-white/80">
              We provide structured, end-to-end legal support for Non-Resident
              Indians, ensuring effective representation in India without the
              need for repeated travel.
            </p>

            <div className="mt-5 h-[2px] w-24 bg-[#F4C430]" />

            {/* Service Points */}
            <div className="mt-8 max-sm:mt-6 grid gap-4 sm:grid-cols-2">
              {[
                "Property & Asset Protection",
                "Power of Attorney & Documentation",
                "Family & Inheritance Disputes",
                "Court Representation in Absence",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white/90"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button className="group rounded-full bg-[#F4C430] px-8 py-6 text-sm font-medium text-black shadow-lg hover:bg-[#e0b020]">
                Contact NRI Desk
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative flex justify-center">
            <div className="relative flex h-80 w-80 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
              <Globe className="h-32 w-32 text-white/40" />

              {/* Inner Ring */}
              <div className="absolute inset-6 rounded-full border border-[#F4C430]/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamPreview() {
  const team = [
    {
      name: "Adv. Rajiv Sharma",
      role: "Senior Advocate – Property & Civil Law",
      image: "/user1.jpeg",
      initial: "R",
    },
    {
      name: "Adv. Neha Verma",
      role: "Family Law & Matrimonial Disputes",
      image: "/user2.jpeg",
      initial: "N",
    },
    {
      name: "Adv. Amanpreet Singh",
      role: "Criminal Defense & Bail Matters",
      image: "/user3.jpeg",
      initial: "A",
    },
  ];

  return (
    <section id="team" className="bg-white py-10 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-14 max-sm:mb-10 max-w-3xl mx-auto text-center">
          <span className="text-xs tracking-widest uppercase text-[#0B2545]/70">
            Our Legal Team
          </span>

          <h2 className="mt-4 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
            Experienced Advocates You Can Trust
          </h2>

          <p className="mt-6 text-gray-600 leading-relaxed">
            Our team consists of experienced advocates with deep courtroom
            exposure and subject-matter expertise across civil, criminal,
            family, and NRI legal matters.
          </p>
          <div className="mt-5 h-[2px] w-24 bg-[#F4C430] mx-auto" />
        </div>

        {/* Team List */}
        <div className="grid gap-6 md:grid-cols-3">
          {team.map((member) => (
            <div
              key={member.name}
              className="
              group relative overflow-hidden rounded-xl
              border border-[#0B2545]/10 bg-gray-50
              transition-all duration-300
              hover:bg-white hover:shadow-[0_20px_40px_rgba(11,37,69,0.12)]
            "
            >
              <div className="absolute inset-x-0 top-0 h-[3px] bg-[#F4C430] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Image / Initial */}
              <div className="relative mx-auto mt-8 h-32 w-32 overflow-hidden rounded-full border border-[#0B2545]/20 bg-white shadow-sm">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-heading text-3xl font-semibold text-[#0B2545]">
                    {member.initial}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="px-8 pb-8 pt-6 text-center">
                <h3 className="font-heading text-lg font-semibold text-[#0B2545]">
                  {member.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {member.role}
                </p>

                {/* Divider */}
                <div className="mx-auto mt-6 h-[1px] w-12 bg-[#0B2545]/20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ConsultationCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0B2545] py-24 max-sm:py-10 text-white"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-full w-1 bg-[#F4C430]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(244,196,48,0.12),transparent_45%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* LEFT VISUAL */}
          <div className="flex justify-center ">
            <div className="relative h-80 w-80 rounded-full border border-white/20 bg-white/5 backdrop-blur-md flex items-center justify-center">
              <svg
                className="h-32 w-32 text-[#F4C430]/40"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 14h-2v-2h2v2zm0-4h-2V7h2v5z" />
              </svg>

              {/* Inner Ring */}
              <div className="absolute inset-6 rounded-full border border-[#F4C430]/30 animate-pulse" />
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="flex flex-col justify-center text-center lg:text-left">
            <span className="inline-block mb-4 text-xs tracking-widest uppercase text-[#F4C430]/90">
              Confidential Legal Support
            </span>

            <h2 className="font-heading text-3xl md:text-4xl font-semibold leading-tight">
              Book a Confidential Legal Consultation
            </h2>

            <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-white/80">
              We provide an initial consultation to understand your legal
              concern and guide you on the appropriate course of action. This is
              a safe and confidential space — not legal solicitation or advice.
            </p>

            <div className="mt-5 h-[2px] max-lg:mx-auto w-24 bg-[#F4C430]" />

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start items-center gap-6 max-md:gap-4">
              <Button className="group rounded-full bg-[#F4C430] px-8 py-6 text-base font-medium text-black shadow-lg hover:bg-[#e0b020]">
                Book Free 30-Min Consultation
              </Button>
              <Button className="group relative rounded-full border border-white/30 px-8 py-6 text-base font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#0B2545]">
                Submit a Legal Grievance
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Offices() {
  const locations = [
    "Chandigarh",
    "Punjab",
    "Haryana",
    "Himachal Pradesh",
    "Delhi",
    "Uttarakhand",
  ];

  return (
    <section className="relative bg-white py-24 max-sm:py-16 overflow-hidden">
      {/* Background Accents */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        {/* Header */}
        <span className="text-xs tracking-widest uppercase text-[#0B2545]/70">
          Our Presence
        </span>

        <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
          Serving Across North India
        </h2>

        <p className="mt-5 max-w-3xl mx-auto text-gray-600 text-lg md:text-xl leading-relaxed">
          We actively represent clients before courts and authorities across
          multiple jurisdictions, ensuring strong local insight and procedural
          efficiency.
        </p>

        <div className="mt-6 h-[2px] w-24 mx-auto bg-[#F4C430]" />

        {/* Locations Grid */}
        <div className="mt-12 max-sm:mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-sm:gap-4 justify-center">
          {locations.map((loc) => (
            <div
              key={loc}
              className="relative flex flex-col items-center justify-center rounded-xl border border-[#0B2545]/10 bg-white/5 backdrop-blur-md px-6 py-6 text-center text-[#0B2545] font-medium shadow-sm transition-all duration-300 hover:shadow-lg hover:bg-[#F4C430]/10 hover:border-[#F4C430]/40"
            >
              {/* Optional Location Icon */}
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F4C430]/20 text-[#F4C430] text-lg font-semibold">
                {loc[0]}
              </div>

              <span className="text-sm md:text-base font-semibold">{loc}</span>

              {/* Subtle hover overlay */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-[#F4C430]/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================
   MAIN PAGE
========================= */
export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <WhyChooseUs />
      <Services />
      <NRISection />
      <TeamPreview />
      <ConsultationCTA />
      <Offices />
    </>
  );
}
