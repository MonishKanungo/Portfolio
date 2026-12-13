"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { links } from "./config";

interface HeaderProps {
  loader?: boolean;
  githubStars?: React.ReactNode;
}

const Header = ({ loader }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsActive(false);
  }, [pathname]);

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 w-full z-[60] transition-all duration-300 px-4 sm:px-8 md:px-14 py-4",
        scrolled || isActive
          ? "bg-[#141414]/95 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.75)]"
          : "bg-gradient-to-b from-black/85 via-black/45 to-transparent"
      )}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{
        delay: loader ? 2.5 : 0,
        duration: 0.7,
      }}
    >
      <div className="flex items-center justify-end md:justify-center max-w-[1920px] mx-auto relative">
        <nav className="hidden md:flex items-center gap-7">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.title}
                href={item.href}
                className={cn(
                  "relative py-1.5 text-sm font-medium tracking-wide transition-colors duration-200",
                  active ? "text-[#e50914]" : "text-zinc-200 hover:text-[#e50914]",
                  "after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#e50914] after:transition-all after:duration-300",
                  active ? "after:w-full" : "after:w-0 hover:after:w-full"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setIsActive((prev) => !prev)}
          aria-label={isActive ? "Close menu" : "Open menu"}
          aria-expanded={isActive}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#333333] bg-[#0d0d0d]/85 text-white hover:border-[#e50914] hover:text-[#e50914] transition-colors"
        >
          {isActive ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-3 rounded-xl border border-[#333333] bg-[#0d0d0d]/98 backdrop-blur-lg p-3 shadow-2xl flex flex-col gap-1"
          >
            {links.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                onClick={() => setIsActive(false)}
                className="flex min-h-[44px] items-center justify-between rounded-lg px-4 py-2.5 text-base font-medium text-zinc-200 hover:bg-[#e50914]/15 hover:text-[#e50914] transition-colors"
              >
                <span>{item.title}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#e50914]/70" />
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
