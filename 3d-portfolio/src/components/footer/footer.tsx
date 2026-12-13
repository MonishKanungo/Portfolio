"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import SocialMediaButtons from "../social/social-media-icons";
import { config } from "@/data/config";

function CopyrightYear() {
  const year = new Date().getFullYear();
  return <>{year}</>;
}

function Footer() {
  return (
    <footer className="relative z-10 w-full shrink-0 border-t-2 border-[#e50914] bg-[#0d0d0d] px-5 py-12 sm:px-8 md:px-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
          <div className="space-y-3">
            <span className="font-display text-2xl sm:text-3xl tracking-[0.08em] text-[#e50914]">
              THE END... OR THE BEGINNING?
            </span>
            <p className="text-sm text-[#b3b3b3] max-w-xs mx-auto md:mx-0 leading-relaxed">
              {config.author} — AI / ML Engineer specializing in Agent Harnesses, Agentic AI, and
              production RAG systems.
            </p>
            <a
              href={`mailto:${config.email}`}
              className="inline-block text-sm font-medium text-white hover:text-[#e50914] transition-colors"
            >
              {config.email}
            </a>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-lg tracking-wider text-white uppercase">
              Browse
            </h4>
            <nav className="flex flex-col gap-2 text-sm text-[#b3b3b3]">
              <Link href="/#hero" className="hover:text-[#e50914] transition-colors">
                Home
              </Link>
              <Link href="/#skills" className="hover:text-[#e50914] transition-colors">
                3D Stack
              </Link>
              <Link href="/#projects" className="hover:text-[#e50914] transition-colors">
                Top Projects
              </Link>
              <Link href="/#experience" className="hover:text-[#e50914] transition-colors">
                Experience
              </Link>
              <Link href="/#expertise" className="hover:text-[#e50914] transition-colors">
                Expertise &amp; Agent Harnesses
              </Link>
            </nav>
          </div>

          <div className="space-y-3">
            <h4 className="font-display text-lg tracking-wider text-white uppercase">
              Connect
            </h4>
            <div className="flex justify-center md:justify-start">
              <SocialMediaButtons />
            </div>
          </div>
        </div>

        <div className="border-t border-[#333333] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#757575]">
          <p>
            ©{" "}
            <Suspense fallback={null}>
              <CopyrightYear />
            </Suspense>{" "}
            {config.author}. All rights reserved.
          </p>
          <p>Netflix-inspired 3D AI Portfolio</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
