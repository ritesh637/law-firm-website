"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Years of Practice", value: 15, suffix: "+" },
  { label: "Cases Handled", value: 3500, suffix: "+" },
  { label: "Client Satisfaction", value: 98, suffix: "%" },
];

/* Smooth counter using requestAnimationFrame */
function Counter({ value, suffix }) {
  const [display, setDisplay] = useState(0);
  const startRef = useRef(null);
  const duration = 2000; // ms

  useEffect(() => {
    const animate = (timestamp) => {
      if (!startRef.current) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / duration, 1);

      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.floor(eased * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function ExperienceStats() {
  return (
    <section className="relative bg-gray-50 py-16 sm:py-24">
      {/* subtle divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-[#0B2545]/10" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-14 max-w-3xl">
          <span className="text-xs tracking-widest uppercase text-[#0B2545]/70">
            Experience & Credibility
          </span>

          <h2 className="mt-3 font-heading text-3xl md:text-4xl font-semibold text-[#0B2545]">
            Legal Experience Backed by Results
          </h2>

          <p className="mt-4 text-gray-600 leading-relaxed">
            Our numbers reflect disciplined practice, courtroom exposure, and
            long-standing client trust across jurisdictions.
          </p>
        </div>

        {/* Stats */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((item) => (
            <div
              key={item.label}
              className="
                relative overflow-hidden rounded-2xl bg-white p-10
                border border-[#0B2545]/10
                shadow-[0_15px_35px_rgba(11,37,69,0.08)]
              "
            >
              {/* Left accent */}
              <div className="absolute left-0 top-0 h-full w-[3px] bg-[#F4C430]" />

              {/* Content */}
              <div className="pl-4">
                <div className="font-heading text-4xl md:text-5xl font-semibold text-[#0B2545]">
                  <Counter value={item.value} suffix={item.suffix} />
                </div>

                <div className="mt-4 h-[1px] w-12 bg-[#0B2545]/20" />

                <p className="mt-4 text-sm uppercase tracking-widest text-gray-600">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
