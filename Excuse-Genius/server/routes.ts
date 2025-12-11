import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { generateExcuse, generateExcuseVariation } from "./openai";
import { insertExcuseSchema } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      const excuseCount = await storage.countUserExcuses(userId);
      res.json({ ...user, excuseCount });
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Excuses routes
  app.get("/api/excuses", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const excuses = await storage.getExcusesByUserId(userId);
      res.json(excuses);
    } catch (error) {
      console.error("Error fetching excuses:", error);
      res.status(500).json({ message: "Failed to fetch excuses" });
    }
  });

  app.post("/api/excuses/generate", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { category, context, tone, believability } = req.body;

      if (!category || !context || !tone) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      // Generate excuse using OpenAI
      const generated = await generateExcuse({
        category,
        context,
        tone,
        believability: believability || 70,
      });

      // Save to database
      const excuse = await storage.createExcuse({
        userId,
        excuse: generated.excuse,
        category,
        tone,
        context,
        believability: believability || 70,
        isFavorite: false,
      });

      res.json({
        ...excuse,
        tips: generated.tips,
      });
    } catch (error) {
      console.error("Error generating excuse:", error);
      res.status(500).json({ message: "Failed to generate excuse" });
    }
  });

  app.post("/api/excuses/:id/regenerate", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.claims.sub;

      const originalExcuse = await storage.getExcuseById(id);
      if (!originalExcuse) {
        return res.status(404).json({ message: "Excuse not found" });
      }

      if (originalExcuse.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      // Generate a variation
      const generated = await generateExcuseVariation(
        originalExcuse.excuse,
        originalExcuse.category,
        originalExcuse.tone
      );

      // Save new excuse
      const newExcuse = await storage.createExcuse({
        userId,
        excuse: generated.excuse,
        category: originalExcuse.category,
        tone: originalExcuse.tone,
        context: originalExcuse.context,
        believability: originalExcuse.believability,
        isFavorite: false,
      });

      res.json({
        ...newExcuse,
        tips: generated.tips,
      });
    } catch (error) {
      console.error("Error regenerating excuse:", error);
      res.status(500).json({ message: "Failed to regenerate excuse" });
    }
  });

  app.patch("/api/excuses/:id/favorite", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.claims.sub;

      const excuse = await storage.getExcuseById(id);
      if (!excuse) {
        return res.status(404).json({ message: "Excuse not found" });
      }

      if (excuse.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      const updated = await storage.toggleFavorite(id);
      res.json(updated);
    } catch (error) {
      console.error("Error toggling favorite:", error);
      res.status(500).json({ message: "Failed to update favorite status" });
    }
  });

  app.delete("/api/excuses/:id", isAuthenticated, async (req: any, res) => {
    try {
      const { id } = req.params;
      const userId = req.user.claims.sub;

      const excuse = await storage.getExcuseById(id);
      if (!excuse) {
        return res.status(404).json({ message: "Excuse not found" });
      }

      if (excuse.userId !== userId) {
        return res.status(403).json({ message: "Forbidden" });
      }

      await storage.deleteExcuse(id);
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting excuse:", error);
      res.status(500).json({ message: "Failed to delete excuse" });
    }
  });

  return httpServer;
}
