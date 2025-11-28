import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";
import {
  users,
  assessments,
  exercises,
  userProgress,
  dailyPlans,
  type User,
  type Assessment,
  type InsertAssessment,
  type Exercise,
  type InsertExercise,
  type UserProgress,
  type InsertUserProgress,
  type DailyPlan,
  type InsertDailyPlan,
  type UpdateUserProfile,
} from "@shared/schema";

export interface IStorage {
  // User operations (Replit Auth required)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: any): Promise<User>;
  updateUserProfile(id: string, data: UpdateUserProfile): Promise<User | undefined>;

  // Assessment operations
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  getLatestAssessment(userId: string): Promise<Assessment | undefined>;

  // Exercise operations
  getAllExercises(): Promise<Exercise[]>;
  getExercisesByCondition(condition: string): Promise<Exercise[]>;
  createExercise(exercise: InsertExercise): Promise<Exercise>;

  // User progress operations
  trackProgress(progress: InsertUserProgress): Promise<UserProgress>;
  getUserProgress(userId: string): Promise<UserProgress[]>;
  getTodayProgress(userId: string): Promise<UserProgress[]>;

  // Daily plan operations
  createDailyPlan(plan: InsertDailyPlan): Promise<DailyPlan>;
  getTodayPlan(userId: string): Promise<DailyPlan | undefined>;
  markPlanComplete(planId: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations (Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: any): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({
        id: userData.id,
        username: userData.email || userData.id,
        password: '',
        name: userData.firstName || userData.lastName ? `${userData.firstName || ''} ${userData.lastName || ''}`.trim() : 'User',
      })
      .onConflictDoUpdate({
        target: users.id,
        set: {
          username: userData.email || userData.id,
          name: userData.firstName || userData.lastName ? `${userData.firstName || ''} ${userData.lastName || ''}`.trim() : 'User',
        },
      })
      .returning();
    return user;
  }

  async updateUserProfile(id: string, data: UpdateUserProfile): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(data)
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  // Assessment operations
  async createAssessment(assessment: InsertAssessment): Promise<Assessment> {
    const [created] = await db.insert(assessments).values(assessment).returning();
    return created;
  }

  async getLatestAssessment(userId: string): Promise<Assessment | undefined> {
    const [assessment] = await db
      .select()
      .from(assessments)
      .where(eq(assessments.userId, userId))
      .orderBy(desc(assessments.createdAt))
      .limit(1);
    return assessment;
  }

  // Exercise operations
  async getAllExercises(): Promise<Exercise[]> {
    return await db.select().from(exercises);
  }

  async getExercisesByCondition(condition: string): Promise<Exercise[]> {
    return await db
      .select()
      .from(exercises)
      .where(eq(exercises.condition, condition));
  }

  async createExercise(exercise: InsertExercise): Promise<Exercise> {
    const [created] = await db.insert(exercises).values(exercise).returning();
    return created;
  }

  // User progress operations
  async trackProgress(progress: InsertUserProgress): Promise<UserProgress> {
    const [tracked] = await db.insert(userProgress).values(progress).returning();
    return tracked;
  }

  async getUserProgress(userId: string): Promise<UserProgress[]> {
    return await db
      .select()
      .from(userProgress)
      .where(eq(userProgress.userId, userId))
      .orderBy(desc(userProgress.date));
  }

  async getTodayProgress(userId: string): Promise<UserProgress[]> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    return await db
      .select()
      .from(userProgress)
      .where(
        and(
          eq(userProgress.userId, userId),
        )
      )
      .orderBy(desc(userProgress.date));
  }

  // Daily plan operations
  async createDailyPlan(plan: InsertDailyPlan): Promise<DailyPlan> {
    const [created] = await db.insert(dailyPlans).values(plan).returning();
    return created;
  }

  async getTodayPlan(userId: string): Promise<DailyPlan | undefined> {
    const [plan] = await db
      .select()
      .from(dailyPlans)
      .where(eq(dailyPlans.userId, userId))
      .orderBy(desc(dailyPlans.date))
      .limit(1);
    return plan;
  }

  async markPlanComplete(planId: string): Promise<void> {
    await db
      .update(dailyPlans)
      .set({ completed: true })
      .where(eq(dailyPlans.id, planId));
  }
}

export const storage = new DatabaseStorage();
