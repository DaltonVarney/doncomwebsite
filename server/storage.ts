import { drizzle } from "drizzle-orm/node-postgres";
import { subscribers, type Subscriber, type InsertSubscriber } from "@shared/schema";
import { Pool } from "pg";

export interface IStorage {
  createSubscriber(subscriber: InsertSubscriber): Promise<Subscriber>;
}

export class PostgresStorage implements IStorage {
  private static pool: Pool;
  private static db: ReturnType<typeof drizzle>;

  constructor() {
    if (!PostgresStorage.pool) {
      PostgresStorage.pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        max: 20, // Maximum number of clients in the pool
        idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
        connectionTimeoutMillis: 2000, // Return an error after 2 seconds if connection could not be established
      });

      PostgresStorage.pool.on('error', (err) => {
        console.error('Unexpected error on idle client', err);
      });

      PostgresStorage.db = drizzle(PostgresStorage.pool);
    }
  }

  async createSubscriber(insertSubscriber: InsertSubscriber): Promise<Subscriber> {
    try {
      const [subscriber] = await PostgresStorage.db.insert(subscribers)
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