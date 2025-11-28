import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertAssessmentSchema, insertUserProgressSchema, insertDailyPlanSchema, insertDailyMoodSchema, updateUserProfileSchema, insertPersonalizedPlanSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";
import { generatePersonalizedPlan } from "./planEngine";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User profile routes
  app.patch('/api/user/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validation = updateUserProfileSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          message: fromError(validation.error).toString() 
        });
      }

      const user = await storage.updateUserProfile(userId, validation.data);
      res.json(user);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Day tracking
  app.get('/api/user/current-day', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const currentDay = await storage.getCurrentDay(userId);
      const user = await storage.getUser(userId);
      res.json({ currentDay, completedDays: user?.completedDays || [] });
    } catch (error) {
      console.error("Error fetching current day:", error);
      res.status(500).json({ message: "Failed to fetch current day" });
    }
  });

  // Mark day complete
  app.post('/api/day/complete', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { dayNumber } = req.body;
      
      if (!dayNumber || typeof dayNumber !== 'number') {
        return res.status(400).json({ message: "Invalid day number" });
      }

      await storage.markDayComplete(userId, dayNumber);
      res.json({ success: true });
    } catch (error) {
      console.error("Error marking day complete:", error);
      res.status(500).json({ message: "Failed to mark day complete" });
    }
  });

  // Assessment routes
  app.post('/api/assessments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validation = insertAssessmentSchema.safeParse({
        ...req.body,
        userId,
      });

      if (!validation.success) {
        return res.status(400).json({ 
          message: fromError(validation.error).toString() 
        });
      }

      const assessment = await storage.createAssessment(validation.data);
      res.json(assessment);
    } catch (error) {
      console.error("Error creating assessment:", error);
      res.status(500).json({ message: "Failed to create assessment" });
    }
  });

  app.get('/api/assessments/latest', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const assessment = await storage.getLatestAssessment(userId);
      res.json(assessment || null);
    } catch (error) {
      console.error("Error fetching assessment:", error);
      res.status(500).json({ message: "Failed to fetch assessment" });
    }
  });

  // Exercise routes
  app.get('/api/exercises', isAuthenticated, async (req: any, res) => {
    try {
      const condition = req.query.condition as string;
      
      if (condition && (condition === 'ED' || condition === 'PE')) {
        const exercises = await storage.getExercisesByCondition(condition);
        res.json(exercises);
      } else {
        const exercises = await storage.getAllExercises();
        res.json(exercises);
      }
    } catch (error) {
      console.error("Error fetching exercises:", error);
      res.status(500).json({ message: "Failed to fetch exercises" });
    }
  });

  // Progress tracking routes
  app.post('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validation = insertUserProgressSchema.safeParse({
        ...req.body,
        userId,
      });

      if (!validation.success) {
        return res.status(400).json({ 
          message: fromError(validation.error).toString() 
        });
      }

      const progress = await storage.trackProgress(validation.data);
      res.json(progress);
    } catch (error) {
      console.error("Error tracking progress:", error);
      res.status(500).json({ message: "Failed to track progress" });
    }
  });

  app.get('/api/progress/today', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progress = await storage.getTodayProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching progress:", error);
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  app.get('/api/progress', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const progress = await storage.getUserProgress(userId);
      res.json(progress);
    } catch (error) {
      console.error("Error fetching progress:", error);
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  app.get('/api/progress/performance-metrics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const allProgress = await storage.getUserProgress(userId);
      
      // Calculate metrics based on completed exercises
      const completed = allProgress.filter(p => p.completed).length;
      const total = allProgress.length;
      
      // Base improvements on completed exercises
      const completionRate = total > 0 ? (completed / total) * 100 : 0;
      
      // Calculate metrics with progressive improvement
      const baseValue = 50;
      const improvementPercentage = Math.min(95, (completionRate * 0.9) + 5);
      
      const pelvicStrength = Math.min(95, baseValue + (completed * 2));
      const erectionQuality = Math.min(95, baseValue + (completed * 2.5));
      const ejaculationControl = Math.min(95, baseValue + (completed * 1.8));
      const confidence = Math.min(98, baseValue + (completed * 3));
      
      const weeklyData = [
        { day: 'Mon', erectControl: Math.max(50, pelvicStrength - 10), ejacControl: Math.max(50, ejaculationControl - 12) },
        { day: 'Tue', erectControl: Math.max(50, pelvicStrength - 8), ejacControl: Math.max(50, ejaculationControl - 10) },
        { day: 'Wed', erectControl: Math.max(50, pelvicStrength - 5), ejacControl: Math.max(50, ejaculationControl - 8) },
        { day: 'Thu', erectControl: Math.max(50, pelvicStrength - 3), ejacControl: Math.max(50, ejaculationControl - 5) },
        { day: 'Fri', erectControl: Math.max(50, pelvicStrength - 1), ejacControl: Math.max(50, ejaculationControl - 3) },
        { day: 'Sat', erectControl: pelvicStrength, ejacControl: ejaculationControl },
        { day: 'Sun', erectControl: Math.min(95, pelvicStrength + 2), ejacControl: Math.min(95, ejaculationControl + 2) },
      ];
      
      res.json({
        pelvicStrength,
        erectionQuality,
        ejaculationControl,
        confidence,
        weeklyCompletion: Math.min(100, completionRate * 1.22),
        streak: 6,
        trendData: weeklyData,
        totalExercisesCompleted: completed,
        improvement: improvementPercentage,
      });
    } catch (error) {
      console.error("Error fetching performance metrics:", error);
      res.status(500).json({ message: "Failed to fetch metrics" });
    }
  });

  // Daily plan routes
  app.post('/api/daily-plan', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validation = insertDailyPlanSchema.safeParse({
        ...req.body,
        userId,
      });

      if (!validation.success) {
        return res.status(400).json({ 
          message: fromError(validation.error).toString() 
        });
      }

      const plan = await storage.createDailyPlan(validation.data);
      res.json(plan);
    } catch (error) {
      console.error("Error creating daily plan:", error);
      res.status(500).json({ message: "Failed to create daily plan" });
    }
  });

  app.get('/api/daily-plan/today', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const plan = await storage.getTodayPlan(userId);
      res.json(plan || null);
    } catch (error) {
      console.error("Error fetching daily plan:", error);
      res.status(500).json({ message: "Failed to fetch daily plan" });
    }
  });

  app.patch('/api/daily-plan/:id/complete', isAuthenticated, async (req: any, res) => {
    try {
      const planId = req.params.id;
      await storage.markPlanComplete(planId);
      res.json({ success: true });
    } catch (error) {
      console.error("Error completing plan:", error);
      res.status(500).json({ message: "Failed to complete plan" });
    }
  });

  // Daily mood/questionnaire routes
  app.post('/api/daily-mood', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validation = insertDailyMoodSchema.safeParse({
        ...req.body,
        userId,
        answered: true,
      });

      if (!validation.success) {
        return res.status(400).json({ 
          message: fromError(validation.error).toString() 
        });
      }

      const mood = await storage.submitDailyMood(validation.data);
      res.json(mood);
    } catch (error) {
      console.error("Error submitting daily mood:", error);
      res.status(500).json({ message: "Failed to submit mood" });
    }
  });

  app.get('/api/daily-mood/today', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const mood = await storage.getTodayMood(userId);
      res.json(mood || null);
    } catch (error) {
      console.error("Error fetching today's mood:", error);
      res.status(500).json({ message: "Failed to fetch mood" });
    }
  });

  // Personalized plan routes
  app.post('/api/plan/generate', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const assessment = await storage.getLatestAssessment(userId);
      
      if (!assessment) {
        return res.status(400).json({ message: "No assessment found" });
      }

      const { plans } = generatePersonalizedPlan(assessment.condition, assessment.answers as any);
      
      // Save first plan as sample
      const plan = await storage.createPersonalizedPlan({
        userId,
        assessmentId: assessment.id,
        condition: assessment.condition,
        phase: 'full-30-day',
        dayPlan: plans as any,
      });

      res.json(plan);
    } catch (error) {
      console.error("Error generating plan:", error);
      res.status(500).json({ message: "Failed to generate plan" });
    }
  });

  app.get('/api/plan', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const plan = await storage.getPersonalizedPlan(userId);
      res.json(plan || null);
    } catch (error) {
      console.error("Error fetching plan:", error);
      res.status(500).json({ message: "Failed to fetch plan" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
