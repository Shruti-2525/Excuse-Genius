import {
  users,
  excuses,
  type User,
  type UpsertUser,
  type Excuse,
  type InsertExcuse,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Excuse operations
  getExcusesByUserId(userId: string): Promise<Excuse[]>;
  getExcuseById(id: string): Promise<Excuse | undefined>;
  createExcuse(excuse: InsertExcuse): Promise<Excuse>;
  updateExcuse(id: string, data: Partial<InsertExcuse>): Promise<Excuse | undefined>;
  deleteExcuse(id: string): Promise<boolean>;
  toggleFavorite(id: string): Promise<Excuse | undefined>;
  countUserExcuses(userId: string): Promise<number>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Excuse operations
  async getExcusesByUserId(userId: string): Promise<Excuse[]> {
    return await db
      .select()
      .from(excuses)
      .where(eq(excuses.userId, userId))
      .orderBy(desc(excuses.createdAt));
  }

  async getExcuseById(id: string): Promise<Excuse | undefined> {
    const [excuse] = await db.select().from(excuses).where(eq(excuses.id, id));
    return excuse;
  }

  async createExcuse(excuse: InsertExcuse): Promise<Excuse> {
    const [newExcuse] = await db
      .insert(excuses)
      .values(excuse)
      .returning();
    return newExcuse;
  }

  async updateExcuse(id: string, data: Partial<InsertExcuse>): Promise<Excuse | undefined> {
    const [updated] = await db
      .update(excuses)
      .set(data)
      .where(eq(excuses.id, id))
      .returning();
    return updated;
  }

  async deleteExcuse(id: string): Promise<boolean> {
    const result = await db.delete(excuses).where(eq(excuses.id, id));
    return true;
  }

  async toggleFavorite(id: string): Promise<Excuse | undefined> {
    const excuse = await this.getExcuseById(id);
    if (!excuse) return undefined;
    
    const [updated] = await db
      .update(excuses)
      .set({ isFavorite: !excuse.isFavorite })
      .where(eq(excuses.id, id))
      .returning();
    return updated;
  }

  async countUserExcuses(userId: string): Promise<number> {
    const result = await db
      .select()
      .from(excuses)
      .where(eq(excuses.userId, userId));
    return result.length;
  }
}

export const storage = new DatabaseStorage();
