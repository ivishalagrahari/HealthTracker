# PrimeMen Health - Project Documentation

## Project Overview
Mobile-first web app for men's sexual health (ED/PE) with personalized 30-day improvement plans, exercise tracking, meditation, nutrition, and AI analytics.

## Current Status - 3-SCREEN WORKOUT FLOW COMPLETE ✅
✅ **30-Day Program Grid** - Clean, responsive days screen with status tracking
✅ **Exercise List by Round** - Organized exercises with icons, names, and timers
✅ **Video Player with Countdown** - Full workout experience with auto-play and completion tracking
✅ **Premium UI Design** - Polished, professional interfaces with smooth animations
✅ **Complete Navigation** - All routes properly configured and accessible

## Architecture

### Database Schema (shared/schema.ts)
- **users** - Account & subscription info
- **assessments** - 12-question condition-specific questionnaires (ED/PE)
- **personalizedPlans** - 30-day customized plans
- **exercises** - Exercise library with conditions
- **userProgress** - Exercise completion tracking
- **dailyMood** - Daily questionnaire responses
- **mealPlans** - Nutrition recommendations
- **weeklyProgress** - Progress summaries

### Backend (server/)
- **routes.ts** - API endpoints
- **storage.ts** - Database operations via Drizzle ORM
- **planEngine.ts** - AI plan generation
- **replitAuth.ts** - Authentication via Replit Auth

### Frontend (client/src/)
**Main Dashboard Pages:**
- **Dashboard.tsx** - Homepage with performance metrics
- **PlanPage.tsx** - Personalized plan overview
- **Progress.tsx** - Condition-specific analytics
- **Exercises.tsx** - Exercise library
- **Meditation.tsx** - Guided meditations
- **Videos.tsx** - Training video content
- **MealPlan.tsx** - Nutrition recommendations

**NEW 3-Screen Workout Flow:**
- **DaysScreen.tsx** - Grid of 30 days with status indicators
  - ✅ Completed days (green)
  - 🎯 Current day (blue highlight)
  - ✓ Available days (white)
  - 🔒 Locked days (grayed)
  - Overall progress bar
  
- **ExerciseList.tsx** - Exercises organized by rounds
  - Icon on LEFT (💜🌬️🧘)
  - Exercise name in MIDDLE
  - Timer on RIGHT (MM:SS format)
  - Dynamic generation based on day/difficulty
  - START WORKOUT button at bottom
  
- **ExercisePlayer.tsx** - Complete video player experience
  - Large video player (auto-plays)
  - Countdown timer (MM:SS, large font)
  - Progress bar (0-100%)
  - Benefits section (green box)
  - Instructions section (blue box)
  - Play/Pause during exercise
  - "Excellent Work!" animation on completion
  - NEXT EXERCISE button (active after timer ends)

## 3-Screen Workflow Flow

### User Journey:
1. **SCREEN 1: Days Screen** → User selects Day 1-30
2. **SCREEN 2: Exercise List** → See all exercises for that day in rounds
3. **SCREEN 3: Video Player** → Watch video + timer counts down
4. **Completion** → Get next button, unlock next day
5. **Progress** → Track completion on days grid

### Dynamic Logic:
- All 30 days auto-generate different exercise sets
- Exercises match personalized ED/PE plan
- Timer values differ for each exercise
- Days increase intensity progressively (Days 1-7: Foundation → Days 8-15: Strengthening → Days 16-25: Performance → Days 26-30: Stabilization)

## Design System

### Color Palette:
- **Primary**: Blue (#1A66FF, #0E4B91, #0A1A2F)
- **Accent**: Gold (#F2B43B)
- **Status**: Green (completed), Blue (current), Gray (locked)

### Components:
- **Days Grid**: Responsive (3 cols mobile → 6 cols desktop)
- **Exercise Cards**: Icon left, name middle, timer right
- **Buttons**: Gradient blues with hover animations
- **Progress**: Animated progress bars with percentage
- **Animations**: Smooth transitions, Framer Motion

## API Endpoints

### Workout Flow:
- `GET /api/user/current-day` - Get current day & completed days
- `GET /api/plan` - Fetch user's personalized plan
- `GET /api/plan?day=X` - Get specific day's exercises
- `POST /api/progress` - Track exercise completion

### Core Features:
- `POST /api/assessments` - Save assessment answers
- `GET /api/assessments/latest` - Get latest assessment
- `GET /api/progress/performance-metrics` - Get analytics
- `POST /api/daily-mood` - Submit daily mood

## Routes Configuration

**Authenticated Routes:**
- `/dashboard` - Home page with metrics
- `/plan` - Personalized 30-day plan
- `/days` - NEW: Select from 30 days
- `/exercise-list?day=X` - NEW: See exercises for day
- `/exercise-player?day=X&exercise=Y` - NEW: Video player
- `/progress` - Performance analytics
- `/exercises` - Exercise library
- `/meditation` - Guided meditations
- `/meal-plan` - Nutrition guides
- `/videos` - Training videos
- `/settings` - User settings
- `/profile` - User profile
- `/help` - Help center

## UI/UX Features

✅ **Clean & Professional Design**
- White background with subtle gradients
- Responsive grid layouts
- Clear typography hierarchy
- Proper spacing and padding

✅ **Interactive Elements**
- Hover animations on cards
- Button scale feedback
- Progress bar animations
- Smooth page transitions

✅ **Mobile-First**
- Responsive breakpoints
- Touch-friendly tap targets
- Bottom-aligned buttons for thumb reach
- Optimized for vertical scrolling

✅ **Accessibility**
- data-testid on all interactive elements
- Semantic HTML structure
- Proper color contrast
- Clear status indicators

## Recent Changes (Nov 29, 2025)

### Complete 3-Screen Redesign:
1. **Days Screen** - Redesigned with:
   - 30-day responsive grid
   - Status icons (✅🎯✓🔒)
   - Current day highlighting
   - Overall progress indicator

2. **Exercise List** - Enhanced with:
   - Round-based organization
   - Larger icon placeholders
   - Gradient timer badges
   - START WORKOUT button

3. **Video Player** - Complete overhaul:
   - Large video player with shadow
   - Countdown timer (MM:SS)
   - Progress bar with percentage
   - Animated completion state
   - Colored sections for benefits/instructions
   - Professional button styling

## Tech Stack
- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Framer Motion, Wouter
- **Backend:** Express.js, TypeScript, Drizzle ORM
- **Database:** PostgreSQL (Neon-backed)
- **Auth:** Replit Auth (OpenID Connect)
- **UI Components:** Radix UI, Lucide icons

## User Preferences
- Ultra-premium medical aesthetic preferred
- Bold, masculine, professional tone
- Futuristic analytics presentation
- Motivational messaging
- Smooth, polished animations
- Responsive design for all screen sizes
