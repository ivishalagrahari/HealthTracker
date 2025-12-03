# PrimeMen Health - Project Documentation

## Project Overview
Mobile-first web app for men's sexual health (ED/PE) with personalized 30-day improvement plans, exercise tracking, meditation, nutrition, and AI analytics.

## Current Status - FULLY PERSONALIZED HEALTH PROGRAM ✅ (Dec 1, 2025)
✅ **Intelligent Plan Engine** - AI analyzes 12 assessment answers to create personalized 30-day programs
✅ **Animated Exercise Videos** - Real video content for 50+ exercises (reliable streaming video sources)
✅ **30-Day Program Grid** - Responsive days screen with phase indicators and status tracking
✅ **Exercise List by Round** - Professional PNG exercise photos, names, timers, and play buttons
✅ **Video Player with Countdown** - Full workout experience with auto-play and completion tracking
✅ **Premium UI Design** - Polished, professional interfaces with smooth animations
✅ **Complete Navigation** - All routes properly configured and accessible
✅ **Guided Meditation Audio** - 6 meditation sessions with real audio playback for stress reduction
✅ **Subscription System** - Free trial users blocked from plan access & video playback with upgrade CTAs
✅ **Professional Exercise Images** - PNG photos replacing emojis in exercise cards (Kegel, Breathing, Yoga)

## Intelligent Personalization System

### User Profile Analysis (12 Questions):
- **Severity Level** - mild/moderate/severe based on symptoms
- **Pelvic Floor Strength** - weak/moderate/strong
- **Stress & Anxiety Levels** - low/medium/high
- **Sleep Quality** - poor/okay/great
- **Pornography Usage** - none/low/moderate/high
- **Masturbation Frequency** - none/low/moderate/high
- **Confidence Level** - low/medium/high
- **Exercise History** - none/some/regular
- **Relationship Status** - single/dating/married
- **Morning Erections** (ED) / **Duration & Control** (PE)

### Adaptive Program Phases:
- **Severe cases**: Longer foundation (10 days) for gentle progression
- **Moderate cases**: Standard 7-day phases
- **Mild cases**: Faster progression (5 days)

### Exercise Selection Logic:
- ED → Blood flow exercises, strength kegels, energy yoga
- PE → Reverse kegels, arousal control breathing, relaxation yoga
- High stress → Extra calming exercises & meditation
- Weak pelvic floor → Beginner progressions
- High anxiety → Anxiety-reduction techniques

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
- **PlanPage.tsx** - Personalized plan overview with START WORKOUT button
- **Meditation.tsx** - 6 guided meditation sessions with audio playback
- **Progress.tsx** - Condition-specific analytics
- **Exercises.tsx** - Exercise library
- **Videos.tsx** - Training video content
- **MealPlan.tsx** - Nutrition recommendations

**3-Screen Workout Flow:**
- **DaysScreen.tsx** - Grid of 30 days with status indicators
- **ExerciseList.tsx** - Exercises organized by rounds
- **ExercisePlayer.tsx** - Complete video player experience

## Meditation Feature

### 6 Ambient Meditation Sessions:
1. **Quick Calm** (3 min) - Breathing & Grounding
   - Perfect for immediate stress relief
   - Calming ambient soundscape
   
2. **Deep Relaxation** (10 min) - Full Body Relaxation
   - Body awareness + ambient tones
   - Complete stress relief
   
3. **Focus & Energy** (8 min) - Mental Clarity
   - Energizing ambient music
   - Boosts concentration
   
4. **Sleep Preparation** (12 min) - Sleep & Rest
   - Gentle, soothing sounds
   - Improves sleep quality
   
5. **Stress Relief** (6 min) - Tension Release
   - Release tension & manage cortisol
   - Restore inner peace
   
6. **Confidence Boost** (9 min) - Mental Strength
   - Uplifting ambient meditation
   - Emotional resilience

### Audio Source:
- Pixabay CDN (royalty-free, commercial use allowed)
- No attribution required under Pixabay Content License

### Audio Player Features:
✅ Real audio playback (MP3 files from Pixabay CDN)
✅ Play/Pause controls with loading spinner
✅ Progress bar with time scrubbing
✅ Current/Total time display
✅ Reset button to restart meditation
✅ Auto-detects audio duration on load
✅ Beautiful gradient UI with icons
✅ Benefits & focus area info cards
✅ Tips for best results
✅ Responsive design (mobile-first)

## 3-Screen Workout Flow

### User Journey:
1. Dashboard → Click "Plan" 
2. Plan Page → Click "START YOUR 30-DAY WORKOUT" button
3. **SCREEN 1: Days Screen** → Select Day 1-30
4. **SCREEN 2: Exercise List** → See exercises for that day
5. **SCREEN 3: Video Player** → Watch video + timer countdown
6. Completion → "Excellent Work!" animation
7. Progress → Track completion on days grid

### Features:
- ✅ Status icons: ✅ Completed | 🎯 Current | ✓ Available | 🔒 Locked
- ✅ Exercise cards: Icon LEFT | Name MIDDLE | Timer RIGHT
- ✅ Auto-playing video with countdown timer
- ✅ Progress bar showing exercise progress
- ✅ Animated completion state
- ✅ Smooth page transitions (Framer Motion)
- ✅ Responsive on all screen sizes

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
- **Meditations**: Gradient backgrounds with icons & descriptions
- **Audio Player**: Large controls with progress tracking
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
- `/plan` - Personalized plan (with START WORKOUT button)
- `/days` - Select from 30 days
- `/exercise-list?day=X` - See exercises for day
- `/exercise-player?day=X&exercise=Y` - Video player
- `/meditation` - Guided meditations with audio
- `/progress` - Performance analytics
- `/exercises` - Exercise library
- `/meal-plan` - Nutrition guides
- `/videos` - Training videos
- `/settings` - User settings
- `/profile` - User profile
- `/help` - Help center

## Recent Features (Dec 1, 2025)

### 1. Subscription Lock System ✅
- Free trial users completely blocked from 30-day plan
- Video playback locked with upgrade prompt
- Elegant lock screens on Plan Page, Days Screen, Video Player
- "Upgrade to Pro" buttons link to subscription page
- Subscription status properly validated across all protected features

### 2. Professional Exercise Images ✅
- Replaced emoji icons with PNG photos
- Exercise-type specific images (Kegel, Breathing, Yoga)
- Images display in exercise list cards
- Improved visual professionalism

### 3. Fixed Video Player ✅
- Removed fallback "Ready to Exercise?" screen
- Video player always displays for subscribers
- Play button overlay on video
- Countdown timer integrates with video
- Reliable video sources for all exercise types

## Tech Stack

### Web App (client/)
- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Framer Motion, Wouter
- **Backend:** Express.js, TypeScript, Drizzle ORM
- **Database:** PostgreSQL (Neon-backed)
- **Auth:** Replit Auth (OpenID Connect)
- **UI Components:** Radix UI, Lucide icons
- **Audio:** HTML5 Audio API with MP3 playback

### React Native Mobile App (mobile/)
- **Framework:** React Native with Expo SDK 51
- **Navigation:** React Navigation (Native Stack + Bottom Tabs)
- **State:** React Query + Context API
- **Video/Audio:** Expo AV
- **UI:** Expo Linear Gradient, Ionicons
- **Storage:** Expo Secure Store
- **Build:** EAS Build for Android/iOS

## React Native Mobile App (Dec 3, 2025) - PLAY STORE READY ✅

### Mobile App Features:
✅ **Medical Aesthetic** - Navy Blue (#1e40af) + White + Green (#10b981) theme
✅ **5-Tab Navigation** - Plan, Library, Community, Chat, Profile
✅ **Enhanced Onboarding** - 8 questions covering age, severity, lifestyle, goals
✅ **AI Doctor Chat** - Anonymous health Q&A with free message limits
✅ **Anonymous Community** - Posts filtered by ED/PE/SUCCESS/ASK_DOCTOR
✅ **Educational Library** - Premium-locked tutorials and guides
✅ **Gamification** - Streaks, badges, achievements, confidence score
✅ **Privacy Features** - Passcode lock, discreet mode
✅ **Dual Subscription** - Monthly ₹99 / Quarterly ₹199 (Razorpay ready)
✅ **Medical Disclaimer** - Play Store compliant consent screen
✅ **FREE_TRIAL_DAYS = 3** - First 3 days accessible to non-subscribers

### Directory Structure:
```
mobile/
├── App.tsx                        # App entry with providers
├── app.json                       # Expo & Play Store config
├── package.json                   # Dependencies
├── eas.json                       # EAS Build profiles
├── src/
│   ├── lib/
│   │   ├── api.ts                 # API client with auth
│   │   ├── app-context.tsx        # Global state + FREE_TRIAL
│   │   └── theme.ts               # Medical color palette
│   ├── navigation/
│   │   └── AppNavigator.tsx       # Stack + 5-Tab navigation
│   └── screens/
│       ├── LandingScreen.tsx      # Welcome with disclaimer
│       ├── DisclaimerScreen.tsx   # Medical disclaimer (Play Store)
│       ├── ConditionScreen.tsx    # ED/PE selection
│       ├── QuestionnaireScreen.tsx # 8-question assessment
│       ├── AnalysisScreen.tsx     # Animated plan generation
│       ├── DashboardScreen.tsx    # Home with stats
│       ├── PlanScreen.tsx         # 30-day program overview
│       ├── DaysScreen.tsx         # Day grid (3 free, rest locked)
│       ├── ExerciseListScreen.tsx # Daily exercises
│       ├── ExercisePlayerScreen.tsx # Video player
│       ├── MeditationScreen.tsx   # 6 audio sessions
│       ├── ProgressScreen.tsx     # Analytics + badges
│       ├── ChatScreen.tsx         # AI Doctor chat
│       ├── CommunityScreen.tsx    # Anonymous forum
│       ├── LibraryScreen.tsx      # Premium articles
│       ├── ProfileScreen.tsx      # Settings + discreet mode
│       ├── PasscodeScreen.tsx     # Privacy lock
│       └── SubscriptionScreen.tsx # ₹99/₹199 plans
└── assets/                        # Icons & splash
```

### Building for Play Store:
1. Install EAS CLI: `npm install -g eas-cli`
2. Login to Expo: `eas login`
3. Configure project: `eas build:configure`
4. Build APK (testing): `eas build --platform android --profile preview`
5. Build AAB (production): `eas build --platform android --profile production`

### Razorpay Integration:
- Add `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` to environment
- SubscriptionScreen has placeholders for Razorpay checkout
- Plans: Monthly (₹99/month), Quarterly (₹199/quarter - ₹66/month)

### Play Store Compliance:
- Medical disclaimer on first launch
- Age restriction: 18+ only
- Privacy policy link in profile
- Terms of service link in profile
- Discreet app icon option
- Data encryption notice

### API Configuration:
- Update `apiUrl` in `app.json` → `expo.extra.apiUrl`
- Mobile app connects to same backend as web app
- Backend must handle mobile auth tokens

## User Preferences
- Ultra-premium medical aesthetic preferred
- Bold, masculine, professional tone
- Futuristic analytics presentation
- Motivational messaging
- Smooth, polished animations
- Responsive design for all screen sizes
- Stress reduction features prioritized
