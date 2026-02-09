import { db } from "./db";
import { scores } from "@shared/schema";
import { sql } from "drizzle-orm";

export async function seedDatabase() {
  const existing = await db.select({ count: sql<number>`count(*)::int` }).from(scores);
  if (existing[0].count > 0) return;

  const seedData = [
    { nickname: "NovaPilot", score: 48200, difficulty: "galaxy_commander", level: 12, lines: 96 },
    { nickname: "StarDrifter", score: 35800, difficulty: "ranger", level: 10, lines: 82 },
    { nickname: "CosmicRay", score: 31500, difficulty: "galaxy_commander", level: 9, lines: 71 },
    { nickname: "Nebula99", score: 27400, difficulty: "ranger", level: 8, lines: 65 },
    { nickname: "VoidWalker", score: 22100, difficulty: "ranger", level: 7, lines: 58 },
    { nickname: "AstroKid", score: 18600, difficulty: "space_cadet", level: 8, lines: 72 },
    { nickname: "PhotonX", score: 15300, difficulty: "ranger", level: 6, lines: 48 },
    { nickname: "DarkMatter", score: 12800, difficulty: "galaxy_commander", level: 5, lines: 35 },
    { nickname: "LunarEcho", score: 9500, difficulty: "space_cadet", level: 6, lines: 52 },
    { nickname: "ZeroGrav", score: 7200, difficulty: "space_cadet", level: 5, lines: 41 },
  ];

  await db.insert(scores).values(seedData);
  console.log("Seeded leaderboard with sample data");
}
