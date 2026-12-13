"use client";

import React from "react";

export default function CareerWrappedRow() {
  return (
    <div id="research" className="scroll-mt-20 px-4 sm:px-8 md:px-14 pointer-events-auto">
      <div className="mb-6 flex items-center gap-3">
        <span className="h-5 w-1 rounded-full bg-[#c6ff3d]" />
        <h2 className="font-display text-2xl sm:text-3xl tracking-[0.04em] text-white">
          Career Wrapped · The Receipts
        </h2>
      </div>

      <div className="mx-auto w-full max-w-[460px] pointer-events-auto">
        <div className="relative w-full h-[min(82dvh,780px)] min-h-[520px] rounded-[30px] overflow-hidden border border-white/15 bg-[#07010f] shadow-[0_25px_70px_rgba(0,0,0,0.85)] pointer-events-auto">
          <iframe
            id="career-wrapped-iframe"
            src="/career-wrapped.html"
            title="Monish Kanungo Career Wrapped"
            className="w-full h-full border-0 pointer-events-auto"
            allow="autoplay"
          />
        </div>
      </div>
    </div>
  );
}
