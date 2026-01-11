"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Practice Areas", href: "/services" },
  { label: "NRI Services", href: "/nri" },
  { label: "Our Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex h-20 items-center justify-between">
            {/* LOGO */}
            <Link href={"/"}>
              <div className="flex flex-col leading-tight">
                <span className="font-heading text-2xl font-semibold tracking-tight text-[#0B2545]">
                  LexTrust
                </span>
                <span className="font-body text-[11px] tracking-[0.2em] text-gray-500 uppercase">
                  Attorneys at Law
                </span>
              </div>
            </Link>

            {/* DESKTOP NAV */}
            <nav className="hidden md:flex items-center gap-12 font-body">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="relative text-[14px] font-medium tracking-wide text-gray-700 transition
                  hover:text-[#0B2545]
                  after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#0B2545]
                  after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* DESKTOP CTA */}
            <div className="hidden md:block">
              <Link href={"/consultation"}>
                <Button className="rounded-full bg-[#0B2545] px-8 py-5 text-[13px] font-medium tracking-wide hover:bg-[#163a63] shadow-md">
                  Request Consultation
                </Button>
              </Link>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              className="md:hidden text-[#0B2545]"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </header>

      {/* OVERLAY */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setOpen(false)}
      />

      {/* MOBILE DRAWER */}
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-[85%] max-w-sm bg-white shadow-2xl
        transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Drawer Header */}
        <div className="border-b px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-heading text-xl font-semibold text-[#0B2545]">
                LexTrust Law
              </div>
              <div className="font-body text-[11px] uppercase tracking-[0.2em] text-gray-500">
                Legal Excellence
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={26} />
            </button>
          </div>
        </div>

        {/* Drawer Links */}
        <nav className="flex flex-col gap-5 px-6 py-5 font-body text-base font-medium text-gray-700">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="transition hover:text-[#0B2545]"
            >
              {item.label}
            </Link>
          ))}

          <Button className="mt-5 w-full rounded-full bg-[#0B2545] py-6 text-[13px] tracking-wide hover:bg-[#163a63] shadow-lg">
            Request Consultation
          </Button>
        </nav>
      </aside>
    </>
  );
};

export default Navbar;
