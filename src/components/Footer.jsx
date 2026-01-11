"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import Link from "next/link";
import React from "react";

const Footer = () => {
  const footerLinks = [
    { label: "Practice Areas", href: "/services" },
    { label: "NRI Services", href: "/nri" },
    { label: "Our Team", href: "/team" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <footer id="footer" className="relative bg-[#081C33] text-gray-300">
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 h-px w-full bg-[#F4C430]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* MAIN CONTENT */}
      <div className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-14 md:grid-cols-4">
          {/* BRAND */}
          <div>
            <h3 className="font-heading text-2xl font-semibold text-white">
              LexTrust Law
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400 font-body">
              A full-service law firm providing strategic, compliant, and
              confidential legal representation across India and international
              jurisdictions.
            </p>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="mb-5 font-heading text-sm tracking-widest uppercase text-[#F4C430]">
              Contact
            </h4>

            <ul className="space-y-4 text-sm font-body">
              <li className="flex items-start gap-3">
                <Phone size={16} className="mt-1 text-[#F4C430]/80" />
                <span>+91 XXXXX XXXXX</span>
              </li>

              <li className="flex items-start gap-3">
                <Mail size={16} className="mt-1 text-[#F4C430]/80" />
                <span>contact@lextrustlaw.com</span>
              </li>

              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-[#F4C430]/80" />
                <span>
                  Chandigarh <br />
                  Punjab • Haryana • Himachal Pradesh
                </span>
              </li>
            </ul>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="mb-5 font-heading text-sm tracking-widest uppercase text-[#F4C430]">
              Quick Links
            </h4>

            <ul className="space-y-3 text-sm font-body">
              {footerLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="transition hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* DISCLAIMER */}
          <div>
            <h4 className="mb-5 font-heading text-sm tracking-widest uppercase text-[#F4C430]">
              Legal Disclaimer
            </h4>

            <p className="text-sm leading-relaxed text-gray-400 font-body">
              As per the Bar Council of India rules, LexTrust Law does not
              solicit work or advertise. This website is for informational
              purposes only and does not constitute legal advice or create a
              lawyer-client relationship.
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-gray-400 font-body">
            © {new Date().getFullYear()} LexTrust Law. All rights reserved.
          </p>

          <p className="text-xs tracking-wide text-gray-400 font-body">
            Trust • Confidentiality • Compliance
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
