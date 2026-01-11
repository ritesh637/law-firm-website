"use client";
import ApplyForm from "@/components/careers/ApplyForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import React from "react";

const CareerPage = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/careers-bg.jpg"
            alt="Careers at LexTrust Law"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/85 to-[#0B2545]/70" />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-white/70">
              <span className="h-[1px] w-12 bg-[#F4C430]" />
              Careers
            </span>

            <h1 className="mt-6 font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight">
              Build Your Legal Career With{" "}
              <span className="text-[#F4C430]">Purpose</span> & Integrity
            </h1>

            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
              Join a professional legal practice focused on ethical advocacy,
              disciplined legal research, and long-term professional growth.
            </p>

            <div className="mt-10 h-[2px] w-28 bg-[#F4C430]" />
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#F9FAFB] py-20 ">
        {/* Background Accents */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -left-32 h-[26rem] w-[26rem] rounded-full bg-[#F4C430]/10 blur-3xl" />
          <div className="absolute bottom-0 -right-32 h-[22rem] w-[22rem] rounded-full bg-[#0B2545]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            {/* LEFT CONTENT */}
            <div>
              <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#0B2545]/70">
                <span className="h-[1px] w-10 bg-[#F4C430]" />
                Careers at Our Firm
              </span>

              <h2 className="mt-6 max-w-xl font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
                A Professionally Driven
                <br />
                <span className="text-[#F4C430]">Legal Work Environment</span>
              </h2>

              <p className="mt-6 max-w-xl text-gray-600 leading-relaxed">
                We foster a disciplined, ethical, and intellectually stimulating
                environment where legal professionals grow through
                responsibility, mentorship, and exposure to real-world legal
                challenges.
              </p>

              <p className="mt-4 max-w-xl text-gray-600 leading-relaxed">
                Our work culture values integrity, structured learning, and
                respect for the legal profession—ensuring long-term career
                progression.
              </p>

              <div className="mt-8 h-[2px] w-28 bg-[#F4C430]" />
            </div>

            {/* RIGHT – CULTURE CARD */}
            <div
              className="
          group relative overflow-hidden
          rounded-3xl max-sm:rounded-xl border border-[#0B2545]/10
          bg-white/70 backdrop-blur-xl
          p-8 sm:p-10
          shadow-[0_25px_70px_rgba(11,37,69,0.10)]
          transition-all duration-500
          hover:shadow-[0_35px_90px_rgba(11,37,69,0.16)]
        "
            >
              {/* Header */}
              <div>
                <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-[#0B2545]/60">
                  <span className="h-[1px] w-10 bg-[#F4C430]" />
                  What We Value
                </span>

                <h3 className="mt-4 font-heading text-xl font-semibold text-[#0B2545]">
                  Our Core Work Principles
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600">
                  We seek individuals who align with our professional standards,
                  ethical approach, and commitment to excellence.
                </p>
              </div>

              {/* Values Grid */}
              <div className="relative mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  "Ethical & Client-First Practice",
                  "Guidance by Senior Advocates",
                  "Exposure to Complex Legal Matters",
                  "Structured Career Growth",
                  "Confidentiality & Discipline",
                  "Continuous Legal Learning",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="
                group/item relative overflow-hidden
                rounded-xl border border-[#0B2545]/15
                bg-white/80 backdrop-blur
                px-5 py-4 text-sm text-[#0B2545]
                shadow-sm
                transition-all duration-300
                hover:-translate-y-0.5
                hover:border-[#F4C430]/50
                hover:shadow-lg
              "
                  >
                    {/* Index */}
                    <span className="absolute right-3 top-2 text-[10px] font-semibold text-[#0B2545]/20">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="relative z-10">{item}</span>

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#F4C430]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover/item:opacity-100" />
                  </div>
                ))}
              </div>

              {/* Footer Statement */}
              <div className="relative mt-10 flex items-center gap-3">
                <div className="h-[1px] flex-1 bg-[#0B2545]/10" />
                <span className="text-xs uppercase tracking-widest text-[#0B2545]/60">
                  Integrity · Discipline · Growth
                </span>
                <div className="h-[1px] flex-1 bg-[#0B2545]/10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F9FAFB] py-20 ">
        {/* Background Accents */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -right-32 h-[24rem] w-[24rem] rounded-full bg-[#F4C430]/10 blur-3xl" />
          <div className="absolute bottom-0 -left-32 h-[22rem] w-[22rem] rounded-full bg-[#0B2545]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Header */}
          <div className="mb-20 max-w-3xl">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#0B2545]/70">
              <span className="h-[1px] w-10 bg-[#F4C430]" />
              Careers at Our Firm
            </span>

            <h2 className="mt-6 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
              Build Your Legal Career with
              <br className="hidden sm:block" /> Integrity & Excellence
            </h2>

            <p className="mt-6 text-gray-600 text-base md:text-lg leading-relaxed">
              We welcome dedicated legal professionals and aspiring law students
              who value ethics, accountability, and structured legal practice.
            </p>

            <div className="mt-8 h-[2px] w-28 bg-[#F4C430]" />
          </div>

          {/* Openings Grid */}
          <div className="grid gap-10 md:grid-cols-2">
            {[
              {
                title: "Legal Associate",
                type: "Full-Time",
                exp: "1–3 Years Experience",
                desc: "Involved in litigation support, drafting pleadings, legal research, client coordination, and court-related work.",
              },
              {
                title: "Legal Intern",
                type: "Internship",
                exp: "Law Students",
                desc: "Assist in research, drafting, documentation, and gain hands-on exposure to court proceedings and case preparation.",
              },
            ].map((role, index) => (
              <div
                key={index}
                className="
            group relative overflow-hidden
            rounded-xl border border-[#0B2545]/10
            bg-white/75 backdrop-blur-xl
            p-8 sm:p-10
            shadow-[0_25px_70px_rgba(11,37,69,0.10)]
            transition-all duration-500
            hover:-translate-y-2
            hover:shadow-[0_35px_90px_rgba(11,37,69,0.16)]
          "
              >
                {/* Index Watermark */}
                <div className="absolute right-6 top-6 text-5xl font-heading font-semibold text-[#0B2545]/5">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Header */}
                <div>
                  <h3 className="font-heading text-xl sm:text-2xl font-semibold text-[#0B2545]">
                    {role.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-3 text-[11px] uppercase tracking-wider text-[#0B2545]/60">
                    <span>{role.type}</span>
                    <span>•</span>
                    <span>{role.exp}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-6 text-sm sm:text-base text-gray-600 leading-relaxed max-w-md">
                  {role.desc}
                </p>

                {/* CTA */}
                <div className="mt-8 flex items-center gap-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        className="
     rounded-full border-[#0B2545]/20
      text-[#0B2545]
      cursor-pointer
      hover:border-[#F4C430]
      hover:text-[#F4C430]
      hover:bg-[#F4C430]/10
    "
                      >
                        Apply Now →
                      </Button>
                    </DialogTrigger>

                    <DialogContent className="max-w-lg rounded-2xl p-0 overflow-hidden">
                      <ApplyForm />
                    </DialogContent>
                  </Dialog>

                  <span className="h-[1px] flex-1 bg-[#0B2545]/10 group-hover:bg-[#F4C430]/40 transition-colors" />
                </div>

                {/* Hover Overlay */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#F4C430]/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F8F9FB] py-20 ">
        {/* Ambient Background Accents */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
          <div className="absolute bottom-0 left-[-10%] h-80 w-80 rounded-full bg-[#0B2545]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Header */}
          <div className="mb-20 max-w-3xl">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#0B2545]/70">
              <span className="h-[1px] w-10 bg-[#F4C430]" />
              Careers at Our Firm
            </span>

            <h2 className="mt-6 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
              Our Recruitment Process
            </h2>

            <p className="mt-6 text-base md:text-lg text-gray-600 leading-relaxed">
              We follow a structured, transparent, and merit-driven hiring
              process to ensure the highest professional standards across our
              legal practice.
            </p>

            <div className="mt-8 h-[2px] w-28 bg-[#F4C430]" />
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-[#F4C430] via-[#0B2545]/30 to-transparent md:block" />

            <div className="space-y-16">
              {[
                {
                  title: "Submit Application",
                  desc: "Share your resume and relevant legal experience through our official careers portal for initial consideration.",
                },
                {
                  title: "Profile Evaluation",
                  desc: "Our hiring team carefully reviews academic credentials, professional exposure, and practice alignment.",
                },
                {
                  title: "Interview & Assessment",
                  desc: "Shortlisted candidates participate in structured interviews and role-specific evaluations.",
                },
                {
                  title: "Final Selection",
                  desc: "Successful candidates receive an official offer followed by onboarding and documentation.",
                },
              ].map((step, index) => (
                <div
                  key={index}
                  className="group relative flex flex-col gap-6 md:flex-row"
                >
                  {/* Step Circle */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white border border-[#0B2545]/30 shadow-md transition-all duration-300 group-hover:border-[#F4C430] group-hover:shadow-[0_0_0_6px_rgba(244,196,48,0.15)]">
                    <span className="font-heading text-sm font-semibold text-[#0B2545]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Content Card */}
                  <div className="relative w-full rounded-2xl border border-[#0B2545]/10 bg-white/80 backdrop-blur-md p-8 sm:p-10 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_25px_55px_rgba(11,37,69,0.15)]">
                    {/* Accent Strip */}
                    <div className="absolute left-0 top-6 h-12 w-[3px] rounded-full bg-gradient-to-b from-[#F4C430] to-[#e0b020]" />

                    <h4 className="font-heading text-lg sm:text-xl font-semibold text-[#0B2545]">
                      {step.title}
                    </h4>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-600">
                      {step.desc}
                    </p>

                    {/* Footer Tag */}
                    <div className="mt-6">
                      <span className="text-[11px] uppercase tracking-wider text-[#0B2545]/60">
                        Professional · Transparent · Structured
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-[#0B2545] py-20 text-white text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h3 className="font-heading text-2xl md:text-3xl font-semibold">
            Ready to Take the Next Step?
          </h3>

          <p className="mt-4 text-white/80 leading-relaxed">
            Send your resume and cover letter to our recruitment team for
            consideration.
          </p>

          <div className="mt-8">
            <a
              href="mailto:careers@yourfirm.com"
              className="inline-flex items-center rounded-full bg-[#F4C430] px-10 py-4 text-sm font-medium text-[#0B2545] hover:bg-[#e0b020] transition-colors"
            >
              careers@yourfirm.com
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default CareerPage;
