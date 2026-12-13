import { EXPERIENCE, SkillNames, SKILLS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { usePreloader } from "../preloader";

const ExperienceSection = () => {
  return (
    <SectionWrapper className="relative border-t border-[#e50914]/20 bg-[#0d0d0d]/80 py-20 px-4 sm:px-8 md:px-12">
      <div className="w-full max-w-5xl mx-auto">
        <SectionHeader
          id="experience"
          title="Professional Experience"
          desc="Career journey in AI and machine learning"
          className="static mb-14"
        />

        <div className="flex flex-col gap-10">
          {EXPERIENCE.map((exp, index) => (
            <ExperienceCard key={exp.id} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ExperienceCard = ({
  experience,
  index,
}: {
  experience: (typeof EXPERIENCE)[0];
  index: number;
}) => {
  const { isLoading } = usePreloader();
  return (
    <motion.div
      key={isLoading ? "static" : "reveal"}
      initial={isLoading ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
        ease: "easeOut",
      }}
      viewport={{ once: true, margin: "-50px" }}
      className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8"
    >
      {/* Left Date Column matching Netflix timeline layout */}
      <div className="md:w-48 shrink-0 flex flex-col gap-2">
        {experience.periods.map((p, i) => {
          const active = p.end === "Present";
          return (
            <div
              key={i}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#e50914] px-4 py-1.5 text-xs sm:text-sm font-semibold text-white shadow-[0_4px_15px_rgba(229,9,20,0.3)]"
            >
              {active && (
                <span className="relative flex size-2 shrink-0">
                  <span className="absolute inset-0 rounded-full bg-white motion-safe:animate-ping opacity-75" />
                  <span className="relative size-2 rounded-full bg-white" />
                </span>
              )}
              {p.start} – {p.end}
            </div>
          );
        })}
      </div>

      {/* Right Content Card matching Netflix border-left-red card */}
      <div
        className={cn(
          "flex-1 rounded-lg bg-[#242424]/95 border border-white/5 border-l-4 border-l-[#e50914] p-6 sm:p-8 backdrop-blur-md",
          "transition-all duration-300 hover:border-white/15 hover:border-l-[#e50914] hover:shadow-[0_14px_35px_-12px_rgba(229,9,20,0.3)]"
        )}
      >
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          {experience.title}
        </h3>
        <p className="mt-1 text-base font-semibold text-[#e50914]">
          {experience.company}
        </p>

        <ul className="mt-4 list-disc list-outside ml-4 space-y-2.5 text-sm sm:text-base text-[#b3b3b3] leading-relaxed">
          {experience.description.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {experience.skills.map((skillName) => {
            const skill = SKILLS[skillName as SkillNames];
            return (
              <Badge
                key={skillName}
                variant="outline"
                className="gap-1.5 text-xs font-normal text-zinc-200 bg-[#141414] border-[#333333]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={skill.icon}
                  alt=""
                  className="w-3.5 h-3.5 object-contain"
                />
                {skill.label}
              </Badge>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default ExperienceSection;
