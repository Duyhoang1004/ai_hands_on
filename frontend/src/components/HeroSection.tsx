import { ArrowDown, Mail, Sparkles } from "lucide-react";
import type { TeamInfo } from "@/lib/schemas";

interface HeroSectionProps {
  team: TeamInfo;
}

export function HeroSection({ team }: HeroSectionProps) {
  return (
    <header className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-indigo-950/50 via-slate-950 to-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Team Profile · PM · BA · FE · BE</span>
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-5xl">
          {team.name}
        </h1>

        <p className="mt-4 max-w-3xl text-lg font-medium text-indigo-200 sm:text-xl">
          {team.slogan}
        </p>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {team.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#team-members"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <span>Khám phá đội ngũ</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={`mailto:${team.contactEmail}`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-500"
          >
            <Mail className="h-4 w-4 text-indigo-400" aria-hidden="true" />
            <span>Liên hệ: {team.contactEmail}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
