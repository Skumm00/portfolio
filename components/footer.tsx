'use client';

import { Mail, Shovel } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { ThemeToggle } from "@/components/theme-toggle";
import { CLEAR_SNOW_EVENT } from "@/components/ui/snow-bg";

export function Footer() {
  return (
    <footer className="pb-16 sm:pb-24">
      <div className="my-3 border-t border-neutral-200 dark:border-neutral-700" />
      <div className="text-sm sm:text-base leading-tight">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div>◆ Contact:</div>
            <div className="flex items-center flex-wrap gap-2 sm:gap-3 text-neutral-700 dark:text-neutral-300">
              <a className="inline-flex items-center gap-1" href="mailto:skandhack@gmail.com"><Mail size={14} /><span className="hover-underline-nudge">Email</span></a>
              <a className="inline-flex items-center gap-1" href="https://github.com/Skumm00" target="_blank" rel="noreferrer"><SiGithub size={14} /><span className="hover-underline-nudge">GitHub</span></a>
              <a className="inline-flex items-center gap-1" href="https://www.linkedin.com/in/skand-bajpai-5a1b713a9/" target="_blank" rel="noreferrer"><FaLinkedin size={14} /><span className="hover-underline-nudge">LinkedIn</span></a>
            </div>
          </div>
          <div className="sm:ml-auto flex items-center gap-3">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(CLEAR_SNOW_EVENT))}
              className="relative -top-[2px] text-neutral-700 dark:text-neutral-300 hover:-translate-y-0.5 transition-transform"
              aria-label="Shovel snow"
              title="Shovel snow"
            >
              <Shovel size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
