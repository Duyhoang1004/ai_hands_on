import { ArrowDown, CheckCircle2, Layers, Mail, Sparkles } from "lucide-react";
import type { TeamInfo } from "@/lib/schemas";

interface HeroSectionProps {
  team: TeamInfo;
}

const TEAM_PILLARS = [
  { label: "4 Vai trò chuyên trách", detail: "PM · BA · FE · BE" },
  { label: "Dữ liệu API động", detail: "Express + Zod Contract" },
  { label: "Chuẩn giao hàng MVP", detail: "Responsive & Accessible" },
] as const;

export function HeroSection({ team }: HeroSectionProps) {
  return (
    <>
      <nav
        aria-label="Điều hướng chính"
        className="sticky top-0 z-40 border-b border-[#E2E8F0]/80 bg-white/80 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 font-[family-name:var(--font-heading)] text-base font-bold text-[#1E293B] focus-visible:rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white shadow-sm">
              <Layers className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="truncate">{team.name}</span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href="#team-members"
              className="hidden rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-colors duration-200 hover:bg-[#E9EFF8] hover:text-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] sm:inline-flex"
            >
              Đội ngũ
            </a>
            <a
              href={`mailto:${team.contactEmail}`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Liên hệ ngay</span>
            </a>
          </div>
        </div>
      </nav>

      <header className="relative overflow-hidden border-b border-[#E2E8F0] bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#FFF7ED]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#3B82F6]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-[#EA580C]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#2563EB] shadow-xs backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Team Profile · PM · BA · FE · BE</span>
          </div>

          <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-heading)] text-3xl font-bold tracking-tight text-[#1E293B] [text-wrap:balance] sm:text-5xl sm:leading-[1.15]">
            {team.name}
          </h1>

          <p className="mt-4 max-w-2xl text-lg font-semibold leading-snug text-[#2563EB] [text-wrap:pretty] sm:text-xl">
            {team.slogan}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
            {team.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#team-members"
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#2563EB]/20 transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <span>Khám phá đội ngũ</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={`mailto:${team.contactEmail}`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white/90 px-5 py-3 text-sm font-semibold text-[#1E293B] shadow-xs backdrop-blur-sm transition-colors duration-200 hover:border-[#2563EB]/40 hover:bg-[#E9EFF8]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
            >
              <Mail className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span className="break-all">Liên hệ: {team.contactEmail}</span>
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {TEAM_PILLARS.map((pillar) => (
              <div
                key={pillar.label}
                className="flex items-start gap-3 rounded-2xl border border-white/80 bg-white/75 p-4 shadow-xs backdrop-blur-md"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#475569]">
                    {pillar.label}
                  </dt>
                  <dd className="mt-0.5 font-[family-name:var(--font-heading)] text-sm font-bold text-[#1E293B]">
                    {pillar.detail}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </header>
    </>
  );
}
