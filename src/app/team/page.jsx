"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import CTASection from "@/components/about/CTASection";

const team = [
  {
    name: "Adv. Rajiv Sharma",
    role: "Senior Advocate – Property & Civil Law",
    image: "/user1.jpeg",
    initial: "R",
    expertise: ["Corporate Law", "Civil Litigation", "Advisory"],
  },
  {
    name: "Adv. Neha Verma",
    role: "Family Law & Matrimonial Disputes",
    image: "/user2.jpeg",
    initial: "N",
    expertise: ["Family Law", "Divorce", "Custody"],
  },
  {
    name: "Adv. Amanpreet Singh",
    role: "Criminal Defense & Bail Matters",
    image: "/user3.jpeg",
    initial: "A",
    expertise: ["Criminal Defense", "Bail", "White-Collar Crime"],
  },
];

export default function TeamPage() {
  return (
    <>
      {/* Team Hero Header */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white ">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/team-bg.jpg"
            alt="Meet Our Legal Experts"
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
              Our Legal Team
            </span>

            {/* Heading */}
            <h1 className="mt-6 font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight">
              Advocates Committed to{" "}
              <span className="text-[#F4C430]">Justice & Excellence</span>
            </h1>

            {/* Trust Tag */}
            <p className="mt-5 text-xs uppercase tracking-widest text-white/60">
              Experienced · Strategic · Client-Focused
            </p>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
              Our team brings deep legal expertise, courtroom experience, and
              professional integrity to every case we handle — delivering
              clarity, confidence, and results.
            </p>

            {/* Accent Divider */}
            <div className="mt-10 h-[2px] w-28 bg-[#F4C430]" />
          </div>
        </div>
      </section>

      <section className="bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto px-6 py-16 ">
          {/* Team Grid */}
          <div className="grid gap-12 gap-y-20 sm:grid-cols-2 lg:grid-cols-3 mt-24">
            {team.map((member) => (
              <div key={member.name} className="relative group">
                {/* Profile Image Elevated */}
                <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg bg-white z-20">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full font-heading text-3xl font-bold text-[#0B2545] bg-gray-200">
                      {member.initial}
                    </div>
                  )}
                </div>

                {/* Card */}
                <Card
                  className="
                  relative border border-gray-200 shadow-sm rounded-xl 
                  transition-all duration-300 
                  pt-16
                  group-hover:pt-24
                "
                >
                  {/* Gradient Top Accent */}
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#F4C430] to-[#FFB800] rounded-t-xl z-10" />

                  <CardContent className="flex flex-col items-center text-center px-6 pb-6">
                    {/* Name & Role */}
                    <h3 className="mt-2 font-heading text-lg font-semibold text-[#0B2545]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">{member.role}</p>

                    {/* Expertise Tags */}
                    <div className="flex flex-wrap gap-2 mt-3 justify-center">
                      {member.expertise.map((tag) => (
                        <Badge
                          key={tag}
                          className="bg-[#F4C430]/20 text-[#0B2545] border-none"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    {/* Hover Overlay Info */}
                    <div className="absolute top-20 left-0 w-full h-[calc(100%-4rem)] bg-[#0B2545]/95 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white px-4 group-hover:py-6 text-center rounded-xl z-40">
                      <p className="text-sm mb-3 px-2">
                        {member.role} with years of expertise delivering
                        strategic and result-oriented legal solutions.
                      </p>
                      <Badge className="bg-[#F4C430]/20 text-white border-none">
                        Advocate
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="relative overflow-hidden bg-[#F9FAFB] py-20 sm:py-28">
        {/* Background Accents */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[120%] -translate-x-1/2 rounded-full bg-[#0B2545]/5 blur-[140px]" />
          <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#0B2545]/70">
              <span className="h-[1px] w-12 bg-[#F4C430]" />
              Client Testimonials
            </span>

            <h3 className="mt-6 font-heading text-2xl md:text-3xl font-semibold text-[#0B2545]">
              Trusted by Clients Across Practice Areas
            </h3>

            <p className="mt-5 text-gray-600 leading-relaxed">
              Our clients value professional integrity, clear communication, and
              dependable legal representation delivered with precision and care.
            </p>

            <div className="mt-6 h-[2px] w-24 mx-auto bg-[#F4C430]" />
          </div>

          {/* Testimonials Grid */}
          <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                text: "The legal team provided clear, strategic guidance during our company incorporation process. Their professionalism and attention to detail were exceptional.",
                name: "Corporate Client",
                role: "Business Owner",
              },
              {
                text: "Professional, responsive, and highly knowledgeable. They handled a sensitive family matter with discretion and consistent updates throughout.",
                name: "Individual Client",
                role: "Entrepreneur",
              },
              {
                text: "Transparent, efficient, and reliable legal advice. Their expertise helped us resolve complex compliance matters smoothly.",
                name: "Startup Client",
                role: "Founder",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="
            group relative flex flex-col justify-between
            rounded-3xl border border-[#0B2545]/10
            bg-white/70 backdrop-blur
            p-8 sm:p-10
            shadow-[0_15px_40px_rgba(11,37,69,0.08)]
            transition-all duration-500
            hover:-translate-y-3 hover:shadow-[0_30px_70px_rgba(11,37,69,0.15)]
          "
              >
                {/* Quote Mark */}
                <div className="text-5xl font-heading text-[#F4C430]/60">“</div>

                {/* Testimonial Text */}
                <p className="text-sm sm:text-base leading-relaxed text-gray-700">
                  {testimonial.text}
                </p>

                {/* Divider */}
                <div className="my-3 h-px w-12 bg-[#F4C430]/40" />

                {/* Client Info */}
                <div>
                  <span className="block font-semibold text-[#0B2545]">
                    {testimonial.name}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-[#0B2545]/60">
                    {testimonial.role}
                  </span>
                </div>

                {/* Hover Accent */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#F4C430]/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
