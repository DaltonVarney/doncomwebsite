import type { Express } from "express";
import { createServer } from "http";
import { storage } from "./storage";
import { insertSubscriberSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { ZodError } from "zod";

export async function registerRoutes(app: Express) {
  app.post("/api/subscribe", async (req, res) => {
    try {
      const data = insertSubscriberSchema.parse(req.body);
      const subscriber = await storage.createSubscriber(data);
      res.json(subscriber);
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({ message: fromZodError(error).message });
      } else {
        console.error('Server error:', error);
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  return createServer(app);
}