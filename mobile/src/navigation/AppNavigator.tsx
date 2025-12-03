import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../lib/theme';
import { useApp } from '../lib/app-context';

import LandingScreen from '../screens/LandingScreen';
import ConditionScreen from '../screens/ConditionScreen';
import QuestionnaireScreen from '../screens/QuestionnaireScreen';
import AnalysisScreen from '../screens/AnalysisScreen';
import DashboardScreen from '../screens/DashboardScreen';
import PlanScreen from '../screens/PlanScreen';
import DaysScreen from '../screens/DaysScreen';
import ExerciseListScreen from '../screens/ExerciseListScreen';
import ExercisePlayerScreen from '../screens/ExercisePlayerScreen';
import LibraryScreen from '../screens/LibraryScreen';
import CommunityScreen from '../screens/CommunityScreen';
import ChatScreen from '../screens/ChatScreen';
import MeditationScreen from '../screens/MeditationScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SubscriptionScreen from '../screens/SubscriptionScreen';
import PasscodeScreen from '../screens/PasscodeScreen';

export type RootStackParamList = {
  Landing: undefined;
  Condition: undefined;
  Questionnaire: { condition: 'ED' | 'PE' | 'BOTH' };
  Analysis: undefined;
  MainTabs: undefined;
  Days: undefined;
  ExerciseList: { day: number };
  ExercisePlayer: { day: number; exerciseId: string; name: string; type: string };
  Meditation: undefined;
  Progress: undefined;
  Subscription: undefined;
  Passcode: { mode: 'unlock' | 'set' };
};

export type TabParamList = {
  Plan: undefined;
  Library: undefined;
  Community: undefined;
  Chat: undefined;
  Profile: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.backgroundStart,
          borderTopColor: colors.cardBorder,
          borderTopWidth: 1,
          height: 85,
          paddingBottom: 25,
          paddingTop: 10,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textTertiary,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
        },
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'home';
          
          if (route.name === 'Plan') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          } else if (route.name === 'Library') {
            iconName = focused ? 'library' : 'library-outline';
          } else if (route.name === 'Community') {
            iconName = focused ? 'people' : 'people-outline';
          } else if (route.name === 'Chat') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }
          
          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Plan" component={PlanScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
      <Tab.Screen name="Community" component={CommunityScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { isAuthenticated, isLoading, condition, isAppLocked, passcodeEnabled } = useApp();

  if (isLoading) {
    return null;
  }

  if (passcodeEnabled && isAppLocked) {
    return (
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen 
            name="Passcode" 
            component={PasscodeScreen}
            initialParams={{ mode: 'unlock' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.backgroundStart },
          animation: 'slide_from_right',
        }}
      >
        {!isAuthenticated ? (
          <>
            <Stack.Screen name="Landing" component={LandingScreen} />
            <Stack.Screen name="Condition" component={ConditionScreen} />
            <Stack.Screen name="Questionnaire" component={QuestionnaireScreen} />
            <Stack.Screen name="Analysis" component={AnalysisScreen} />
          </>
        ) : !condition ? (
          <>
            <Stack.Screen name="Condition" component={ConditionScreen} />
            <Stack.Screen name="Questionnaire" component={QuestionnaireScreen} />
            <Stack.Screen name="Analysis" component={AnalysisScreen} />
            <Stack.Screen name="MainTabs" component={MainTabs} />
          </>
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="Days" component={DaysScreen} />
            <Stack.Screen name="ExerciseList" component={ExerciseListScreen} />
            <Stack.Screen name="ExercisePlayer" component={ExercisePlayerScreen} />
            <Stack.Screen name="Meditation" component={MeditationScreen} />
            <Stack.Screen name="Progress" component={ProgressScreen} />
            <Stack.Screen 
              name="Subscription" 
              component={SubscriptionScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen 
              name="Passcode" 
              component={PasscodeScreen}
              options={{ presentation: 'modal' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
