import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TeamWebsiteClient } from "@/components/TeamWebsiteClient";

const MOCK_SEED_DATA = {
  team: {
    name: "AI Thực Chiến Team",
    slogan: "Xây dựng sản phẩm số tinh gọn — Chuẩn quy trình từ Requirement đến Production",
    description: "Nhóm 4 thành viên phối hợp liên chức năng (PM, BA, FE, BE).",
    contactEmail: "nguyenduyhoang100406@gmail.com",
    projectUrl: "https://github.com/users/Duyhoang1004/projects/2",
  },
  members: [
    {
      id: "pm-01",
      name: "Nguyễn Duy Hoàng",
      role: "PM",
      roleLabel: "Product / Project Manager",
      avatarUrl: "https://avatars.githubusercontent.com/Duyhoang1004",
      bio: "Điều phối phạm vi MVP.",
      skills: ["Product Strategy", "GitHub Projects"],
      experience: "Điều phối Sprint 1 cho dự án Profile Website giới thiệu Team.",
      featuredProjects: [
        {
          name: "Profile Website giới thiệu Team",
          role: "Product / Project Manager",
          summary: "Chốt phạm vi MVP.",
        },
      ],
      contactLinks: {
        email: "nguyenduyhoang100406@gmail.com",
        linkedin: "https://www.linkedin.com/in/duyhoang1004",
        github: "https://github.com/Duyhoang1004",
      },
    },
    {
      id: "ba-01",
      name: "Trần Minh Anh",
      role: "BA",
      roleLabel: "Business Analyst",
      avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=MinhAnhBA",
      bio: "Phân tích nghiệp vụ.",
      skills: ["SRS / PRD"],
      experience: "Chuẩn hóa AC1-AC5.",
      featuredProjects: [
        {
          name: "Profile Website giới thiệu Team",
          role: "Business Analyst",
          summary: "Chuẩn hóa AC.",
        },
      ],
      contactLinks: {
        email: "nguyenduyhoang100406@gmail.com",
        linkedin: "https://www.linkedin.com",
        github: "https://github.com/Duyhoang1004",
      },
    },
    {
      id: "fe-01",
      name: "Lê Quang Huy",
      role: "FE",
      roleLabel: "Frontend Developer",
      avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=QuangHuyFE",
      bio: "Xây dựng giao diện Responsive.",
      skills: ["Next.js", "Tailwind CSS"],
      experience: "Phát triển giao diện FE.",
      featuredProjects: [
        {
          name: "Profile Website giới thiệu Team",
          role: "Frontend Developer",
          summary: "Triển khai UI.",
        },
      ],
      contactLinks: {
        email: "nguyenduyhoang100406@gmail.com",
        linkedin: "https://www.linkedin.com",
        github: "https://github.com/Duyhoang1004",
      },
    },
    {
      id: "be-01",
      name: "Phạm Đức Thắng",
      role: "BE",
      roleLabel: "Backend Developer",
      avatarUrl: "https://api.dicebear.com/9.x/avataaars/svg?seed=DucThangBE",
      bio: "Thiết kế Data Schema.",
      skills: ["Express", "RESTful API"],
      experience: "Xây dựng Backend API.",
      featuredProjects: [
        {
          name: "Profile Website giới thiệu Team",
          role: "Backend Developer",
          summary: "Xây dựng API.",
        },
      ],
      contactLinks: {
        email: "nguyenduyhoang100406@gmail.com",
        linkedin: "https://www.linkedin.com",
        github: "https://github.com/Duyhoang1004",
      },
    },
  ],
};

describe("TeamWebsiteClient (US-01, US-03, US-04, US-05)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("US-01 & US-03: renders Hero, 4 member cards, and filters by role", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
      const url = String(input);
      if (url.includes("?role=FE")) {
        return new Response(
          JSON.stringify({
            team: MOCK_SEED_DATA.team,
            members: MOCK_SEED_DATA.members.filter((m) => m.role === "FE"),
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify(MOCK_SEED_DATA), { status: 200 });
    });

    render(<TeamWebsiteClient />);

    expect(
      screen.getByRole("status", { name: /Đang tải danh sách thành viên/i })
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Duy Hoàng")).toBeInTheDocument();
    });

    expect(screen.getByText("Trần Minh Anh")).toBeInTheDocument();
    expect(screen.getByText("Lê Quang Huy")).toBeInTheDocument();
    expect(screen.getByText("Phạm Đức Thắng")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Khám phá đội ngũ/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("tab", { name: "FE" }));

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith("/api/members?role=FE");
      expect(screen.queryByText("Nguyễn Duy Hoàng")).not.toBeInTheDocument();
    });
    expect(screen.getByText("Lê Quang Huy")).toBeInTheDocument();
  });

  it("US-04: opens Member Detail modal with experience, featured project and contact email", async () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith("/api/members/pm-01")) {
        return new Response(
          JSON.stringify({ member: MOCK_SEED_DATA.members[0] }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify(MOCK_SEED_DATA), { status: 200 });
    });

    render(<TeamWebsiteClient />);

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Duy Hoàng")).toBeInTheDocument();
    });

    const detailButtons = screen.getAllByRole("button", { name: /Xem chi tiết/i });
    fireEvent.click(detailButtons[0]!);

    await waitFor(() => {
      const dialog = screen.getByRole("dialog");
      expect(dialog).toBeInTheDocument();
      expect(within(dialog).getByText("Profile Website giới thiệu Team")).toBeInTheDocument();
      expect(
        within(dialog).getByRole("link", { name: /nguyenduyhoang100406@gmail.com/i })
      ).toHaveAttribute("href", "mailto:nguyenduyhoang100406@gmail.com");
    });
  });

  it("US-05: shows error fallback on API failure and recovers on retry", async () => {
    let shouldFail = true;
    vi.spyOn(globalThis, "fetch").mockImplementation(async () => {
      if (shouldFail) {
        return new Response(JSON.stringify({ error: "Server error" }), {
          status: 500,
        });
      }
      return new Response(JSON.stringify(MOCK_SEED_DATA), { status: 200 });
    });

    render(<TeamWebsiteClient />);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toBeInTheDocument();
    });

    shouldFail = false;
    fireEvent.click(screen.getByRole("button", { name: /Thử lại/i }));

    await waitFor(() => {
      expect(screen.getByText("Nguyễn Duy Hoàng")).toBeInTheDocument();
    });
  });
});
