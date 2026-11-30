"use client";

import { useCallback, useEffect, useState } from "react";
import { Mail } from "lucide-react";
import { ErrorFallback } from "@/components/ErrorFallback";
import { HeroSection } from "@/components/HeroSection";
import { MemberCard } from "@/components/MemberCard";
import { MemberDetailModal } from "@/components/MemberDetailModal";
import { MembersSkeleton } from "@/components/MembersSkeleton";
import { RoleFilter } from "@/components/RoleFilter";
import {
  type Member,
  MemberDetailResponseSchema,
  MembersResponseSchema,
  type RoleFilter as RoleFilterType,
  type TeamInfo,
} from "@/lib/schemas";

const FALLBACK_TEAM: TeamInfo = {
  name: "AI Thực Chiến Team",
  slogan: "Xây dựng sản phẩm số tinh gọn — Chuẩn quy trình từ Requirement đến Production",
  description:
    "Nhóm 4 thành viên phối hợp liên chức năng (PM, BA, FE, BE) áp dụng quy trình SDLC hiện đại.",
  contactEmail: "nguyenduyhoang100406@gmail.com",
  projectUrl: "https://github.com/users/Duyhoang1004/projects/2",
};

export function TeamWebsiteClient() {
  const [team, setTeam] = useState<TeamInfo>(FALLBACK_TEAM);
  const [members, setMembers] = useState<Member[]>([]);
  const [selectedRole, setSelectedRole] = useState<RoleFilterType>("All");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isDetailLoading, setIsDetailLoading] = useState<boolean>(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const fetchMembers = useCallback(async (role: RoleFilterType) => {
    setIsLoading(true);
    setError(null);

    try {
      const query = role === "All" ? "" : `?role=${encodeURIComponent(role)}`;
      const response = await fetch(`/api/members${query}`);
      if (!response.ok) {
        throw new Error(`API trả về mã lỗi ${response.status}`);
      }

      const raw: unknown = await response.json();
      const parsed = MembersResponseSchema.parse(raw);
      setTeam(parsed.team);
      setMembers(parsed.members);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Đã xảy ra lỗi kết nối máy chủ.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchMembers(selectedRole);
  }, [fetchMembers, selectedRole]);

  const handleSelectMember = async (memberId: string) => {
    setIsDetailLoading(true);
    setDetailError(null);
    setSelectedMember(null);

    try {
      const response = await fetch(`/api/members/${encodeURIComponent(memberId)}`);
      if (!response.ok) {
        throw new Error(`Không thể tải hồ sơ thành viên (${response.status})`);
      }

      const raw: unknown = await response.json();
      const parsed = MemberDetailResponseSchema.parse(raw);
      setSelectedMember(parsed.member);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Không thể tải chi tiết thành viên.";
      setDetailError(message);
    } finally {
      setIsDetailLoading(false);
    }
  };

  const handleCloseDetail = () => {
    setSelectedMember(null);
    setIsDetailLoading(false);
    setDetailError(null);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B]">
      <HeroSection team={team} />

      <main
        id="team-members"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold text-[#1E293B] [text-wrap:balance] sm:text-3xl">
                Thành viên đội ngũ
              </h2>
              {!isLoading && !error && (
                <span className="rounded-full bg-[#E9EFF8] px-3 py-0.5 text-xs font-semibold tabular-nums text-[#2563EB]">
                  {members.length} thành viên
                </span>
              )}
            </div>
            <p className="mt-1.5 text-sm text-[#475569]">
              Chọn vai trò để lọc nhanh hoặc nhấn Xem chi tiết để xem hồ sơ đầy đủ.
            </p>
          </div>

          <RoleFilter
            selectedRole={selectedRole}
            onSelectRole={(role) => setSelectedRole(role)}
          />
        </div>

        <div aria-live="polite" className="sr-only">
          {isLoading
            ? "Đang tải danh sách thành viên…"
            : `Đang hiển thị ${members.length} thành viên.`}
        </div>

        {isLoading && <MembersSkeleton />}

        {!isLoading && error && (
          <ErrorFallback
            message={error}
            onRetry={() => {
              void fetchMembers(selectedRole);
            }}
          />
        )}

        {!isLoading && !error && members.length === 0 && (
          <div className="rounded-2xl border border-[#E2E8F0] bg-white px-6 py-12 text-center">
            <p className="text-sm font-medium text-[#475569]">
              Không tìm thấy thành viên phù hợp với bộ lọc hiện tại.
            </p>
          </div>
        )}

        {!isLoading && !error && members.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member) => (
              <MemberCard
                key={member.id}
                member={member}
                onSelectMember={(id) => {
                  void handleSelectMember(id);
                }}
              />
            ))}
          </div>
        )}

        <section
          aria-label="Kêu gọi hợp tác"
          className="mt-16 rounded-3xl border border-[#E2E8F0] bg-gradient-to-r from-[#2563EB] to-[#3B82F6] p-8 text-white shadow-lg sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <h2 className="font-[family-name:var(--font-heading)] text-2xl font-bold [text-wrap:balance]">
                Sẵn sàng đồng hành cùng dự án của bạn
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-blue-50 sm:text-base">
                Liên hệ trực tiếp với đội ngũ PM, BA, FE, BE để trao đổi yêu cầu sản phẩm và kế hoạch triển khai.
              </p>
            </div>
            <a
              href={`mailto:${team.contactEmail}`}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#1E293B] shadow-sm transition-colors duration-200 hover:bg-[#FFF7ED] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2563EB]"
            >
              <Mail className="h-4 w-4 text-[#EA580C]" aria-hidden="true" />
              <span>{team.contactEmail}</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E8F0] bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[#475569] sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {team.name}. Built with open-sdlc-skills.</p>
          <a
            href={`mailto:${team.contactEmail}`}
            className="font-semibold text-[#2563EB] hover:underline focus-visible:rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            {team.contactEmail}
          </a>
        </div>
      </footer>

      <MemberDetailModal
        member={selectedMember}
        isLoading={isDetailLoading}
        error={detailError}
        onClose={handleCloseDetail}
      />
    </div>
  );
}
