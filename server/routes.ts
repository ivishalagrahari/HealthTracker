import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertAssessmentSchema, insertUserProgressSchema, insertDailyPlanSchema, insertDailyMoodSchema, updateUserProfileSchema, insertPersonalizedPlanSchema } from "@shared/schema";
import { fromError } from "zod-validation-error";
import { generatePersonalizedPlan } from "./planEngine";
import Razorpay from "razorpay";
import crypto from "crypto";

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

  app.get('/api/daily-mood/history', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const days = parseInt(req.query.days as string) || 30;
      const history = await storage.getMoodHistory(userId, days);
      res.json(history);
    } catch (error) {
      console.error("Error fetching mood history:", error);
      res.status(500).json({ message: "Failed to fetch mood history" });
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

  // Razorpay Payment Routes
  const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
  const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

  const PLAN_PRICES: Record<string, number> = {
    monthly: 99,
    quarterly: 249,
    yearly: 799,
  };

  const pendingOrders = new Map<string, { userId: string; planType: string; amount: number }>();

  // Create Razorpay order
  app.post('/api/payment/create-order', isAuthenticated, async (req: any, res) => {
    try {
      if (!razorpayKeyId || !razorpayKeySecret) {
        return res.status(500).json({ 
          success: false, 
          message: "Payment gateway not configured" 
        });
      }

      const razorpay = new Razorpay({
        key_id: razorpayKeyId,
        key_secret: razorpayKeySecret,
      });

      const { planType = 'monthly' } = req.body;

      const amount = PLAN_PRICES[planType];
      if (!amount) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid plan type" 
        });
      }

      const options = {
        amount: Math.round(amount * 100),
        currency: 'INR',
        receipt: `receipt_${Date.now()}`,
        notes: {
          userId: req.user.claims.sub,
          planType: planType
        }
      };

      const order = await razorpay.orders.create(options);

      pendingOrders.set(order.id, {
        userId: req.user.claims.sub,
        planType: planType,
        amount: amount
      });

      res.status(200).json({
        success: true,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        key: razorpayKeyId,
      });
    } catch (error) {
      console.error("Razorpay order creation failed:", error);
      res.status(500).json({ 
        success: false, 
        message: "Unable to create payment order" 
      });
    }
  });

  // Verify Razorpay payment
  app.post('/api/payment/verify', isAuthenticated, async (req: any, res) => {
    try {
      if (!razorpayKeySecret) {
        return res.status(500).json({ 
          success: false, 
          message: "Payment gateway not configured" 
        });
      }

      const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({ 
          success: false, 
          message: "Missing payment details" 
        });
      }

      const orderDetails = pendingOrders.get(razorpay_order_id);
      if (!orderDetails) {
        return res.status(400).json({ 
          success: false, 
          message: "Order not found or expired" 
        });
      }

      const userId = req.user.claims.sub;
      if (orderDetails.userId !== userId) {
        return res.status(403).json({ 
          success: false, 
          message: "Order does not belong to this user" 
        });
      }

      const generatedSignature = crypto
        .createHmac('sha256', razorpayKeySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest('hex');

      if (generatedSignature === razorpay_signature) {
        pendingOrders.delete(razorpay_order_id);
        
        await storage.updateUserProfile(userId, {
          isSubscribed: true,
          subscriptionDate: new Date().toISOString(),
        });

        res.status(200).json({ 
          success: true, 
          message: "Payment verified successfully" 
        });
      } else {
        res.status(400).json({ 
          success: false, 
          message: "Invalid payment signature" 
        });
      }
    } catch (error) {
      console.error("Payment verification failed:", error);
      res.status(500).json({ 
        success: false, 
        message: "Payment verification error" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
