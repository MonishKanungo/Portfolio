"use client";
import React from "react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { FloatingDock } from "../ui/floating-dock";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ArrowUpRight, Award, BookOpen, GraduationCap, Play } from "lucide-react";
import { motion } from "motion/react";

import projects, { Project } from "@/data/projects";
import { CERTIFICATES, EDUCATION, RESEARCH } from "@/data/constants";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ProjectsSection = () => {
  return (
    <SectionWrapper
      id="projects"
      className="relative border-t border-[#e50914]/20 max-w-7xl mx-auto py-20 px-4 sm:px-8 md:px-12"
    >
      <SectionHeader
        id="projects"
        title="Featured Projects"
        desc="Production AI platforms & open-source agent systems"
        className="static mb-14"
      />

      {/* Netflix-style Featured Project Showcase Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Netflix Row: Research & Credentials from Resume */}
      <div className="mt-14 space-y-6">
        <div className="flex items-center gap-3">
          <span className="h-6 w-1.5 rounded-full bg-[#e50914]" />
          <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-white uppercase">
            Research &amp; Credentials
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {RESEARCH.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group lg:col-span-2 rounded-xl border border-[#333333] bg-[#181818]/90 backdrop-blur-md p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#e50914] hover:shadow-[0_14px_35px_-12px_rgba(229,9,20,0.45)] flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded bg-[#e50914]/15 border border-[#e50914]/35 px-2.5 py-0.5 text-[11px] font-semibold text-[#e50914] uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5" />
                    Research • {item.venue}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 group-hover:text-[#e50914] transition-colors">
                    Read Paper <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
                <h4 className="font-display text-xl sm:text-2xl tracking-wide text-white group-hover:text-[#e50914] transition-colors">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-[#b3b3b3] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}

          <div className="rounded-xl border border-[#333333] bg-[#181818]/90 backdrop-blur-md p-6 flex flex-col justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-zinc-200 uppercase tracking-wider mb-3">
                <GraduationCap className="w-3.5 h-3.5 text-[#e50914]" />
                Education
              </span>
              <h4 className="font-display text-xl tracking-wide text-white">
                {EDUCATION.degree}
              </h4>
              <p className="mt-1 text-sm text-[#e50914] font-medium">
                {EDUCATION.institution}
              </p>
              <p className="mt-1 text-xs text-zinc-400 font-mono">{EDUCATION.period}</p>
            </div>

            <div className="border-t border-[#2d2d2d] pt-4 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                <Award className="w-3.5 h-3.5 text-[#e50914]" />
                Certifications
              </div>
              <div className="flex flex-col gap-2">
                {CERTIFICATES.map((cert) => (
                  <Link
                    key={cert.title}
                    href={cert.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg bg-[#141414] border border-[#2d2d2d] px-3 py-2 text-xs hover:border-[#e50914] transition-colors"
                  >
                    <span>
                      <span className="font-semibold text-white">{cert.title}</span>
                      <span className="text-zinc-400"> · {cert.issuer}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#e50914]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <ResponsiveDialog>
      <ResponsiveDialogTrigger className="bg-transparent text-left w-full">
        <div className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#222222]/95 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:scale-[1.015] hover:border-[#e50914] hover:shadow-[0_24px_55px_-12px_rgba(0,0,0,0.9)]">
          {/* 21:10 Preface Image Frame matching exact upload aspect ratio */}
          <div className="relative w-full overflow-hidden bg-[#0a0a0a] aspect-[21/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.src}
              alt={project.title}
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-transparent to-black/20 pointer-events-none" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-[#141414] shadow-[0_0_30px_rgba(229,9,20,0.6)] transition-transform duration-300 group-hover:scale-110">
                <Play className="h-6 w-6 fill-current ml-0.5" />
              </div>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 bg-gradient-to-br from-[#2a2a2a] to-[#1b1b1b]">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#e50914] mb-1">
                {project.category}
              </div>
              <h3 className="font-display text-2xl sm:text-3xl tracking-wider text-white uppercase group-hover:text-[#e50914] transition-colors">
                {project.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#b3b3b3] leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#e50914] group-hover:text-[#f40612] transition-colors">
                {project.linkLabel ?? "View"} <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      </ResponsiveDialogTrigger>

      <ResponsiveDialogContent className="bg-[#0d0d0d] border-[#333333] text-white w-[95vw] max-w-4xl max-h-[88dvh] md:h-[85vh] flex flex-col overflow-hidden p-0 gap-0">
        <div className="shrink-0 border-b border-[#333333] bg-[#141414]/95 backdrop-blur-sm px-5 sm:px-8 py-4 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pr-8">
            <div className="flex flex-wrap items-center gap-3 min-w-0">
              <h4 className="font-display text-2xl sm:text-3xl tracking-wide text-white truncate">
                {project.title}
              </h4>
              <span className="shrink-0 text-[10px] sm:text-[11px] uppercase tracking-widest text-[#e50914] border border-[#e50914]/40 bg-[#e50914]/10 rounded-full px-3 py-0.5 font-semibold">
                {project.category}
              </span>
            </div>
            {project.live && project.live !== "#" && (
              <Link href={project.live} target="_blank" rel="noopener noreferrer">
                <button className="group flex items-center gap-2 bg-[#e50914] text-white text-xs sm:text-sm font-semibold px-4 py-1.5 rounded hover:bg-[#f40612] transition-colors">
                  {project.linkLabel ?? "Visit"}
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </Link>
            )}
          </div>
        </div>

        <ScrollArea className="flex-1" type="always" data-lenis-prevent>
          <div className="px-5 sm:px-8 py-6 sm:py-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex flex-col md:flex-row gap-6 md:gap-10 mb-6"
            >
              {project.skills.frontend?.length > 0 && (
                <div className="flex flex-col items-start gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-semibold">
                    Frontend
                  </span>
                  <FloatingDock items={project.skills.frontend} />
                </div>
              )}
              {project.skills.backend?.length > 0 && (
                <div className="flex flex-col items-start gap-2">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-semibold">
                    AI &amp; Backend
                  </span>
                  <FloatingDock items={project.skills.backend} />
                </div>
              )}
            </motion.div>

            <div className="h-px bg-gradient-to-r from-transparent via-[#333333] to-transparent mb-6" />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {project.content}
            </motion.div>
          </div>
        </ScrollArea>
      </ResponsiveDialogContent>
    </ResponsiveDialog>
  );
};

export default ProjectsSection;
