import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import { Info, Play } from "lucide-react";
import { usePreloader } from "../preloader";
import { BlurIn, BoxReveal } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";
import SectionWrapper from "../ui/section-wrapper";
import { triggerNetflixModal } from "./netflix-rows";

const Blur = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.ReactNode;
}) => (animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>);

const Box = ({
  animate,
  delay,
  children,
}: {
  animate: boolean;
  delay: number;
  children: React.JSX.Element;
}) =>
  animate ? (
    <BoxReveal delay={delay} width="100%">
      {children}
    </BoxReveal>
  ) : (
    <div style={{ width: "100%" }}>{children}</div>
  );

const HeroSection = () => {
  const { isLoading } = usePreloader();

  const handlePlayWrapped = () => {
    const section = document.getElementById("research");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    const iframe = document.getElementById("career-wrapped-iframe") as HTMLIFrameElement | null;
    if (iframe?.contentWindow) {
      iframe.contentWindow.postMessage("career-wrapped:play", "*");
    }
  };

  return (
    <SectionWrapper
      id="hero"
      className={cn("relative w-full min-h-[100dvh] flex items-center")}
    >
      {/* Netflix-style vignette over the 3D scene */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#141414]/90 via-[#141414]/60 to-transparent z-[1]"
      />

      <div className="relative z-[2] w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-14 pt-24 pb-20 grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="flex flex-col items-center text-center md:items-start md:text-left max-w-xl mx-auto md:mx-0">
          <Blur animate={!isLoading} delay={0.4}>
            <h1 className="font-display netflix-title-shadow text-5xl sm:text-7xl lg:text-8xl xl:text-9xl leading-[0.95] tracking-[0.03em] text-white">
              {config.author.split(" ")[0]}{" "}
              <br className="hidden md:block" />
              <span className="text-white">{config.author.split(" ")[1]}</span>
            </h1>
          </Blur>

          <Blur animate={!isLoading} delay={0.65}>
            <p className="mt-4 font-display text-2xl sm:text-3xl tracking-[0.05em] uppercase text-[#e50914] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] max-w-lg">
              {config.tagline}
            </p>
          </Blur>

          <div className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-3 w-full sm:w-auto">
            <Box animate={!isLoading} delay={0.9} className="inline-flex">
              <Button
                type="button"
                onClick={handlePlayWrapped}
                className="bg-white hover:bg-zinc-200 text-black font-bold px-6 sm:px-7 py-5 sm:py-6 text-sm sm:text-base rounded-md shadow-lg transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-current" />
                Play
              </Button>
            </Box>

            <Button
              type="button"
              onClick={() => triggerNetflixModal("exp:1")}
              variant="outline"
              className="bg-[#6d6d6e]/70 hover:bg-[#6d6d6e]/90 text-white border border-white/25 backdrop-blur-md font-bold px-6 sm:px-7 py-5 sm:py-6 text-sm sm:text-base rounded-md transition-all hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <Info className="w-4 h-4" />
              More Info
            </Button>

            <Link
              href="#projects"
              className="w-full sm:w-auto text-center text-xs sm:text-sm font-medium text-zinc-300 hover:text-[#e50914] underline underline-offset-4 sm:ml-2 mt-1 sm:mt-0 transition-colors"
            >
              Browse Rows
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center md:justify-start gap-3">
            <Link href={config.social.github} target="_blank" aria-label="GitHub">
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 border-[#333333] bg-[#0d0d0d]/85 text-zinc-200 hover:border-[#e50914] hover:text-[#e50914] hover:bg-[#e50914]/10"
              >
                <SiGithub size={18} />
              </Button>
            </Link>
            <Link href={config.social.linkedin} target="_blank" aria-label="LinkedIn">
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 border-[#333333] bg-[#0d0d0d]/85 text-zinc-200 hover:border-[#e50914] hover:text-[#e50914] hover:bg-[#e50914]/10"
              >
                <SiLinkedin size={18} />
              </Button>
            </Link>
            <Link href={config.social.twitter} target="_blank" aria-label="X">
              <Button
                variant="outline"
                size="icon"
                className="h-10 w-10 border-[#333333] bg-[#0d0d0d]/85 text-zinc-200 hover:border-[#e50914] hover:text-[#e50914] hover:bg-[#e50914]/10"
              >
                <SiX size={18} />
              </Button>
            </Link>
          </div>
        </div>

        <div className="hidden md:block" />
      </div>

      <div className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 z-[2]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
