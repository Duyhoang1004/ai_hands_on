import seedData from "@/data/team-members-seed.json";
import {
  type Member,
  type RoleFilter,
  type TeamData,
  TeamDataSchema,
} from "@/lib/schemas";

/**
 * Loads and validates the canonical team seed data at the boundary.
 */
export function getTeamData(): TeamData {
  return TeamDataSchema.parse(seedData);
}

/**
 * Returns team metadata and members filtered by role (or all members when role is "All" / omitted).
 */
export function listMembers(role?: RoleFilter): {
  team: TeamData["team"];
  members: Member[];
} {
  const data = getTeamData();
  if (!role || role === "All") {
    return data;
  }

  return {
    team: data.team,
    members: data.members.filter((member) => member.role === role),
  };
}

/**
 * Looks up a single member by ID; returns null if not found.
 */
export function getMemberById(id: string): Member | null {
  const data = getTeamData();
  return data.members.find((member) => member.id === id) ?? null;
}
