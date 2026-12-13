"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Info,
  Play,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import projects from "@/data/projects";
import {
  EXPERIENCE,
  TOP_10_SKILLS,
} from "@/data/constants";
import CareerWrappedRow from "./career-wrapped";
import { cn } from "@/lib/utils";

type RowKey = "projects" | "experience" | "top";

const ROW_ORDER: RowKey[] = [
  "projects",
  "experience",
  "top",
];

type NetflixCardItem = {
  id: string;
  row: Exclude<RowKey, "top">;
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  img?: string;
  video?: string;
  containImg?: boolean;
  gradient: string;
  link?: string;
  linkLabel?: string;
  episodes?: [string, string][];
};

const CARD_GRADIENTS = [
  "linear-gradient(135deg, #8e0e16, #2b0508)",
  "linear-gradient(135deg, #123c7c, #060d1f)",
  "linear-gradient(135deg, #0f6b50, #04160f)",
  "linear-gradient(135deg, #6b2a8e, #170520)",
  "linear-gradient(135deg, #8a5a0b, #1f1402)",
];

const ROW_TITLES: Record<RowKey, string> = {
  projects: "Projects · Straight Heat",
  experience: "Experience · The Lore",
  top: "Top 10 Skills · Zero Skips",
};

const ROW_ANCHORS: Record<RowKey, string> = {
  projects: "projects",
  experience: "experience",
  top: "top-skills",
};

export function triggerNetflixModal(itemId: string) {
  window.dispatchEvent(new CustomEvent("netflix:open", { detail: itemId }));
}

export default function NetflixRowsSection() {
  const [modalItem, setModalItem] = useState<NetflixCardItem | null>(null);
  const [peekMuted, setPeekMuted] = useState(true);
  const [peek, setPeek] = useState<{
    item: NetflixCardItem;
    left: number;
    top: number;
    width: number;
  } | null>(null);

  const hoverTimer = useRef<number | null>(null);
  const hideTimer = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const catalog = useMemo(() => {
    const projectItems: NetflixCardItem[] = projects.map((p, idx) => ({
      id: `project:${p.id}`,
      row: "projects",
      title: p.title,
      subtitle: p.subtitle,
      description: p.description,
      tags: p.tags,
      img: p.src,
      video: p.id === "haulnova" ? "/videos/launch-film.mp4" : undefined,
      gradient: CARD_GRADIENTS[idx % CARD_GRADIENTS.length],
      link: p.live !== "#" ? p.live : p.github,
      linkLabel: p.linkLabel ?? "Explore Project",
      episodes:
        p.id === "markmem"
          ? [
              [
                "Git-Native Markdown Memory",
                "Stores AI agent memory as human-readable plain Markdown files in a Git repo backed by a SQLite cache, replacing opaque vector databases.",
              ],
              [
                "Evaluation Harness & Benchmarks",
                "Custom evaluation harness achieving a 580x reduction in search latency and 83.3% recall on the LoCoMo dataset.",
              ],
              [
                "Microsoft Presidio Write Gate",
                "Real-time PII validation gate filtering sensitive entities before memory persistence.",
              ],
            ]
          : [
              [
                "Autonomous Hotel Onboarding & Pricing",
                "AI pricing agent that auto-onboards a hotel, selects live competitors, and recommends dynamic OTA room rates.",
              ],
              [
                "QR Guest Platform",
                "Room QR code experience for booking hotel services with automated checkout and invoicing.",
              ],
            ],
    }));

    const experienceItems: NetflixCardItem[] = EXPERIENCE.map((e, idx) => ({
      id: `exp:${e.id}`,
      row: "experience",
      title: e.company.split("•")[0].trim(),
      subtitle: `${e.title} · ${e.periods.map((p) => `${p.start} – ${p.end}`).join(", ")}`,
      description: e.description[0] ?? "",
      tags: e.periods.map((p) => `${p.start} – ${p.end}`),
      img: e.image,
      containImg: Boolean(e.image),
      gradient: CARD_GRADIENTS[(idx + 1) % CARD_GRADIENTS.length],
      episodes: e.episodes ?? e.description.map((d, i) => [`Highlight ${i + 1}`, d]),
    }));

    const byRow: Record<Exclude<RowKey, "top">, NetflixCardItem[]> = {
      projects: projectItems,
      experience: experienceItems,
    };

    const allItems = [
      ...projectItems,
      ...experienceItems,
    ];

    return { byRow, allItems };
  }, []);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      const found = catalog.allItems.find((item) => item.id === id);
      if (found) {
        setPeek(null);
        setModalItem(found);
      }
    };
    window.addEventListener("netflix:open", onOpen);
    return () => window.removeEventListener("netflix:open", onOpen);
  }, [catalog.allItems]);

  const clearTimers = useCallback(() => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
  }, []);

  const handleCardMouseEnter = useCallback(
    (item: NetflixCardItem, el: HTMLElement) => {
      if (typeof window === "undefined") return;
      if (!window.matchMedia("(hover: hover)").matches) return;
      clearTimers();
      hoverTimer.current = window.setTimeout(() => {
        const rect = el.getBoundingClientRect();
        const containerRect = containerRef.current?.getBoundingClientRect();
        if (!containerRect) return;
        const w = Math.min(rect.width * 1.25, window.innerWidth - 24);
        const rawLeft = rect.left - (w - rect.width) / 2;
        const clampedLeft = Math.max(12, Math.min(rawLeft, window.innerWidth - w - 12));
        setPeekMuted(true);
        setPeek({
          item,
          width: w,
          left: clampedLeft - containerRect.left,
          top: rect.top - containerRect.top - 24,
        });
      }, 360);
    },
    [clearTimers]
  );

  const handleCardMouseLeave = useCallback(() => {
    clearTimers();
    hideTimer.current = window.setTimeout(() => setPeek(null), 90);
  }, [clearTimers]);

  const relatedItems = useMemo(() => {
    if (!modalItem) return [];
    return catalog.allItems
      .filter((x) => x.id !== modalItem.id && x.row === modalItem.row)
      .concat(catalog.byRow.projects.filter((p) => p.id !== modalItem.id))
      .slice(0, 3);
  }, [modalItem, catalog]);

  return (
    <section
      ref={containerRef}
      id="netflix-rows"
      className="relative z-10 bg-[#141414]/90 backdrop-blur-[2px] border-t border-[#e50914]/25 py-12 sm:py-16 space-y-10 sm:space-y-12 overflow-x-clip"
    >
      {ROW_ORDER.map((key) => (
        <NetflixRow
          key={key}
          id={ROW_ANCHORS[key]}
          title={ROW_TITLES[key]}
          rowKey={key}
          items={key === "top" ? [] : catalog.byRow[key]}
          onSelect={(item) => {
            setPeek(null);
            setModalItem(item);
          }}
          onCardHover={handleCardMouseEnter}
          onCardLeave={handleCardMouseLeave}
        />
      ))}

      <CareerWrappedRow />

      {/* Desktop Hover Peek Card (matching portfolio-demo.html #peek) */}
      {peek && (
        <div
          onMouseEnter={clearTimers}
          onMouseLeave={() => setPeek(null)}
          onClick={() => {
            const target = peek.item;
            setPeek(null);
            setModalItem(target);
          }}
          style={{
            width: peek.width,
            left: peek.left,
            top: peek.top,
          }}
          className="hidden md:block absolute z-30 rounded-lg overflow-hidden bg-[#222222] border border-white/15 shadow-[0_18px_45px_rgba(0,0,0,0.9)] cursor-pointer transition-all duration-200 animate-in fade-in zoom-in-95"
        >
          <div
            className={cn(
              "relative w-full aspect-[21/10] overflow-hidden",
              peek.item.containImg ? "bg-white" : "bg-[#111]"
            )}
            style={
              !peek.item.img
                ? { backgroundImage: peek.item.gradient }
                : undefined
            }
          >
            {peek.item.video ? (
              <>
                <video
                  src={peek.item.video}
                  poster={peek.item.img}
                  autoPlay
                  loop
                  muted={peekMuted}
                  playsInline
                  className="h-full w-full object-cover object-center"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPeekMuted((m) => !m);
                  }}
                  aria-label={peekMuted ? "Unmute preview" : "Mute preview"}
                  className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-black/70 border border-white/40 grid place-items-center text-white hover:border-white hover:bg-black/90 transition-colors"
                >
                  {peekMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
              </>
            ) : (
              peek.item.img && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={peek.item.img}
                  alt={peek.item.title}
                  className={cn(
                    "h-full w-full",
                    peek.item.containImg ? "object-contain p-4 pb-8" : "object-cover object-center"
                  )}
                />
              )
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#222222] via-transparent to-transparent" />
          </div>
          <div className="p-3.5">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-grid place-items-center w-8 h-8 rounded-full bg-white text-black">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              <span className="inline-grid place-items-center w-8 h-8 rounded-full border-2 border-zinc-400 text-white">
                <Info className="w-3.5 h-3.5" />
              </span>
              <span className="ml-auto text-[11px] font-semibold text-[#e50914] uppercase tracking-wider">
                Details
              </span>
            </div>
            <h3 className="font-display text-xl tracking-wide text-white leading-tight">
              {peek.item.title}
            </h3>
            <p className="text-xs text-zinc-300 line-clamp-2 mt-1">
              {peek.item.description}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {peek.item.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] text-zinc-300 bg-white/10 rounded px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Netflix Detail & Episodes Modal (native scroll + Lenis isolation so scrolling always works) */}
      <Dialog open={Boolean(modalItem)} onOpenChange={(open) => !open && setModalItem(null)}>
        <DialogContent
          data-lenis-prevent
          onWheelCapture={(e) => e.stopPropagation()}
          onTouchMoveCapture={(e) => e.stopPropagation()}
          className="!block bg-[#181818] border border-white/15 text-white w-[95vw] max-w-3xl max-h-[90dvh] p-0 overflow-y-auto overscroll-contain [&>button]:hidden"
        >
          {modalItem && (
            <>
              <div
                className={cn(
                  "relative w-full aspect-[21/10] sm:aspect-[16/7] overflow-hidden",
                  modalItem.containImg ? "bg-white" : "bg-[#141414]"
                )}
                style={
                  !modalItem.img
                    ? { backgroundImage: modalItem.gradient }
                    : undefined
                }
              >
                {modalItem.img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={modalItem.img}
                    alt={modalItem.title}
                    className={cn(
                      "h-full w-full",
                      modalItem.containImg
                        ? "object-contain px-8 pt-6 pb-16"
                        : "object-cover object-center"
                    )}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/45 to-black/15" />
                <button
                  type="button"
                  onClick={() => setModalItem(null)}
                  aria-label="Close modal"
                  className="absolute top-3 right-3 z-30 w-10 h-10 rounded-full bg-black/80 border border-white/30 grid place-items-center text-white shadow-lg hover:bg-[#e50914] hover:border-[#e50914] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute left-5 right-5 sm:left-8 sm:right-8 bottom-4">
                  <DialogTitle className="font-display text-3xl sm:text-5xl tracking-wide text-white leading-none">
                    {modalItem.title}
                  </DialogTitle>
                  {modalItem.subtitle && (
                    <p className="mt-1.5 text-xs sm:text-sm font-medium text-zinc-200">
                      {modalItem.subtitle}
                    </p>
                  )}
                </div>
              </div>

              <div className="px-5 sm:px-8 pb-8 pt-4 space-y-5">
                <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                  {modalItem.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {modalItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#e50914]/15 border border-[#e50914]/35 px-3 py-0.5 text-xs font-medium text-zinc-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {modalItem.link && (
                  <div>
                    <Link
                      href={modalItem.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded bg-white hover:bg-zinc-200 text-black font-bold px-5 py-2.5 text-sm transition-colors"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      {modalItem.linkLabel ?? "Open Link"}
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}

                {modalItem.video && (
                  <div className="pt-1">
                    <h3 className="font-display text-2xl tracking-wide text-white mb-2">
                      Launch Film
                    </h3>
                    <video
                      src={modalItem.video}
                      poster={modalItem.img}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full rounded-lg border border-white/10 bg-black aspect-video"
                    />
                  </div>
                )}

                {modalItem.episodes && modalItem.episodes.length > 0 && (
                  <div className="pt-2">
                    <h3 className="font-display text-2xl tracking-wide text-white mb-2">
                      Episodes
                    </h3>
                    <div className="divide-y divide-[#333333]">
                      {modalItem.episodes.map(([epTitle, epDesc], idx) => (
                        <div key={epTitle} className="flex gap-4 py-3.5">
                          <span className="font-display text-2xl text-zinc-500 w-6 shrink-0">
                            {idx + 1}
                          </span>
                          <div>
                            <strong className="block text-sm sm:text-base text-white">
                              {epTitle}
                            </strong>
                            <p className="mt-1 text-xs sm:text-sm text-[#b3b3b3] leading-relaxed">
                              {epDesc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {relatedItems.length > 0 && (
                  <div className="pt-2">
                    <h3 className="font-display text-2xl tracking-wide text-white mb-3">
                      More Like This
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {relatedItems.map((rel) => (
                        <button
                          key={rel.id}
                          type="button"
                          onClick={() => setModalItem(rel)}
                          className={cn(
                            "group relative aspect-[16/9] rounded overflow-hidden text-left border border-white/10 hover:border-[#e50914] transition-colors",
                            rel.containImg ? "bg-white" : ""
                          )}
                          style={
                            !rel.img
                              ? { backgroundImage: rel.gradient }
                              : undefined
                          }
                        >
                          {rel.img && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={rel.img}
                              alt={rel.title}
                              className={cn(
                                "h-full w-full",
                                rel.containImg
                                  ? "object-contain p-3 pb-7"
                                  : "object-cover object-center"
                              )}
                            />
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                          <strong className="absolute bottom-2 left-2.5 right-2.5 font-display text-lg tracking-wide text-white group-hover:text-[#e50914] transition-colors truncate">
                            {rel.title}
                          </strong>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function NetflixRow({
  id,
  title,
  rowKey,
  items,
  onSelect,
  onCardHover,
  onCardLeave,
}: {
  id: string;
  title: string;
  rowKey: RowKey;
  items: NetflixCardItem[];
  onSelect: (item: NetflixCardItem) => void;
  onCardHover: (item: NetflixCardItem, el: HTMLElement) => void;
  onCardLeave: () => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * Math.max(260, el.clientWidth * 0.8),
      behavior: "smooth",
    });
  };

  return (
    <div id={id} className="scroll-mt-20">
      <div className="px-4 sm:px-8 md:px-14 mb-3 flex items-center gap-3">
        <span className="h-5 w-1 rounded-full bg-[#e50914]" />
        <h2 className="font-display text-2xl sm:text-3xl tracking-[0.04em] text-white">
          {title}
        </h2>
        <div className="ml-auto flex md:hidden items-center gap-1.5">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label={`Scroll ${title} left`}
            className="w-8 h-8 rounded-full bg-white/10 border border-white/15 grid place-items-center text-white active:bg-[#e50914]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label={`Scroll ${title} right`}
            className="w-8 h-8 rounded-full bg-white/10 border border-white/15 grid place-items-center text-white active:bg-[#e50914]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="relative group/row">
        <button
          type="button"
          onClick={() => scrollTrack(-1)}
          aria-label={`Scroll ${title} left`}
          className="hidden md:grid place-items-center absolute left-0 top-0 bottom-0 z-20 w-12 bg-black/60 text-white opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-black/85"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        <div
          ref={trackRef}
          data-lenis-prevent
          style={{
            WebkitOverflowScrolling: "touch",
            touchAction: "pan-x pan-y",
          }}
          className="flex gap-3 sm:gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-4 sm:px-8 md:px-14 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {rowKey === "top"
            ? TOP_10_SKILLS.map((skill) => (
                <div
                  key={skill.rank}
                  className="flex-none flex items-end group/top pr-2"
                >
                  <em
                    className="font-display not-italic text-[148px] sm:text-[184px] leading-[0.74] text-[#141414] select-none -mr-6 sm:-mr-7 z-0"
                    style={{ WebkitTextStroke: "3.5px #777777" }}
                  >
                    {skill.rank}
                  </em>
                  <div
                    style={{
                      background: `linear-gradient(170deg, ${skill.gradient})`,
                    }}
                    className="relative z-10 w-[132px] sm:w-[154px] aspect-[2/3] rounded-md overflow-hidden border border-white/15 flex flex-col items-center justify-between pt-6 pb-0 px-3 text-center shadow-[0_12px_30px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover/top:scale-105 group-hover/top:border-white/50"
                  >
                    <div className="flex-1 flex flex-col items-center justify-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={skill.icon}
                        alt={skill.title}
                        className="w-11 h-11 sm:w-12 sm:h-12 object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
                      />
                      <div className="font-display text-lg sm:text-xl tracking-wide text-white leading-tight">
                        {skill.title}
                      </div>
                    </div>
                    <span className="w-[calc(100%-16px)] rounded-t bg-[#e50914] px-2 py-1 text-[10px] font-bold tracking-wide text-white shadow">
                      {skill.badge}
                    </span>
                  </div>
                </div>
              ))
            : items.map((item) => {
                const isPreface = rowKey === "projects" && Boolean(item.img);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelect(item)}
                    onMouseEnter={(e) => onCardHover(item, e.currentTarget)}
                    onMouseLeave={onCardLeave}
                    className={cn(
                      "flex-none snap-start relative overflow-hidden rounded-md text-left border border-white/10 transition-transform duration-300 hover:scale-[1.03] hover:border-[#e50914] focus-visible:border-[#e50914]",
                      item.containImg ? "bg-white" : "",
                      isPreface
                        ? "w-[82vw] sm:w-[390px] md:w-[440px] aspect-[21/10]"
                        : "w-[74vw] sm:w-[300px] md:w-[330px] aspect-[16/9]"
                    )}
                    style={
                      !item.img
                        ? { backgroundImage: item.gradient }
                        : undefined
                    }
                  >
                    {item.img && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.img}
                        alt={item.title}
                        className={cn(
                          "h-full w-full",
                          item.containImg
                            ? "object-contain px-5 pt-3 pb-12"
                            : "object-cover object-center"
                        )}
                      />
                    )}
                    <div
                      className={cn(
                        "absolute inset-0",
                        item.containImg
                          ? "bg-gradient-to-t from-black/90 via-black/25 to-transparent"
                          : item.img
                            ? "bg-gradient-to-t from-black/90 via-black/20 to-transparent"
                            : "bg-gradient-to-t from-black/85 via-black/25 to-black/10"
                      )}
                    />

                    {/* Subtle category badge for non-image cards */}
                    {!item.img && (
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded bg-black/50 border border-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-200">
                          {item.tags[0]}
                        </span>
                        {item.id === "expertise:agent-harness" && (
                          <span className="rounded bg-[#e50914] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                            Featured
                          </span>
                        )}
                      </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                      <strong className="block font-display text-xl sm:text-2xl tracking-wide text-white leading-none drop-shadow">
                        {item.title}
                      </strong>
                      {item.subtitle && (
                        <span className="mt-1 block text-[11px] sm:text-xs text-zinc-200/90 truncate">
                          {item.subtitle}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
        </div>

        <button
          type="button"
          onClick={() => scrollTrack(1)}
          aria-label={`Scroll ${title} right`}
          className="hidden md:grid place-items-center absolute right-0 top-0 bottom-0 z-20 w-12 bg-black/60 text-white opacity-0 group-hover/row:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-black/85"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
}
