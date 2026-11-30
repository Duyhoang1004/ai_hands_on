import cors from "cors";
import express, { type Request, type Response } from "express";
import { getMemberById, listMembers } from "./members-service.js";
import { RoleFilterSchema } from "./schemas.js";

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get("/health", (_req: Request, res: Response) => {
    res.status(200).json({ status: "ok" });
  });

  app.get("/api/members", (req: Request, res: Response) => {
    const roleParam = req.query.role;

    if (typeof roleParam === "string") {
      const parsedRole = RoleFilterSchema.safeParse(roleParam);
      if (!parsedRole.success) {
        res.status(400).json({
          error: "Invalid role filter. Expected All, PM, BA, FE, or BE.",
        });
        return;
      }

      res.status(200).json(listMembers(parsedRole.data));
      return;
    }

    res.status(200).json(listMembers("All"));
  });

  app.get("/api/members/:id", (req: Request, res: Response) => {
    const rawId = req.params.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    if (!id) {
      res.status(400).json({ error: "Member id is required" });
      return;
    }

    const member = getMemberById(id);
    if (!member) {
      res.status(404).json({ error: "Member not found" });
      return;
    }

    res.status(200).json({ member });
  });

  return app;
}
