"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import NetflixRowsSection from "@/components/sections/netflix-rows";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";

function MainPage() {
  return (
    <SmoothScroll>
      <AnimatedBackground />
      <main className={cn("bg-transparent text-white canvas-overlay-mode")}>
        <HeroSection />
        <SkillsSection />
        <NetflixRowsSection />
        <ContactSection />
      </main>
    </SmoothScroll>
  );
}

export default MainPage;
