import { cn } from "@/lib/utils";
import Link from "next/link";
import { BoxReveal } from "../reveal-animations";
import { ReactNode } from "react";

export const SectionHeader = ({
  id,
  title,
  desc,
  className,
}: {
  id: string;
  title: string | ReactNode;
  desc?: string;
  className?: string;
}) => {
  return (
    <div className={cn("top-[80px] sticky mb-20 z-20", className)}>
      <Link href={`#${id}`} className="inline-block w-full">
        <BoxReveal width="100%">
          <h2
            className={cn(
              "font-display text-5xl text-center md:text-7xl tracking-[0.06em] uppercase",
              "text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
            )}
          >
            {title}
          </h2>
        </BoxReveal>
      </Link>
      <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#e50914]" />
      {desc && (
        <p className="mx-auto mt-3 line-clamp-4 max-w-3xl font-normal text-sm md:text-base text-center text-zinc-400">
          {desc}
        </p>
      )}
    </div>
  );
};
