import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb, index, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull().default('User'),
  email: text("email"),
  bio: text("bio"),
  profilePhoto: text("profile_photo"), // base64 or URL
  condition: text("condition"), // 'ED' | 'PE' | null
  isSubscribed: boolean("is_subscribed").default(false).notNull(),
  isAdmin: boolean("is_admin").default(false).notNull(),
  subscriptionDate: timestamp("subscription_date"), // Day 1 starts from this date
  completedDays: jsonb("completed_days").default(sql`'[]'::jsonb`).notNull(), // array of day numbers
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const assessments = pgTable("assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  condition: text("condition").notNull(), // 'ED' or 'PE'
  answers: jsonb("answers").notNull(), // Record<number, string>
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const instructors = pgTable("instructors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  title: text("title").notNull(),
  imageUrl: text("image_url"),
  bio: text("bio"),
});

export const exercises = pgTable("exercises", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  duration: integer("duration").notNull(), // in seconds
  type: text("type").notNull(),
  description: text("description").notNull(),
  instructions: text("instructions").notNull(),
  videoUrl: text("video_url"),
  condition: text("condition").notNull(), // 'ED' | 'PE' | 'BOTH'
  level: integer("level").default(1).notNull(), // 1-5 for backwards compatibility
});

export const mealPlans = pgTable("meal_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: text("category").notNull(), // 'VITAMINS' | 'MINERALS' | 'CALCIUM' | 'PROTEIN'
  title: text("title").notNull(),
  description: text("description").notNull(),
  items: jsonb("items").notNull(), // string[]
  imageUrl: text("image_url"),
  condition: text("condition").notNull(), // 'ED' | 'PE' | 'BOTH'
});

export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  exerciseId: varchar("exercise_id").notNull().references(() => exercises.id, { onDelete: "cascade" }),
  completed: boolean("completed").default(false).notNull(),
  completedAt: timestamp("completed_at"),
  date: timestamp("date").defaultNow().notNull(),
});

export const dailyPlans = pgTable("daily_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").defaultNow().notNull(),
  exerciseIds: jsonb("exercise_ids").notNull(), // string[]
  mealIds: jsonb("meal_ids").notNull(), // string[] - meal categories
  completed: boolean("completed").default(false).notNull(),
});

// Daily mood/questionnaire responses
export const dailyMood = pgTable("daily_mood", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date").defaultNow().notNull(),
  mood: text("mood").notNull(), // 'excellent' | 'good' | 'fair' | 'poor'
  energy: integer("energy").notNull(), // 1-10
  confidence: integer("confidence").notNull(), // 1-10
  notes: text("notes"),
  answered: boolean("answered").default(false).notNull(),
});

// Weekly progress summary
export const weeklyProgress = pgTable("weekly_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  weekStart: timestamp("week_start").notNull(),
  weekEnd: timestamp("week_end").notNull(),
  exercisesCompleted: integer("exercises_completed").default(0).notNull(),
  moodsLogged: integer("moods_logged").default(0).notNull(),
  avgMood: text("avg_mood"),
  avgEnergy: integer("avg_energy"),
  avgConfidence: integer("avg_confidence"),
  improvement: text("improvement"), // 'high' | 'moderate' | 'low'
});

// Store Products
export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(), // in rupees
  originalPrice: integer("original_price"), // strike-through price
  imageEmoji: text("image_emoji").default('📦').notNull(),
  category: text("category").notNull(), // 'supplement' | 'device' | 'accessory'
  forCondition: text("for_condition").notNull(), // 'ED' | 'PE' | 'both'
  rating: real("rating").default(4.5).notNull(), // stored as decimal e.g. 4.5 stars
  reviews: integer("reviews").default(0).notNull(),
  bestseller: boolean("bestseller").default(false).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Personalized 30-Day Plans
export const personalizedPlans = pgTable("personalized_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  assessmentId: varchar("assessment_id").notNull().references(() => assessments.id, { onDelete: "cascade" }),
  condition: text("condition").notNull(), // 'ED' or 'PE'
  phase: text("phase").notNull(), // 'foundation' | 'strengthening' | 'performance' | 'stabilization'
  dayPlan: jsonb("day_plan").notNull(), // { dayNumber, morning, exercises, breathing, lifestyle, nutrition, evening, affirmation, reason }
  generatedAt: timestamp("generated_at").defaultNow().notNull(),
});

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const updateUserProfileSchema = z.object({
  name: z.string().optional(),
  condition: z.string().optional(),
  isSubscribed: z.boolean().optional(),
  subscriptionDate: z.union([z.date(), z.string().transform(str => new Date(str))]).optional(),
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({
  id: true,
  createdAt: true,
});

export const insertInstructorSchema = createInsertSchema(instructors).omit({
  id: true,
});

export const insertExerciseSchema = createInsertSchema(exercises).omit({
  id: true,
});

export const insertMealPlanSchema = createInsertSchema(mealPlans).omit({
  id: true,
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
  date: true,
});

export const insertDailyPlanSchema = createInsertSchema(dailyPlans).omit({
  id: true,
  date: true,
});

export const insertDailyMoodSchema = createInsertSchema(dailyMood).omit({
  id: true,
  date: true,
});

export const insertWeeklyProgressSchema = createInsertSchema(weeklyProgress).omit({
  id: true,
});

export const insertPersonalizedPlanSchema = createInsertSchema(personalizedPlans).omit({
  id: true,
  generatedAt: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
});

// Select Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type UpdateUserProfile = z.infer<typeof updateUserProfileSchema>;

export type Assessment = typeof assessments.$inferSelect;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;

export type Instructor = typeof instructors.$inferSelect;
export type InsertInstructor = z.infer<typeof insertInstructorSchema>;

export type Exercise = typeof exercises.$inferSelect;
export type InsertExercise = z.infer<typeof insertExerciseSchema>;

export type MealPlan = typeof mealPlans.$inferSelect;
export type InsertMealPlan = z.infer<typeof insertMealPlanSchema>;

export type UserProgress = typeof userProgress.$inferSelect;
export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;

export type DailyPlan = typeof dailyPlans.$inferSelect;
export type InsertDailyPlan = z.infer<typeof insertDailyPlanSchema>;

export type DailyMood = typeof dailyMood.$inferSelect;
export type InsertDailyMood = z.infer<typeof insertDailyMoodSchema>;

export type WeeklyProgress = typeof weeklyProgress.$inferSelect;
export type InsertWeeklyProgress = z.infer<typeof insertWeeklyProgressSchema>;

export type PersonalizedPlan = typeof personalizedPlans.$inferSelect;
export type InsertPersonalizedPlan = z.infer<typeof insertPersonalizedPlanSchema>;

export type Product = typeof products.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
