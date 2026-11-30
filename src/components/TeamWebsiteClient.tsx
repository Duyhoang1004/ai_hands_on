"use client";

import { useCallback, useEffect, useState } from "react";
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
    <div className="min-h-screen bg-slate-950">
      <HeroSection team={team} />

      <main
        id="team-members"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Thành viên đội ngũ
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Chọn vai trò để lọc nhanh hoặc nhấn Xem chi tiết để xem hồ sơ đầy đủ.
            </p>
          </div>

          <RoleFilter
            selectedRole={selectedRole}
            onSelectRole={(role) => setSelectedRole(role)}
          />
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

        {!isLoading && !error && (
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
      </main>

      <footer className="border-t border-slate-800/80 bg-slate-950 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 {team.name}. Built with open-sdlc-skills.</p>
          <a
            href={`mailto:${team.contactEmail}`}
            className="text-indigo-400 hover:text-indigo-300"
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
