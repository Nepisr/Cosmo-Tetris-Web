import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertScoreSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/score", async (req, res) => {
    try {
      const parsed = insertScoreSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid score data", errors: parsed.error.flatten() });
      }
      const score = await storage.insertScore(parsed.data);
      return res.status(201).json(score);
    } catch (error) {
      console.error("Error saving score:", error);
      return res.status(500).json({ message: "Failed to save score" });
    }
  });

  app.get("/api/leaderboard", async (_req, res) => {
    try {
      const leaderboard = await storage.getLeaderboard(50);
      return res.json(leaderboard);
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      return res.status(500).json({ message: "Failed to fetch leaderboard" });
    }
  });

  return httpServer;
}
