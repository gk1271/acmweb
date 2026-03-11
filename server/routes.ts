import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/dummy", async (req, res) => {
    const dummies = await storage.getDummies();
    res.json(dummies);
  });

  return httpServer;
}
