'use client';

import Image from "next/image";
import Link from "next/link";
import { useNavigationBounce } from "../lib/useNavigationBounce";
import { SiYcombinator } from "react-icons/si";
import { Footer } from "@/components/footer";
import { asset } from '@/lib/asset';

function Logo({ src, alt, size = 26, className = "" }: { src: string; alt: string; size?: number; className?: string }) {
  return (
    <span className="inline-flex items-center align-middle relative -top-[1px]">
      <Image
        src={asset(src)}
        alt={alt}
        width={size}
        height={size}
        sizes={`${size}px`}
        quality={100}
        priority={false}
        className={`h-[18px] w-[18px] sm:h-[20px] sm:w-[20px] object-contain align-middle ${className}`}
      />
    </span>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <span className="relative -top-[1px] leading-none align-middle">{children}</span>
);


export default function Home() {
  const { shouldBounce } = useNavigationBounce('home');

  return (
    <main className="relative">
      <div className="relative z-10 mx-auto max-w-screen-sm px-6 sm:px-0">
        <div className="pt-16 sm:pt-24" />

        {/* Header */}
        <div className="text-sm sm:text-base leading-tight space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="underline underline-offset-[3px] font-extralight">◆ Skand Bajpai</h1>
            <div className="flex items-center gap-2 font-extralight">
              <Link href="/projects" className={`hover-underline-nudge ${shouldBounce('projects') ? 'nav-bounce-delayed' : ''}`}>Projects</Link>
              <span className="text-neutral-400 dark:text-neutral-600">|</span>
              <a href={asset("/resume.pdf")} target="_blank" rel="noopener noreferrer" className={`hover-underline-nudge ${shouldBounce('resume') ? 'nav-bounce-delayed-more' : ''}`}>Resume</a>
            </div>
          </div>

          {/* Introduction Section */}
          <div className="py-1">
            hi! i'm skand, a sophomore at foothill high school who loves building apps people actually use. outside of school and coding, i like refereeing soccer games and playing basketball. feel free to reach out!
          </div>
          
          <div className="my-3 border-t border-neutral-200 dark:border-neutral-700" />

          <div>◆ Highlights:</div>
          <div>↳ <span className="font-bold">SWE &amp; Growth Intern</span> @ <span className="inline-flex items-center align-middle gap-1"><Logo src="/magichour.svg" alt="Magic Hour" className="dark:invert" /><Label><a href="https://magichour.ai" target="_blank" rel="noreferrer" className="hover-underline-nudge">Magic Hour</a></Label></span> (YC W24)</div>
          <div className="ml-4">↳ Contributing to and building projects on the Magic Hour API, and sharing them with developers</div>
          <div>↳ <span className="font-bold">Cofounder</span> of <span className="inline-flex items-center align-middle gap-1"><Logo src="/crosswordsplus.svg" alt="CrosswordsPlus" /><Label><a href="https://crosswordsplus.org" target="_blank" rel="noreferrer" className="hover-underline-nudge">CrosswordsPlus</a></Label></span></div>
          <div className="ml-4">↳ <span className="font-bold slight-italic">16,000+ monthly active users, Top 10 on Product Hunt</span></div>
          <div>↳ <span className="font-bold">Founding Developer</span> of <span className="inline-flex items-center align-middle gap-1"><Logo src="/scioly.png" alt="Scio.ly" /><Label><a href="https://scio.ly" target="_blank" rel="noreferrer" className="hover-underline-nudge">Scio.ly</a></Label></span></div>
          <div className="ml-4">↳ Free Science Olympiad prep platform with practice tests built from real competition questions</div>
          <div>↳ <span className="font-bold">Top 10</span> at a <span className="inline-flex items-center align-middle gap-1"><SiYcombinator aria-hidden size={18} color="#F0652F" className="relative -top-[1px]" /><Label>YC Hackathon</Label></span></div>
          <div>↳ <span className="font-bold">Tat Peptide Research</span> @ <span className="inline-flex items-center align-middle gap-1"><Logo src="/sjsu.svg" alt="SJSU" /><Label><a href="https://www.sjsu.edu" target="_blank" rel="noreferrer" className="hover-underline-nudge">SJSU</a></Label></span></div>
          <div className="ml-4">↳ Designing modified HIV-1 Tat peptides that block viral transcription, and porting the lab&apos;s <a href="https://www.sjsu.edu/people/brooke.lustig/courses/chem298/s1/Lustig02.pdf" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Hsieh method</a> from the cattle version of the virus to the human one — ranking variants without multi-day GPU runs</div>
        </div>

        <Footer />
      </div>
    </main>
  );
}
