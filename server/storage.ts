import { scores, type Score, type InsertScore } from "@shared/schema";
import { db } from "./db";
import { desc } from "drizzle-orm";

export interface IStorage {
  insertScore(data: InsertScore): Promise<Score>;
  getLeaderboard(limit?: number): Promise<Score[]>;
}

export class DatabaseStorage implements IStorage {
  async insertScore(data: InsertScore): Promise<Score> {
    const [result] = await db.insert(scores).values(data).returning();
    return result;
  }

  async getLeaderboard(limit = 50): Promise<Score[]> {
    return db.select().from(scores).orderBy(desc(scores.score)).limit(limit);
  }
}

export const storage = new DatabaseStorage();
