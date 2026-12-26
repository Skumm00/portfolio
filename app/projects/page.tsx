'use client';

import Link from 'next/link';
import { SiAmd, SiGithub, SiNasa } from 'react-icons/si';
import ExpandableItem from '@/components/expandable-item';
import { Footer } from '@/components/footer';
import { asset } from '@/lib/asset';
import { useNavigationBounce } from '@/lib/useNavigationBounce';

type Project = {
  icon: string | null;
  title: string;
  subtitle: React.ReactNode;
  link?: string;
  githubLink?: string;
  date: string;
  description: React.ReactNode[];
  tags: string[];
};

const projectData: Project[] = [
  {
    icon: '/crosswordsplus.svg',
    title: 'CrosswordsPlus',
    subtitle: 'Global leaderboard and statistics for NYT Mini Crosswords',
    link: 'https://crosswordsplus.org',
    date: 'Dec 2025',
    description: [
      'Co-developed a far better version of the Mini Crosswords, completely free, with a global leaderboard and updated UX',
      'Helped set up automated testing and deployment to Azure, error monitoring, and SEO',
      'Reached 16,000+ monthly active users and Top 10 on Product Hunt',
    ],
    tags: ['TypeScript', 'Next.js', 'Supabase', 'PostgreSQL', 'Zod', 'GitHub Actions', 'Azure', 'Sentry', 'Jest'],
  },
  {
    icon: '/scioly.png',
    title: 'Scio.ly',
    subtitle: 'Free Science Olympiad practice platform',
    link: 'https://scio.ly',
    date: 'Feb 2026 – Present',
    description: [
      '#1 Science Olympiad prep platform that helps competitors take practice tests for their events from 400,000+ real competition questions',
      'Completely free, with 10,000+ monthly users',
      'As founding developer, designed the question database and a Gemini-powered pipeline that ingests licensed tournament archives with ~98% accuracy',
      'Officially partnered with SoCal Science Olympiad',
      <>
        Led growth on{' '}
        <a href="https://www.instagram.com/scio.ly/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Instagram</a>
      </>,
    ],
    tags: ['Next.js', 'PostgreSQL', 'Drizzle', 'tRPC', 'Supabase', 'Gemini API'],
  },
  {
    icon: '/clicky-windows.svg',
    title: 'Clicky for Windows',
    subtitle: 'Open-source AI companion for the Windows desktop',
    link: 'https://github.com/Skumm00/clicky_windows',
    date: '',
    description: [
      'AI desktop companion that sees your screen, answers typed or spoken questions, and points to what you need to click',
      'Added Gemini support alongside Claude for understanding the screen, with AssemblyAI for speech-to-text and ElevenLabs for optional voice replies',
    ],
    tags: ['C#', '.NET 8', 'WPF', 'Win32', 'Gemini API', 'Claude API', 'AssemblyAI', 'ElevenLabs'],
  },
  {
    icon: '/hackclub.svg',
    title: 'Stardance Challenge',
    subtitle: (
      <>Backend for a Hack Club challenge run with <SiNasa role="img" aria-label="NASA" title="NASA" viewBox="0 8.5 24 7" className="inline align-middle relative -top-[1px] mr-[3px]" style={{ width: 48, height: 14 }} />, <SiAmd role="img" aria-label="AMD" title="AMD" viewBox="0 9 24 6" className="inline align-middle relative -top-[1px] mr-[3px]" style={{ width: 52, height: 13 }} />, and <span className="whitespace-nowrap"><SiGithub aria-hidden className="inline align-middle relative -top-[1px] mr-1" size={16} />GitHub</span></>
    ),
    link: 'https://stardance.hackclub.com/',
    date: 'Summer 2026',
    description: [
      'Contributed GitHub and Hackatime API integrations to an existing production Rails codebase',
      'Helped automate verification of participant code submissions and milestones',
    ],
    tags: ['Ruby on Rails', 'GitHub API', 'Hackatime API'],
  },
];

export default function Projects() {
  const { shouldBounce } = useNavigationBounce('projects');

  return (
    <main className="relative">
      <div className="relative z-10 mx-auto max-w-screen-sm px-4 sm:px-0">
        <div className="pt-16 sm:pt-24" />

        {/* Header */}
        <div className="text-sm sm:text-[0.95rem] leading-relaxed space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="underline underline-offset-[3px] font-extralight">◆ Projects</h1>
            <div className="flex items-center gap-2 font-extralight">
              <Link href="/" className="hover-underline-nudge">Home</Link>
              <span className="text-neutral-400 dark:text-neutral-600">|</span>
              <a href={asset("/resume.pdf")} target="_blank" rel="noopener noreferrer" className={`hover-underline-nudge ${shouldBounce('resume') ? 'nav-bounce-delayed' : ''}`}>Resume</a>
            </div>
          </div>
        </div>

        <div className="h-4" />

        {/* Project Items */}
        <div>
          {projectData.map((item, index) => (
            <ExpandableItem
              key={index}
              icon={item.icon}
              title={item.title}
              subtitle={item.subtitle}
              link={item.link}
              githubLink={item.githubLink}
              date={item.date}
              description={item.description}
              tags={item.tags}
            />
          ))}
        </div>

        <Footer />
      </div>
    </main>
  );
}
