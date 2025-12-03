# PrimeMen Health - React Native Mobile App

A mobile-first health app for men's sexual wellness, built with React Native and Expo.

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on your phone (for testing)

### Installation

1. Navigate to the mobile directory:
```bash
cd mobile
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Scan the QR code with Expo Go (Android) or Camera app (iOS)

## Project Structure

```
mobile/
├── App.tsx                 # Main app entry point
├── app.json               # Expo configuration
├── package.json           # Dependencies
├── src/
│   ├── lib/
│   │   ├── api.ts         # API client
│   │   ├── app-context.tsx # Global state
│   │   └── theme.ts       # Colors, spacing, typography
│   ├── navigation/
│   │   └── AppNavigator.tsx # Navigation structure
│   └── screens/
│       ├── LandingScreen.tsx
│       ├── ConditionScreen.tsx
│       ├── QuestionnaireScreen.tsx
│       ├── AnalysisScreen.tsx
│       ├── DashboardScreen.tsx
│       ├── PlanScreen.tsx
│       ├── DaysScreen.tsx
│       ├── ExerciseListScreen.tsx
│       ├── ExercisePlayerScreen.tsx
│       ├── MeditationScreen.tsx
│       ├── ProgressScreen.tsx
│       ├── ProfileScreen.tsx
│       └── SubscriptionScreen.tsx
└── assets/                 # App icons and splash screens
```

## Features

- **Personalized 30-Day Plans**: AI-powered exercise programs
- **Video Workouts**: Guided exercise videos with countdown timers
- **Meditation Sessions**: 6 guided audio meditations
- **Progress Tracking**: Detailed analytics and achievements
- **Subscription System**: Free trial (3 days) + Pro subscription

## Building for Production

### Android (APK/AAB)

1. Install EAS CLI:
```bash
npm install -g eas-cli
```

2. Configure EAS:
```bash
eas build:configure
```

3. Build for Android:
```bash
eas build --platform android
```

### iOS

1. Build for iOS:
```bash
eas build --platform ios
```

## API Configuration

Update the API URL in `app.json`:

```json
{
  "expo": {
    "extra": {
      "apiUrl": "https://your-production-api.com"
    }
  }
}
```

## Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development and build tools
- **React Navigation** - Navigation library
- **Expo AV** - Video and audio playback
- **React Query** - Server state management
- **Expo Linear Gradient** - Gradient backgrounds

## License

Private - All rights reserved.
