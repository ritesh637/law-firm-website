"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
  return (
    <main>
      {/* HERO — MATCHING SERVICES PAGE */}
      <section className="relative overflow-hidden bg-[#0B2545] text-white">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/contact-bg.jpg"
            alt="Contact LexTrust Law for professional legal consultation and representation"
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
              Contact Us
            </span>

            {/* Heading */}
            <h1 className="mt-6 font-heading text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-semibold leading-tight">
              Speak Directly With Our{" "}
              <span className="text-[#F4C430]">Legal Experts</span>
            </h1>

            {/* Availability / Trust Tag */}
            <p className="mt-5 text-xs uppercase tracking-widest text-white/60">
              Confidential · Professional · Client-Focused
            </p>

            {/* Description */}
            <p className="mt-7 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80">
              Whether you require legal advice, strategic consultation, or court
              representation, our team is available to assist you with
              discretion, clarity, and professional integrity.
            </p>

            {/* Accent Divider */}
            <div className="mt-10 h-[2px] w-28 bg-[#F4C430]" />
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="bg-white py-16 ">
        <div className="mx-auto max-w-6xl px-6 grid gap-20 md:grid-cols-12 items-start">
          {/* LEFT — STICKY CONTACT INFO */}
          <div className="md:col-span-4">
            <div className="space-y-10">
              {/* Section Identity */}
              <div>
                <span className="text-xs tracking-widest uppercase text-[#0B2545]/60">
                  Reach Us
                </span>

                <h3 className="mt-4 font-heading text-2xl md:text-3xl font-semibold text-[#0B2545] leading-snug">
                  Office & Communication
                </h3>

                <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                  Our legal team is available for professional consultation,
                  case assessment, and advisory support during working hours.
                </p>

                <div className="mt-6 h-[2px] w-16 bg-[#F4C430]" />
              </div>

              {/* Info Cards */}
              <div className="space-y-6">
                <Card className="relative rounded-2xl border border-[#0B2545]/10 p-6">
                  <span className="absolute left-0 top-6 h-10 w-[3px] bg-[#F4C430]" />
                  <div className="flex gap-4">
                    <MapPin className="h-5 w-5 text-[#F4C430] mt-1" />
                    <div>
                      <p className="font-medium text-[#0B2545]">
                        Office Address
                      </p>
                      <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                        123 Legal Street, Business District,
                        <br />
                        City, Country
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="relative rounded-2xl border border-[#0B2545]/10 p-6">
                  <span className="absolute left-0 top-6 h-10 w-[3px] bg-[#F4C430]" />
                  <div className="flex gap-4">
                    <Phone className="h-5 w-5 text-[#F4C430] mt-1" />
                    <div>
                      <p className="font-medium text-[#0B2545]">Phone</p>
                      <p className="mt-1 text-sm text-gray-600">
                        +91 98765 43210
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Mon – Fri, 9:00 AM – 6:00 PM
                      </p>
                    </div>
                  </div>
                </Card>

                <Card className="relative rounded-2xl border border-[#0B2545]/10 p-6">
                  <span className="absolute left-0 top-6 h-10 w-[3px] bg-[#F4C430]" />
                  <div className="flex gap-4">
                    <Mail className="h-5 w-5 text-[#F4C430] mt-1" />
                    <div>
                      <p className="font-medium text-[#0B2545]">Email</p>
                      <p className="mt-1 text-sm text-gray-600">
                        contact@yourfirm.com
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>

          {/* RIGHT — FORM WITH PREMIUM FRAME */}
          <div className="md:col-span-8">
            <div className="relative rounded-3xl border border-[#0B2545]/10 bg-gray-50/70 p-8 sm:p-12 ">
              {/* Decorative Accent */}
              <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#F4C430]/10" />

              <h3 className="font-heading text-2xl md:text-3xl font-semibold text-[#0B2545]">
                Request a Consultation
              </h3>

              <p className="mt-4 max-w-xl text-gray-600 leading-relaxed">
                Share your details and a brief overview of your legal concern.
                All communications are treated with strict confidentiality.
              </p>

              <form className="relative mt-10 flex flex-col gap-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#0B2545]/80 uppercase tracking-wide">
                      Full Name
                    </label>
                    <Input placeholder="Full Name" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#0B2545]/80 uppercase tracking-wide">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="Email Address"
                      className="h-12"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#0B2545]/80 uppercase tracking-wide">
                      Phone Number
                    </label>
                    <Input placeholder="Phone Number" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-medium text-[#0B2545]/80 uppercase tracking-wide">
                      Subject
                    </label>
                    <Input placeholder="Subject" className="h-12" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-[#0B2545]/80 uppercase tracking-wide">
                    Message
                  </label>
                  <Textarea
                    placeholder="Briefly describe your legal matter"
                    rows={6}
                    className="min-h-[160px] "
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-6">
                  <Button className="rounded-full bg-[#F4C430] px-10 py-6 text-[#0B2545] font-medium hover:bg-[#e6b91e]">
                    Submit Request
                  </Button>

                  <p className="text-xs text-gray-500">
                    Response within 24 business hours
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="bg-white py-16 ">
        <div className="mx-auto max-w-6xl px-6">
          {/* Section Divider */}
          <div className="mb-16 h-px w-full bg-gradient-to-r from-transparent via-[#0B2545]/15 to-transparent" />

          <div className="grid gap-12 md:grid-cols-12 items-center">
            {/* LEFT — LOCATION CONTENT */}
            <div className="md:col-span-4">
              <span className="text-xs tracking-widest uppercase text-[#0B2545]/60">
                Office Location
              </span>

              <h3 className="mt-4 font-heading text-2xl md:text-3xl font-semibold text-[#0B2545] leading-snug">
                Visit Our Office
              </h3>

              <div className="mt-6 h-[2px] w-16 bg-[#F4C430]" />

              <p className="mt-6 max-w-sm text-gray-600 leading-relaxed">
                Our office is centrally located for convenient access. Clients
                are advised to schedule an appointment prior to visiting for
                personalized consultation.
              </p>

              <p className="mt-4 text-sm text-gray-500">
                Professional consultations are conducted strictly by prior
                appointment to ensure confidentiality and focused legal
                attention.
              </p>
            </div>

            {/* RIGHT — MAP */}
            <div className="md:col-span-8">
              <div className="relative rounded-3xl border border-[#0B2545]/10 bg-white shadow-[0_20px_50px_rgba(11,37,69,0.12)] overflow-hidden">
                {/* Subtle Glass Overlay Frame */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/20" />

                <iframe
                  title="office-location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.05057834514!2d-74.30916385488808!3d40.69719335517572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sin!4v1767179984997!5m2!1sen!2sin"
                  className="h-72 sm:h-80 md:h-96 w-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
