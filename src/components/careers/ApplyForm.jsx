"use client";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { DialogHeader, DialogTitle } from "../ui/dialog";

const ApplyForm = () => {
  const [resume, setResume] = useState(null);

  return (
    <div className="bg-white">
      {/* Header */}
      <DialogHeader className="border-b px-6 py-5">
        <DialogTitle className="font-heading text-xl text-[#0B2545]">
          Apply for this Position
        </DialogTitle>
        <p className="mt-1 text-sm text-gray-600">
          Submit your details and resume. Our team will get back to you.
        </p>
      </DialogHeader>

      {/* Form */}
      <form className="space-y-7 px-6 py-6 h-[70vh] overflow-y-auto">
        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#0B2545]">
              Full Name
            </label>
            <Input
              placeholder="Your full name"
              required
              className="h-12 rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#0B2545]">
              Email Address
            </label>
            <Input
              type="email"
              placeholder="you@example.com"
              required
              className="h-12 rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#0B2545]">
              Phone Number
            </label>
            <Input
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              required
              className="h-12 rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-[#0B2545]">
              Years of Experience
            </label>
            <Input placeholder="e.g. 2 Years" className="h-12 rounded-lg" />
          </div>
        </div>

        {/* Resume Upload */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-[#0B2545]">
            Upload Resume
          </label>

          {/* Upload Area */}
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

        {/* Message */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-[#0B2545]">
            Cover Message <span className="text-gray-400">(Optional)</span>
          </label>
          <Textarea
            placeholder="Briefly tell us why you are a good fit"
            rows={4}
            className="rounded-lg resize-none"
          />
        </div>

        {/* Submit */}
        <Button
          type="submit"
          className="
            h-12 w-full rounded-full
            bg-[#0B2545]
            text-white
            transition-all
            hover:bg-[#0B2545]/90
            hover:shadow-lg
          "
        >
          Submit Application
        </Button>
      </form>
    </div>
  );
};

export default ApplyForm;
