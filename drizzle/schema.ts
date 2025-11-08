import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Stores user progress through the narrative experience
 */
export const narrativeProgress = mysqlTable("narrative_progress", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  currentAct: int("currentAct").notNull().default(1), // 1, 2, or 3
  currentScene: int("currentScene").notNull().default(0),
  isCompleted: boolean("isCompleted").notNull().default(false),
  endingType: varchar("endingType", { length: 64 }), // 'embrace', 'transcend', etc.
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type NarrativeProgress = typeof narrativeProgress.$inferSelect;
export type InsertNarrativeProgress = typeof narrativeProgress.$inferInsert;

/**
 * Records individual choices made by users
 */
export const userChoices = mysqlTable("user_choices", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  sceneId: varchar("sceneId", { length: 128 }).notNull(), // e.g., 'act1_scene3'
  choiceKey: varchar("choiceKey", { length: 128 }).notNull(), // e.g., 'identity_choice'
  choiceValue: text("choiceValue").notNull(), // The actual choice text or identifier
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

export type UserChoice = typeof userChoices.$inferSelect;
export type InsertUserChoice = typeof userChoices.$inferInsert;

/**
 * Stores AI-generated narrative content for caching and consistency
 */
export const narrativeCache = mysqlTable("narrative_cache", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  sceneId: varchar("sceneId", { length: 128 }).notNull(),
  contentType: varchar("contentType", { length: 64 }).notNull(), // 'narration', 'character_dialogue', etc.
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type NarrativeCache = typeof narrativeCache.$inferSelect;
export type InsertNarrativeCache = typeof narrativeCache.$inferInsert;
