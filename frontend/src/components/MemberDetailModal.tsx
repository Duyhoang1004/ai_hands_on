import { useEffect } from "react";
import { Briefcase, FolderGit2, Github, Linkedin, Mail, X } from "lucide-react";
import type { Member } from "@/lib/schemas";

interface MemberDetailModalProps {
  member: Member | null;
  isLoading: boolean;
  error: string | null;
  onClose: () => void;
}

export function MemberDetailModal({
  member,
  isLoading,
  error,
  onClose,
}: MemberDetailModalProps) {
  useEffect(() => {
    if (!member && !isLoading && !error) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [member, isLoading, error, onClose]);

  if (!member && !isLoading && !error) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={member ? `Hồ sơ chi tiết của ${member.name}` : "Chi tiết thành viên"}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E293B]/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết thành viên"
          className="absolute right-4 top-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[#475569] transition-colors duration-200 hover:bg-[#E9EFF8] hover:text-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {isLoading && (
          <div className="space-y-4 py-6" aria-label="Đang tải chi tiết thành viên…">
            <div className="h-16 w-16 animate-pulse rounded-full bg-[#E9EFF8]" />
            <div className="h-6 w-48 animate-pulse rounded bg-[#E9EFF8]" />
            <div className="h-20 w-full animate-pulse rounded bg-[#E9EFF8]" />
          </div>
        )}

        {error && !isLoading && (
          <div className="py-6 text-center">
            <p className="text-sm font-medium text-[#DC2626]">{error}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 cursor-pointer rounded-lg bg-[#E9EFF8] px-4 py-2 text-sm font-semibold text-[#1E293B] hover:bg-[#CBD5E1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
            >
              Đóng
            </button>
          </div>
        )}

        {member && !isLoading && !error && (
          <div>
            <div className="flex items-center gap-4 pr-10">
              <img
                src={member.avatarUrl}
                alt={`Ảnh đại diện của ${member.name}`}
                width={64}
                height={64}
                className="h-16 w-16 shrink-0 rounded-full border border-[#E2E8F0] bg-[#E9EFF8] object-cover"
              />
              <div className="min-w-0">
                <span className="inline-block rounded-full border border-[#2563EB]/25 bg-[#EFF6FF] px-2.5 py-0.5 text-xs font-semibold text-[#1D4ED8]">
                  {member.role}
                </span>
                <h2 className="mt-1 truncate font-[family-name:var(--font-heading)] text-xl font-bold text-[#1E293B]">
                  {member.name}
                </h2>
                <p className="text-sm font-semibold text-[#2563EB]">{member.roleLabel}</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#475569]">{member.bio}</p>

            <div className="mt-6">
              <h3 className="flex items-center gap-2 font-[family-name:var(--font-heading)] text-sm font-semibold text-[#1E293B]">
                <Briefcase className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Kinh nghiệm</span>
              </h3>
              <p className="mt-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-[#475569]">
                {member.experience}
              </p>
            </div>

            <div className="mt-5">
              <h3 className="flex items-center gap-2 font-[family-name:var(--font-heading)] text-sm font-semibold text-[#1E293B]">
                <FolderGit2 className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                <span>Dự án tiêu biểu</span>
              </h3>
              <ul className="mt-2 space-y-2.5">
                {member.featuredProjects.map((project) => (
                  <li
                    key={project.name}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
                  >
                    <p className="text-sm font-semibold text-[#1E293B]">{project.name}</p>
                    <p className="text-xs font-medium text-[#2563EB]">{project.role}</p>
                    <p className="mt-1.5 text-sm text-[#475569]">{project.summary}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#E2E8F0] pt-5">
              <h3 className="font-[family-name:var(--font-heading)] text-sm font-semibold text-[#1E293B]">
                Thông tin liên hệ
              </h3>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${member.contactLinks.email}`}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1D4ED8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="break-all">{member.contactLinks.email}</span>
                </a>

                <a
                  href={member.contactLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#1E293B] transition-colors duration-200 hover:bg-[#E9EFF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Linkedin className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={member.contactLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#1E293B] transition-colors duration-200 hover:bg-[#E9EFF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <Github className="h-4 w-4 text-[#1E293B]" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
