"use client";

import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";

const DisclaimerModal = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("disclaimerAccepted");
    if (!accepted) setOpen(true);
  }, []);

  const accept = () => {
    localStorage.setItem("disclaimerAccepted", "true");
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="
          max-w-md rounded-3xl border border-black/10
          bg-white p-8 shadow-2xl
        "
      >
        <DialogHeader className="space-y-4">
          <DialogTitle className="font-heading text-2xl font-semibold text-[#0B2545] text-center">
            Legal Disclaimer
          </DialogTitle>

          <div className="mx-auto h-[1px] w-16 bg-[#0B2545]/30" />
        </DialogHeader>

        <div className="mt-6 space-y-4 font-body text-sm leading-relaxed text-gray-600">
          <p>
            As per the rules of the Bar Council of India, law firms are not
            permitted to solicit work or advertise.
          </p>

          <p>
            The information provided on this website is solely for general
            informational purposes and does not constitute legal advice.
          </p>

          <p>
            By accessing this website, you acknowledge that you are seeking
            information voluntarily and that there has been no form of
            solicitation or inducement by the firm.
          </p>
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            onClick={accept}
            className="
              rounded-full bg-[#0B2545]
              px-10 py-6 text-sm tracking-wide
              hover:bg-[#163a63] shadow-lg
            "
          >
            I Understand & Agree
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DisclaimerModal;
