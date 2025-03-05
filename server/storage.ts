import { subscribers, type Subscriber, type InsertSubscriber } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
}

export class PostgresStorage implements IStorage {
  async createSubscriber(insertSubscriber: InsertSubscriber): Promise<Subscriber> {
    try {
      const [subscriber] = await db.insert(subscribers)
        .values(insertSubscriber)
        .returning();
      return subscriber;
    } catch (error) {
      console.error('Error creating subscriber:', error);
      throw error;
    }
  }
}

// Singleton instance
export const storage = new PostgresStorage();