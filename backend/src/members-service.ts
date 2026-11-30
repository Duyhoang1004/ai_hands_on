import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  type Member,
  type RoleFilter,
  type TeamData,
  TeamDataSchema,
} from "./schemas.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SEED_PATH = path.resolve(__dirname, "data", "team-members-seed.json");

/**
 * Loads and validates the canonical team seed data at the boundary.
 */
export function getTeamData(): TeamData {
  const raw: unknown = JSON.parse(readFileSync(SEED_PATH, "utf-8"));
  return TeamDataSchema.parse(raw);
}

/**
 * Returns team metadata and members filtered by role.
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
