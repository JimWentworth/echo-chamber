import { eq, and, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users, 
  narrativeProgress, 
  userChoices, 
  narrativeCache,
  InsertNarrativeProgress,
  InsertUserChoice,
  InsertNarrativeCache
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Narrative Progress Functions
export async function getNarrativeProgress(userId: number) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db
    .select()
    .from(narrativeProgress)
    .where(eq(narrativeProgress.userId, userId))
    .limit(1);
    
  return result.length > 0 ? result[0] : null;
}

export async function createNarrativeProgress(data: InsertNarrativeProgress) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(narrativeProgress).values(data);
}

export async function updateNarrativeProgress(
  userId: number, 
  updates: Partial<InsertNarrativeProgress>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db
    .update(narrativeProgress)
    .set(updates)
    .where(eq(narrativeProgress.userId, userId));
}

// User Choice Functions
export async function recordUserChoice(choice: InsertUserChoice) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(userChoices).values(choice);
}

export async function getUserChoices(userId: number) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(userChoices)
    .where(eq(userChoices.userId, userId))
    .orderBy(userChoices.timestamp);
}

export async function getUserChoiceForScene(userId: number, sceneId: string) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db
    .select()
    .from(userChoices)
    .where(
      and(
        eq(userChoices.userId, userId),
        eq(userChoices.sceneId, sceneId)
      )
    )
    .orderBy(desc(userChoices.timestamp))
    .limit(1);
    
  return result.length > 0 ? result[0] : null;
}

// Narrative Cache Functions
export async function getCachedNarrative(
  userId: number, 
  sceneId: string, 
  contentType: string
) {
  const db = await getDb();
  if (!db) return null;
  
  const result = await db
    .select()
    .from(narrativeCache)
    .where(
      and(
        eq(narrativeCache.userId, userId),
        eq(narrativeCache.sceneId, sceneId),
        eq(narrativeCache.contentType, contentType)
      )
    )
    .limit(1);
    
  return result.length > 0 ? result[0] : null;
}

export async function cacheNarrative(data: InsertNarrativeCache) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(narrativeCache).values(data);
}
