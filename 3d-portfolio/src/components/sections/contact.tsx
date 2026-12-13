"use client";
import React from "react";
import Link from "next/link";
import { Mail } from "lucide-react";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";

const ContactSection = () => {
  return (
    <SectionWrapper
      id="contact"
      className="relative border-t border-[#e50914]/20 bg-[#0d0d0d]/85 min-h-screen py-20 px-4 sm:px-8 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          id="contact"
          title="Hit Me Up"
          desc="Got an AI idea? Let's cook."
          className="static mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start relative z-10">
          <div className="space-y-6 rounded-xl border border-white/10 bg-[#1b1b1b]/90 backdrop-blur-md p-6 sm:p-8">
            <h3 className="font-display text-3xl tracking-wide text-white uppercase">
              Let&apos;s build fr
            </h3>
            <p className="text-sm sm:text-base text-[#b3b3b3] leading-relaxed">
              I&apos;m always excited to discuss new opportunities and innovative AI projects.
              Whether you have a question about my work or want to collaborate on something
              impactful, feel free to reach out!
            </p>

            <div className="space-y-3">
              <a
                href={`mailto:${config.email}`}
                className="flex items-center gap-4 rounded-lg bg-[#2a2a2a] p-4 transition-all duration-300 hover:bg-[#333333] hover:translate-x-1"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#e50914] text-white">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-wider text-zinc-400">Email</div>
                  <div className="text-sm font-medium text-white truncate">{config.email}</div>
                </div>
              </a>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Link
                href={config.social.github}
                target="_blank"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#2a2a2a] text-zinc-300 transition-all duration-300 hover:bg-[#e50914] hover:text-white hover:-translate-y-1"
              >
                <SiGithub size={18} />
              </Link>
              <Link
                href={config.social.linkedin}
                target="_blank"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#2a2a2a] text-zinc-300 transition-all duration-300 hover:bg-[#e50914] hover:text-white hover:-translate-y-1"
              >
                <SiLinkedin size={18} />
              </Link>
              <Link
                href={config.social.twitter}
                target="_blank"
                aria-label="X"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#2a2a2a] text-zinc-300 transition-all duration-300 hover:bg-[#e50914] hover:text-white hover:-translate-y-1"
              >
                <SiX size={18} />
              </Link>
            </div>
          </div>

          <Card className="bg-[#242424]/95 border-white/10 backdrop-blur-md rounded-xl text-white w-full">
            <CardHeader>
              <CardTitle className="font-display text-3xl tracking-wide text-white uppercase">
                Send a Message
              </CardTitle>
              <CardDescription className="text-[#b3b3b3]">
                Drop your details below and I&apos;ll get back to you soon.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
};
export default ContactSection;
