import { z } from "zod";

export const MemberRoleSchema = z.enum(["PM", "BA", "FE", "BE"]);
export type MemberRole = z.infer<typeof MemberRoleSchema>;

export const RoleFilterSchema = z.enum(["All", "PM", "BA", "FE", "BE"]);
export type RoleFilter = z.infer<typeof RoleFilterSchema>;

export const FeaturedProjectSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  summary: z.string().min(1),
});

export const ContactLinksSchema = z.object({
  email: z.string().email(),
  linkedin: z.string().url(),
  github: z.string().url(),
});

export const MemberSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  role: MemberRoleSchema,
  roleLabel: z.string().min(1),
  avatarUrl: z.string().url(),
  bio: z.string().min(1),
  skills: z.array(z.string().min(1)).min(1),
  experience: z.string().min(1),
  featuredProjects: z.array(FeaturedProjectSchema).min(1),
  contactLinks: ContactLinksSchema,
});

export const TeamInfoSchema = z.object({
  name: z.string().min(1),
  slogan: z.string().min(1),
  description: z.string().min(1),
  contactEmail: z.string().email(),
  projectUrl: z.string().url(),
});

export const TeamDataSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberSchema).length(4),
});

export const MembersResponseSchema = z.object({
  team: TeamInfoSchema,
  members: z.array(MemberSchema),
});

export const MemberDetailResponseSchema = z.object({
  member: MemberSchema,
});

export type FeaturedProject = z.infer<typeof FeaturedProjectSchema>;
export type ContactLinks = z.infer<typeof ContactLinksSchema>;
export type Member = z.infer<typeof MemberSchema>;
export type TeamInfo = z.infer<typeof TeamInfoSchema>;
export type TeamData = z.infer<typeof TeamDataSchema>;
export type MembersResponse = z.infer<typeof MembersResponseSchema>;
export type MemberDetailResponse = z.infer<typeof MemberDetailResponseSchema>;
