# PrimeMen Health - Project Documentation

## Project Overview
Mobile-first web app for men's sexual health (ED/PE) with personalized 30-day improvement plans, exercise tracking, meditation, nutrition, and AI analytics.

## Current Status - COMPLETE
✅ **Personalized Plan System** - Fully implemented and working
✅ **Condition-Specific Reports** - ED vs PE users see different metrics  
✅ **Dashboard with Plan Display** - Shows today's plan and 30-day progress
✅ **Exercise Tracking** - Exercises update metrics in real-time
✅ **Premium UI** - Dark navy, royal blue, electric blue with gold accents

## Architecture

### Database Schema (shared/schema.ts)
- **users** - Account & subscription info
- **assessments** - 12-question condition-specific questionnaires (ED/PE)
- **personalizedPlans** - 30-day customized plans (NEW)
- **exercises** - Exercise library with conditions
- **userProgress** - Exercise completion tracking
- **dailyMood** - Daily questionnaire responses
- **mealPlans** - Nutrition recommendations
- **weeklyProgress** - Progress summaries

### Backend (server/)
- **routes.ts** - API endpoints including /api/plan/generate and /api/plan
- **storage.ts** - Database operations via Drizzle ORM
- **planEngine.ts** (NEW) - AI plan generation analyzing 15+ assessment factors
- **replitAuth.ts** - Authentication via Replit Auth

### Frontend (client/src/)
- **Dashboard.tsx** - Homepage showing today's plan and key metrics
- **PlanDisplay.tsx** (NEW) - Component displaying personalized 30-day plan
- **Progress.tsx** - Condition-specific performance analytics
- **Exercises.tsx** - Exercise library and tracking
- **Meditation.tsx** - 6 guided meditations
- **Videos.tsx** - Playable video content
- **MealPlan.tsx** - Nutrition recommendations
- **Questionnaire.tsx** - Initial assessment (12 questions)

## Personalized Plan Generation

### Analysis Factors
The plan engine analyzes:
1. Condition type (ED/PE)
2. Severity level (mild/moderate/severe)
3. Pelvic floor strength
4. Stress level
5. Sleep quality
6. Porn usage
7. Confidence level
8. Masturbation habits
9. Physical activity
10. Relationship status
11. Medical factors
12. Motivation level

### 30-Day Structure
- **Days 1-7: Foundation** - Building awareness and baseline habits
- **Days 8-15: Strengthening** - Progressive difficulty increase
- **Days 16-25: Performance** - Advanced techniques and optimization
- **Days 26-30: Stabilization** - Maintaining improvements long-term

### Customization Logic
**For ED Users:**
- Erection hardness training
- Nitric-oxide-boosting foods
- Blood flow exercises
- Pelvic floor gradual strengthening
- Stress relief breathing
- Porn detox if needed

**For PE Users:**
- Start-Stop Method
- Squeeze Technique
- Reverse Kegels
- Sensitivity reduction
- Arousal awareness
- Breathing rhythm control

## API Endpoints

### Plan Generation & Retrieval
- `POST /api/plan/generate` - Generate personalized 30-day plan from assessment
- `GET /api/plan` - Fetch user's personalized plan

### Assessment
- `POST /api/assessments` - Save 12-question answers
- `GET /api/assessments/latest` - Get latest assessment

### Progress & Tracking
- `POST /api/progress` - Track exercise completion
- `GET /api/progress` - Get all progress
- `GET /api/progress/performance-metrics` - Get analytics metrics
- `GET /api/user/current-day` - Calculate current day in program

### Daily Management
- `GET /api/daily-mood/today` - Get today's mood entry
- `POST /api/daily-mood` - Submit daily mood questionnaire

## User Flow

1. **Onboarding**
   - Condition selection (ED/PE)
   - 12-question assessment (condition-specific)
   - Subscription purchase

2. **Plan Generation** (triggered on subscription)
   - Assessment answers analyzed via planEngine
   - 30-day custom plan generated
   - Saved to database

3. **Daily Dashboard**
   - Shows current day's plan with:
     - Morning routine
     - Main exercises
     - Pelvic floor training
     - Breathing tasks
     - Nutrition guide
     - Evening routine
     - Daily affirmation
   - 30-day timeline for tracking progress

4. **Progress Tracking**
   - Complete exercises to update metrics
   - View condition-specific performance report
   - Track 6-day streaks
   - See weekly trends

## Key Features

✅ **AI-Powered Personalization** - planEngine.ts analyzes 12+ factors
✅ **Condition-Specific** - Different plans for ED vs PE users
✅ **Dynamic Metrics** - Update based on actual exercise completions
✅ **30-Day Structure** - 4 progressive phases
✅ **Daily Guidance** - Complete routine for each day
✅ **Nutrition Integration** - Food recommendations & restrictions
✅ **Premium UI** - Glassmorphism, soft neon, futuristic gradients

## Tech Stack
- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Framer Motion, Wouter
- **Backend:** Express.js, TypeScript, Drizzle ORM
- **Database:** PostgreSQL (Neon-backed)
- **Auth:** Replit Auth (OpenID Connect)
- **UI Components:** Radix UI, Lucide icons

## Recent Changes (Nov 28, 2025)

### Added Personalized Plan System
1. **Database** - Added personalizedPlans table with 30-day breakdown
2. **Plan Engine** - Created planEngine.ts with comprehensive analysis:
   - Analyzes 15+ assessment factors
   - Generates ED or PE specific plans
   - 4-phase progression logic
   - Custom daily routines

3. **API** - Added endpoints:
   - /api/plan/generate - Generate plan from assessment
   - /api/plan - Fetch user's plan

4. **Frontend** - Created PlanDisplay component:
   - Shows current day's full routine
   - Displays 30-day timeline
   - Interactive day selector
   - Color-coded phases

5. **Dashboard** - Integrated plan display:
   - Shows today's personalized routine
   - Visual timeline of all 30 days
   - Condition-specific guidance

## How Plans Work

When user subscribes:
1. Frontend calls `/api/plan/generate`
2. Backend fetches their assessment answers
3. planEngine analyzes all factors (ED/PE, severity, habits, stress, etc.)
4. Generates 30 custom daily routines
5. Saves to database
6. Frontend displays via PlanDisplay component

Each day shows:
- 🌅 Morning routine
- ⚡ Main exercise
- 💜 Pelvic floor training
- 🌬️ Breathing & mind
- 🎯 Daily task
- 🥗 Nutrition & food to avoid
- 🌙 Evening routine
- ✨ Daily affirmation
- 📖 Why this helps

## User Preferences
- Ultra-premium medical aesthetic preferred
- Bold, masculine, professional tone
- Futuristic analytics presentation
- Motivational messaging
- Glassmorphism & soft neon edges
