import { ArrowUpRight } from "lucide-react";
import type { Member, MemberRole } from "@/lib/schemas";

const ROLE_BADGE_STYLES: Record<MemberRole, string> = {
  PM: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  BA: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  FE: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  BE: "border-violet-500/30 bg-violet-500/10 text-violet-300",
};

interface MemberCardProps {
  member: Member;
  onSelectMember: (memberId: string) => void;
}

export function MemberCard({ member, onSelectMember }: MemberCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition hover:border-indigo-500/50 hover:bg-slate-900">
      <div>
        <div className="flex items-start justify-between gap-4">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện của ${member.name}`}
            className="h-14 w-14 rounded-full border border-slate-700 bg-slate-800 object-cover"
          />
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${ROLE_BADGE_STYLES[member.role]}`}
          >
            {member.role}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-semibold text-white">{member.name}</h3>
        <p className="text-xs font-medium text-indigo-300">{member.roleLabel}</p>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">{member.bio}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Kỹ năng nổi bật">
          {member.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 text-xs text-slate-300"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onSelectMember(member.id)}
        className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800/70 px-4 py-2.5 text-sm font-medium text-white transition hover:border-indigo-500 hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        <span>Xem chi tiết</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}
