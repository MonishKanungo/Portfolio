import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({
  live,
  liveLabel = "Live Platform",
  repo,
  repoLabel = "Package / Repo",
}: {
  live?: string;
  liveLabel?: string;
  repo?: string;
  repoLabel?: string;
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3 my-4 mb-6">
      {live && live !== "#" && (
        <Link rel="noopener noreferrer" target="_blank" href={live}>
          <Button className="w-full sm:w-auto bg-[#e50914] hover:bg-[#f40612] text-white font-semibold" size="sm">
            {liveLabel}
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link rel="noopener noreferrer" target="_blank" href={repo}>
          <Button
            variant="outline"
            className="w-full sm:w-auto border-[#e50914]/60 text-white hover:bg-[#e50914] hover:text-white font-semibold"
            size="sm"
          >
            {repoLabel}
            <ArrowUpRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "#141414",
  fg: "#ffffff",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const textChip = (title: string, label: string): Skill => ({
  title,
  bg: "#141414",
  fg: "#ffffff",
  icon: <span className="text-[10px] font-bold tracking-tight">{label}</span>,
});

const PROJECT_SKILLS = {
  python: brand("Python", "python-mono.svg"),
  next: brand("Next.js", "nextdotjs-mono.svg"),
  react: brand("React", "react-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  sqlite: textChip("SQLite", "SQLite"),
  git: textChip("Git-Native", "GIT"),
  presidio: textChip("Presidio PII", "PII"),
  agents: textChip("AI Agents", "AGENT"),
  qr: textChip("QR Guest OS", "QR"),
  ota: textChip("OTA Pricing", "OTA"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode;
  github?: string;
  live: string;
  linkLabel?: string;
};

const projects: Project[] = [
  {
    id: "markmem",
    category: "Open Source • Agent Memory",
    title: "MarkMem",
    subtitle: "Git-Native, Markdown Based Agent Memory Layer",
    description:
      "Open-sourced git-native memory layer storing AI agent memory as plain Markdown in a git repo with a SQLite cache — 580x faster search latency and 83.3% recall on LoCoMo.",
    tags: ["Python", "AI Agents", "SQLite", "PyPI"],
    src: "/images/markmem-preface.png",
    screenshots: ["/images/markmem-preface.png"],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.git,
        PROJECT_SKILLS.sqlite,
        PROJECT_SKILLS.presidio,
        PROJECT_SKILLS.agents,
      ],
    },
    live: "https://pypi.org/project/markmem/",
    linkLabel: "PyPI Package",
    get content() {
      return (
        <div className="space-y-4">
          <TypographyP className="text-base text-zinc-300 leading-relaxed">
            Git-native memory layer for chatbots and AI agents that stores memory as human-readable
            plain Markdown files in a Git repository backed by a fast SQLite cache, replacing
            opaque vector databases.
          </TypographyP>
          <ProjectsLinks live={this.live} liveLabel="View on PyPI" />
          <SlideShow images={["/images/markmem-preface.png"]} />
          <TypographyH3 className="text-white mt-6">Engineering &amp; Benchmarks</TypographyH3>
          <ul className="list-disc list-inside space-y-2 text-zinc-300 text-sm md:text-base">
            <li>
              Engineered and open-sourced a git-native memory layer storing memory as
              human-readable Markdown files with a SQLite cache, replacing opaque vector databases.
            </li>
            <li>
              Designed and executed a custom model evaluation and benchmarking harness achieving a{" "}
              <span className="text-white font-semibold">580x reduction in search latency</span>{" "}
              and <span className="text-white font-semibold">83.3% recall</span> on the LoCoMo
              dataset.
            </li>
            <li>
              Integrated a Microsoft Presidio write gate for real-time PII validation before memory
              persistence.
            </li>
          </ul>
        </div>
      );
    },
  },
  {
    id: "haulnova",
    category: "AI Platform • Hospitality",
    title: "HaulNova",
    subtitle: "AI Rate Intelligence & Guest OS for Independent Hotels",
    description:
      "AI pricing agent that auto-onboards hotels, tracks live OTA competitors, and recommends dynamic room rates — paired with a QR-based guest service & automated invoicing platform.",
    tags: ["AI Pricing Agent", "OTA Intel", "QR Guest OS", "Full-Stack"],
    src: "/images/haulnova-preface.jpg",
    screenshots: ["/images/haulnova-preface.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.react, PROJECT_SKILLS.ts],
      backend: [
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.agents,
        PROJECT_SKILLS.ota,
        PROJECT_SKILLS.qr,
        PROJECT_SKILLS.postgres,
      ],
    },
    live: "http://haulnova.in/",
    linkLabel: "Visit Platform",
    get content() {
      return (
        <div className="space-y-4">
          <TypographyP className="text-base text-zinc-300 leading-relaxed">
            Rate intelligence and guest operating system built for independent hotels — watching
            real competitor hotels and automating guest room-service workflows.
          </TypographyP>
          <ProjectsLinks live={this.live} liveLabel="Visit HaulNova" />
          <SlideShow images={["/images/haulnova-preface.jpg"]} />
          <TypographyH3 className="text-white mt-6">Platform Capabilities</TypographyH3>
          <ul className="list-disc list-inside space-y-2 text-zinc-300 text-sm md:text-base">
            <li>
              Built an AI pricing agent that onboards a hotel automatically, researches and selects
              its competitors, and recommends dynamic room rates for each OTA (online travel agency)
              based on live competitor pricing.
            </li>
            <li>
              Developed a QR-based guest platform where guests scan a room&apos;s QR code to book
              hotel services, with automated checkout and invoicing.
            </li>
          </ul>
        </div>
      );
    },
  },
];

export default projects;
