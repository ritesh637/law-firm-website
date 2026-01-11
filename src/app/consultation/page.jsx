"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Clock, FileText, ShieldCheck, Users } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const GrievanceConsultationPage = () => {
  const [resume, setResume] = useState(null);

  return (
    <main className="bg-white">
      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/consultation-bg.webp"
            alt="Grievance and legal consultation"
            className="h-full w-full object-cover"
          />

          {/* Layered overlays for premium effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545]/95 via-[#0B2545]/85 to-[#0B2545]/70" />
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Content */}
        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 text-center lg:text-left">
          <div className="max-w-3xl lg:max-w-2xl">
            {/* Section Label */}
            <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-white/70">
              <span className="h-[1px] w-12 bg-[#F4C430]" />
              Legal Assistance
            </span>

            {/* Heading */}
            <h1 className="mt-6 font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight">
              Grievance Redressal & <br />
              <span className="text-[#F4C430]">Legal Consultation</span>
            </h1>

            {/* Trust Tag */}
            <p className="mt-5 text-xs uppercase tracking-widest text-white/60">
              Confidential · Transparent · Remote-Friendly
            </p>

            {/* Description */}
            <p className="mt-7 text-base sm:text-lg leading-relaxed text-white/80">
              We provide structured grievance redressal and confidential legal
              consultation for individuals, NRIs, and businesses—ensuring
              clarity, accountability, and timely legal guidance handled
              professionally from India.
            </p>

            {/* Accent Divider */}
            <div className="mt-12 h-[2px] w-28 bg-[#F4C430] mx-auto lg:mx-0" />
          </div>
        </div>
      </section>

      {/* ================= WHY US ================= */}
      <section className="relative py-20 bg-[#F9FAFB] overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          {/* Section Header */}
          <div className="mb-14 max-w-3xl mx-auto">
            <span className="inline-block text-xs uppercase tracking-[0.25em] text-[#0B2545]/70">
              Why Choose Us
            </span>

            <h2 className="mt-4 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-tight">
              A Transparent & Accountable Legal Process
            </h2>

            <p className="mt-5 text-gray-600 text-base md:text-lg leading-relaxed">
              Every grievance and consultation is handled with professionalism,
              documented communication, and clear legal accountability.
            </p>

            <div className="mt-6 h-[2px] w-28 mx-auto bg-[#F4C430]" />
          </div>

          {/* Features Grid */}
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Confidential Handling",
                icon: <ShieldCheck className="h-7 w-7 text-[#0B2545]" />,
              },
              {
                title: "Senior Advocate Review",
                icon: <Users className="h-7 w-7 text-[#0B2545]" />,
              },
              {
                title: "Documented Legal Advice",
                icon: <FileText className="h-7 w-7 text-[#0B2545]" />,
              },
              {
                title: "Time-Bound Response",
                icon: <Clock className="h-7 w-7 text-[#0B2545]" />,
              },
            ].map((item, i) => (
              <div
                key={i}
                className="
        group relative flex flex-col items-center rounded-3xl border border-[#0B2545]/10 
        bg-white/90 p-8 text-center transition-all duration-500 
        hover:-translate-y-3 hover:shadow-[0_30px_60px_rgba(11,37,69,0.15)] hover:border-[#F4C430]/40
      "
              >
                {/* Animated Icon Circle */}
                <div
                  className="
        mb-5 flex h-16 w-16 items-center justify-center rounded-full 
        bg-gradient-to-tr from-[#F4C430]/20 to-[#FFB800]/20 
        shadow-lg
        transition-all duration-500 group-hover:scale-110
      "
                >
                  {item.icon}
                </div>

                {/* Feature Text */}
                <p className="font-heading text-lg font-semibold text-[#0B2545] transition-colors group-hover:text-[#F4C430]">
                  {item.title}
                </p>

                {/* Gradient Hover Overlay */}
                <div
                  className="
        absolute inset-0 rounded-3xl bg-gradient-to-br 
        from-[#F4C430]/15 to-[#FFB800]/5 opacity-0 transition-opacity 
        group-hover:opacity-100
      "
                />

                {/* Decorative Watermark Number */}
                <span
                  className="
        absolute bottom-4 right-4 text-5xl font-heading font-bold text-[#0B2545]/5 
        select-none hidden lg:block
      "
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= GRIEVANCE TYPES ================= */}
      <section className="relative bg-[#F8F9FB] py-20  overflow-hidden">
        {/* Background Accents */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-[#0B2545]/10 blur-3xl" />
          <div className="absolute -top-32 left-0 h-80 w-80 rounded-full bg-[#F4C430]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Header */}
          <div className="mb-16 max-w-3xl text-center lg:text-left">
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#0B2545]">
              Matters We Handle
            </h2>
            <p className="mt-5 text-gray-600 leading-relaxed text-base md:text-lg">
              Submit grievances or seek consultation across a wide range of
              legal domains.
            </p>
            <div className="mt-6 h-[2px] w-28 bg-[#F4C430] mx-auto lg:mx-0 rounded-full" />
          </div>

          {/* Matters Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Property & Real Estate Disputes",
              "Family & Matrimonial Issues",
              "NRI Legal Matters",
              "Corporate & Compliance Issues",
              "Civil & Criminal Litigation",
              "Legal Documentation & Notices",
            ].map((item, index) => (
              <div
                key={item}
                className="
            group relative rounded-2xl border border-[#0B2545]/10
            bg-white/80 backdrop-blur-md
            p-8 sm:p-10
            transition-all duration-300
            hover:shadow-[0_25px_55px_rgba(11,37,69,0.15)]
            hover:border-[#F4C430]/40
          "
              >
                {/* Index Watermark */}
                <span className="absolute right-5 top-5 text-5xl font-heading font-bold text-[#0B2545]/10 transition-transform duration-300 group-hover:scale-110">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon Accent */}
                <div className="mb-4 h-12 w-12 flex items-center justify-center rounded-full bg-[#F4C430]/20 text-[#0B2545] font-bold text-lg transition-all group-hover:bg-[#F4C430] group-hover:text-white">
                  {String(index + 1)}
                </div>

                {/* Matter Name */}
                <p className="relative text-lg md:text-xl font-semibold text-[#0B2545] group-hover:text-[#0B2545]/90 transition-colors">
                  {item}
                </p>

                {/* Hover Overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#F4C430]/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FORM ================= */}
      <section className="relative py-24 sm:py-28 bg-[#F9FAFB] overflow-hidden">
        {/* Subtle Background Accents */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#F4C430]/10 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#0B2545]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6">
          {/* Section Header */}
          <div className="mb-14 max-w-2xl text-center lg:text-left">
            <span className="inline-block text-xs uppercase tracking-widest text-[#0B2545]/70">
              Submit Your Request
            </span>

            <h2 className="mt-4 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545] leading-snug">
              Grievance or Legal Consultation
            </h2>

            <p className="mt-5 text-gray-600 leading-relaxed">
              Provide accurate details so our legal team can assess and respond
              efficiently.
            </p>

            <div className="mt-6 h-[2px] w-28 bg-[#F4C430] mx-auto lg:mx-0" />
          </div>

          {/* Form Card */}
          <form className="relative grid gap-8 rounded-3xl border border-[#0B2545]/10 bg-white p-8 sm:p-12 shadow-[0_30px_80px_rgba(11,37,69,0.12)]">
            {/* Grid Inputs */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex flex-col">
                <label className="text-sm font-medium text-[#0B2545] mb-1">
                  Full Name
                </label>
                <Input
                  placeholder="John Doe"
                  className="h-12 rounded-lg border-gray-300 focus:border-[#F4C430] focus:ring-1 focus:ring-[#F4C430]"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-[#0B2545] mb-1">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  className="h-12 rounded-lg border-gray-300 focus:border-[#F4C430] focus:ring-1 focus:ring-[#F4C430]"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-[#0B2545] mb-1">
                  Phone Number
                </label>
                <Input
                  placeholder="+91 XXXXX XXXXX"
                  className="h-12 rounded-lg border-gray-300 focus:border-[#F4C430] focus:ring-1 focus:ring-[#F4C430]"
                />
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-[#0B2545] mb-1">
                  Subject / Matter Type
                </label>
                <Input
                  placeholder="Property, Family, Corporate, etc."
                  className="h-12 rounded-lg border-gray-300 focus:border-[#F4C430] focus:ring-1 focus:ring-[#F4C430]"
                />
              </div>
            </div>

            {/* Description / Textarea */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-[#0B2545] mb-1">
                Describe Your Grievance or Consultation Requirement
              </label>
              <Textarea
                rows={5}
                placeholder="Provide a brief summary..."
                className="rounded-lg resize-none border-gray-300 focus:border-[#F4C430] focus:ring-1 focus:ring-[#F4C430]"
              />
            </div>

            {/* File Upload (optional) */}
            <div className="flex flex-col">
              <label className="text-sm font-medium text-[#0B2545] mb-1">
                Upload Supporting Documents{" "}
                <span className="text-gray-400">(Optional)</span>
              </label>
              {!resume && (
                <div
                  className="
                              relative flex flex-col items-center justify-center
                              min-h-[140px]
                              rounded-xl border-2 border-dashed border-[#0B2545]/20
                              bg-[#F9FAFB]
                              text-center
                              transition-all
                              hover:border-[#F4C430]
                              hover:bg-[#F4C430]/5
                            "
                >
                  <Input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    onChange={(e) => setResume(e.target.files[0])}
                  />

                  <span className="text-sm font-medium text-[#0B2545]">
                    Click to upload or drag & drop
                  </span>
                  <span className="mt-1 text-xs text-gray-500">
                    PDF, DOC, DOCX (Max 5MB)
                  </span>
                </div>
              )}

              {/* Selected File */}
              {resume && (
                <div className="flex items-center justify-between rounded-xl border border-[#0B2545]/20 bg-[#F9FAFB] px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-[#0B2545]">
                      {resume.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {(resume.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setResume(null)}
                    className="text-sm font-medium text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Free 30-Min Video Consultation */}
            <div className="p-6 rounded-xl bg-[#F4C430]/10 border border-[#F4C430]/20 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div>
                <h3 className="text-[#0B2545] font-heading font-semibold text-lg">
                  Book a Free 30-Minute Video Consultation
                </h3>
                <p className="text-sm text-gray-700 mt-1">
                  Schedule a session with our legal experts for preliminary
                  guidance.
                </p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <button className="mt-3 sm:mt-0 rounded-full bg-[#F4C430] px-6 py-3 text-sm font-medium text-black hover:bg-[#e0b020] transition-colors shadow-md">
                    Book Now
                  </button>
                </DialogTrigger>

                <DialogContent className="sm:max-w-3xl h-[90vh] overflow-y-auto">
                  <DialogHeader className="text-center flex flex-col items-center gap-3">
                    <span className="text-xs uppercase tracking-widest text-[#0B2545]/70">
                      Complimentary Consultation
                    </span>
                    <DialogTitle className="font-heading text-3xl md:text-4xl text-center font-semibold text-[#0B2545] leading-tight">
                      Book Your Free{" "}
                      <span className="text-[#F4C430]">
                        30-Minute Video Consultation
                      </span>
                    </DialogTitle>
                    <p className=" text-gray-600 leading-relaxed text-center">
                      Discuss your legal concerns with our experienced lawyers
                      via a secure video call. Get personalized guidance and
                      clarity within 30 minutes at no cost.
                    </p>
                    <div className="h-[2px] w-28 bg-[#F4C430] mx-auto" />
                  </DialogHeader>

                  {/* Booking Form */}
                  <form className="relative z-10 grid gap-6   mt-6">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <Input
                        placeholder="Full Name"
                        className="h-12 rounded-lg"
                      />
                      <Input
                        type="email"
                        placeholder="Email Address"
                        className="h-12 rounded-lg"
                      />
                      <Input
                        type="tel"
                        placeholder="Phone Number"
                        className="h-12 rounded-lg"
                      />
                      <Input
                        type="datetime-local"
                        placeholder="Preferred Date & Time"
                        className="h-12 rounded-lg"
                      />
                    </div>

                    <Textarea
                      rows={4}
                      placeholder="Briefly describe your concern (optional)"
                      className="rounded-lg resize-none"
                    />

                    <Button
                      type="submit"
                      className="h-12 rounded-full bg-[#0B2545] text-white hover:shadow-xl transition-all"
                    >
                      Book My Free Consultation
                    </Button>

                    <p className="text-xs text-gray-500 text-center mt-3">
                      Your consultation is secure, private, and completely free
                      for 30 minutes.
                    </p>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="h-12 w-full rounded-full bg-[#0B2545] text-white hover:shadow-xl mt-4"
            >
              Submit Request
            </Button>

            {/* Confidential Note */}
            <p className="text-xs text-gray-500 text-center mt-3">
              All submissions are treated as strictly confidential.
            </p>
          </form>
        </div>
      </section>

      {/* ================= TRUST CTA ================= */}
      <section className="bg-[#0B2545] py-14">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="text-sm uppercase tracking-widest text-[#F4C430]">
            Ethical · Confidential · Accountable
          </p>
          <p className="mt-3 text-white text-base">
            Your concerns deserve structured legal attention — handled by
            experienced professionals.
          </p>
        </div>
      </section>
    </main>
  );
};

export default GrievanceConsultationPage;
