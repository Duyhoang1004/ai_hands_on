import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TeamWebsiteClient } from "@/components/TeamWebsiteClient";
import seedData from "@/data/team-members-seed.json";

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
            team: seedData.team,
            members: seedData.members.filter((m) => m.role === "FE"),
          }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify(seedData), { status: 200 });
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
          JSON.stringify({ member: seedData.members[0] }),
          { status: 200 }
        );
      }
      return new Response(JSON.stringify(seedData), { status: 200 });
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
      return new Response(JSON.stringify(seedData), { status: 200 });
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
