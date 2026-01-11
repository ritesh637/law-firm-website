"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  return (
    <div className="group fixed bottom-6 right-6 z-50">
      {/* Tooltip */}
      <span
        className="absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap
        rounded-full bg-white px-4 py-2 text-xs font-medium text-gray-700
        shadow-md opacity-0 translate-x-2 transition-all duration-300
        group-hover:opacity-100 group-hover:translate-x-0"
      >
        Chat on WhatsApp
      </span>

      {/* Button */}
      <Link
        href="https://wa.me/919999999999"
        target="_blank"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center
        rounded-full bg-[#1FAF5A] text-white shadow-xl
        transition-all duration-300 hover:scale-105"
      >
        {/* Halo ring */}
        <span className="absolute inset-0 rounded-full bg-[#1FAF5A]/30 blur-md" />

        {/* Icon */}
        <MessageCircle className="relative h-6 w-6" />
      </Link>
    </div>
  );
};

export default WhatsAppButton;
