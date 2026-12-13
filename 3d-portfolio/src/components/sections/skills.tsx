"use client";

import { useEffect, type CSSProperties } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { SKILLS } from "@/data/constants";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { cn } from "@/lib/utils";
import { useSceneStatus } from "@/lib/scene-health";

const SkillsSection = () => {
  const { disable3D, ready } = usePerfProfile();
  const sceneStatus = useSceneStatus();
  const showGrid = !ready || disable3D || sceneStatus !== "ready";

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [showGrid]);

  return (
    <SectionWrapper
      id="skills"
      className={cn(
        "relative border-t border-[#e50914]/20",
        showGrid
          ? "flex w-full min-h-screen flex-col justify-center py-20 px-4 sm:px-8"
          : "w-full min-h-[125dvh] md:min-h-[165dvh] flex flex-col justify-start pt-24 pb-24 px-4 sm:px-8 pointer-events-none"
      )}
    >
      <SectionHeader
        id="skills"
        title="3D Stack · Tap The Keys"
        className="static mb-6"
      />

      {/* Fallback grid when 3D keyboard is unavailable; sr-only when 3D keyboard is active */}
      <ul
        className={
          showGrid
            ? "mx-auto mt-10 grid w-full max-w-5xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6"
            : "sr-only"
        }
      >
        {Object.values(SKILLS).map((skill) => (
          <li
            key={skill.name}
            style={{ "--skill": skill.color } as CSSProperties}
            className={cn(
              "pointer-events-auto group relative flex flex-col items-center justify-center gap-3 overflow-hidden rounded-xl p-4",
              "border border-[#333333] bg-[#181818]/90 backdrop-blur-sm",
              "transition-all duration-300 hover:-translate-y-1 hover:border-[#e50914]"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={skill.icon}
              alt={skill.label}
              width={40}
              height={40}
              loading="lazy"
              className="relative size-9 object-contain transition-transform duration-300 group-hover:scale-110"
            />
            <span className="relative text-center text-xs font-medium text-zinc-300 group-hover:text-white">
              {skill.label}
            </span>
          </li>
        ))}
      </ul>
    </SectionWrapper>
  );
};

export default SkillsSection;
