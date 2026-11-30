import { ArrowUpRight } from "lucide-react";
import type { Member, MemberRole } from "@/lib/schemas";

const ROLE_BADGE_STYLES: Record<MemberRole, string> = {
  PM: "border-[#EA580C]/25 bg-[#FFF7ED] text-[#C2410C]",
  BA: "border-emerald-600/25 bg-emerald-50 text-emerald-700",
  FE: "border-[#2563EB]/25 bg-[#EFF6FF] text-[#1D4ED8]",
  BE: "border-violet-600/25 bg-violet-50 text-violet-700",
};

interface MemberCardProps {
  member: Member;
  onSelectMember: (memberId: string) => void;
}

export function MemberCard({ member, onSelectMember }: MemberCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/50 hover:shadow-md">
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-4">
          <img
            src={member.avatarUrl}
            alt={`Ảnh đại diện của ${member.name}`}
            width={56}
            height={56}
            loading="lazy"
            className="h-14 w-14 shrink-0 rounded-full border border-[#E2E8F0] bg-[#E9EFF8] object-cover"
          />
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${ROLE_BADGE_STYLES[member.role]}`}
          >
            {member.role}
          </span>
        </div>

        <h3 className="mt-4 truncate font-[family-name:var(--font-heading)] text-lg font-semibold text-[#1E293B]">
          {member.name}
        </h3>
        <p className="text-xs font-semibold text-[#2563EB]">{member.roleLabel}</p>

        <p className="mt-3 text-sm leading-relaxed text-[#475569]">{member.bio}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Kỹ năng nổi bật">
          {member.skills.map((skill) => (
            <li
              key={skill}
              className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#475569]"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <button
        type="button"
        onClick={() => onSelectMember(member.id)}
        className="mt-6 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#1E293B] transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
      >
        <span>Xem chi tiết</span>
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </article>
  );
}
