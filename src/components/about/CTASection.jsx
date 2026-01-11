import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden bg-[#0B2545]">
      {/* Subtle Background Accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-96 w-[120%] -translate-x-1/2 bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 py-16 sm:py-20 text-center text-white">
        {/* Eyebrow */}
        <span className="inline-block text-xs tracking-widest uppercase text-white/70">
          Professional Legal Consultation
        </span>

        {/* Heading */}
        <h2 className="mt-4 font-heading text-3xl md:text-4xl font-semibold leading-tight">
          Trusted Legal Guidance <br className="hidden sm:block" />
          Rooted in Ethics & Experience
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-white/80">
          Our firm provides lawful, structured, and ethical legal consultation
          tailored to your specific circumstances — delivered with clarity,
          discretion, and professional accountability.
        </p>

        {/* CTA Actions */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            className="
              rounded-full bg-[#F4C430] px-10 py-6 text-sm font-medium text-black
              shadow-lg hover:bg-[#e0b020]
            "
          >
            <Link href="/contact">Request Consultation</Link>
          </Button>

          <Link
            href="/practice-areas"
            className="text-sm font-medium text-white/80 underline-offset-4 hover:underline hover:text-white"
          >
            View Practice Areas
          </Link>
        </div>

        {/* Compliance Note */}
        <p className="mx-auto mt-8 max-w-xl text-xs leading-relaxed text-white/60">
          *Consultations are provided in compliance with applicable legal and
          professional conduct regulations.
        </p>
      </div>
    </section>
  );
}
