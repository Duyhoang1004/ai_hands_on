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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng chi tiết thành viên"
          className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <X className="h-5 w-5" />
        </button>

        {isLoading && (
          <div className="space-y-4 py-6" aria-label="Đang tải chi tiết thành viên">
            <div className="h-14 w-14 animate-pulse rounded-full bg-slate-800" />
            <div className="h-6 w-48 animate-pulse rounded bg-slate-800" />
            <div className="h-20 w-full animate-pulse rounded bg-slate-800" />
          </div>
        )}

        {error && !isLoading && (
          <div className="py-6 text-center">
            <p className="text-sm text-rose-300">{error}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 rounded-lg bg-slate-800 px-4 py-2 text-sm text-white hover:bg-slate-700"
            >
              Đóng
            </button>
          </div>
        )}

        {member && !isLoading && !error && (
          <div>
            <div className="flex items-center gap-4 pr-8">
              <img
                src={member.avatarUrl}
                alt={`Ảnh đại diện của ${member.name}`}
                className="h-16 w-16 rounded-full border border-slate-700 bg-slate-800 object-cover"
              />
              <div>
                <span className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-semibold text-indigo-300">
                  {member.role}
                </span>
                <h2 className="mt-1 text-xl font-bold text-white">{member.name}</h2>
                <p className="text-sm text-indigo-300">{member.roleLabel}</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">{member.bio}</p>

            <div className="mt-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Briefcase className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <span>Kinh nghiệm</span>
              </h3>
              <p className="mt-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5 text-sm leading-relaxed text-slate-300">
                {member.experience}
              </p>
            </div>

            <div className="mt-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <FolderGit2 className="h-4 w-4 text-indigo-400" aria-hidden="true" />
                <span>Dự án tiêu biểu</span>
              </h3>
              <ul className="mt-2 space-y-2.5">
                {member.featuredProjects.map((project) => (
                  <li
                    key={project.name}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5"
                  >
                    <p className="text-sm font-semibold text-white">{project.name}</p>
                    <p className="text-xs text-indigo-300">{project.role}</p>
                    <p className="mt-1.5 text-sm text-slate-300">{project.summary}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <h3 className="text-sm font-semibold text-white">Thông tin liên hệ</h3>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={`mailto:${member.contactLinks.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{member.contactLinks.email}</span>
                </a>

                <a
                  href={member.contactLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={member.contactLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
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
