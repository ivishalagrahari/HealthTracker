import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp } from '../lib/app-context';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const dailyTasks = [
  { icon: 'fitness', label: 'Kegel Exercise', type: 'kegel', duration: '5 min', color: colors.kegel.dot },
  { icon: 'cloud', label: 'Breathing Exercise', type: 'breathing', duration: '3 min', color: colors.breathing.dot },
  { icon: 'body', label: 'Yoga Pose', type: 'yoga', duration: '8 min', color: colors.yoga.dot },
  { icon: 'nutrition', label: 'Nutrition Tip', type: 'nutrition', duration: 'Read', color: colors.nutrition.dot },
];

export default function PlanScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { currentDay, completedDays, isSubscribed, condition, streak } = useApp();

  const phases = [
    { name: 'Foundation', days: '1-7', description: 'Build awareness and basic strength' },
    { name: 'Development', days: '8-14', description: 'Increase intensity and control' },
    { name: 'Strengthening', days: '15-21', description: 'Advanced techniques and power' },
    { name: 'Mastery', days: '22-30', description: 'Peak performance and maintenance' },
  ];

  const getCurrentPhase = () => {
    if (currentDay <= 7) return 0;
    if (currentDay <= 14) return 1;
    if (currentDay <= 21) return 2;
    return 3;
  };

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Your Plan</Text>
            <Text style={styles.subtitle}>
              {condition === 'ED' ? 'Erectile Function' : condition === 'PE' ? 'Duration Control' : 'Complete'} Program
            </Text>
          </View>
          <View style={styles.streakBadge}>
            <Ionicons name="flame" size={18} color={colors.warning} />
            <Text style={styles.streakText}>{streak}</Text>
          </View>
        </View>

        {!isSubscribed && (
          <TouchableOpacity 
            style={styles.upgradeBanner}
            onPress={() => navigation.navigate('Subscription')}
          >
            <View style={styles.upgradeIcon}>
              <Ionicons name="diamond" size={20} color={colors.gold} />
            </View>
            <View style={styles.upgradeContent}>
              <Text style={styles.upgradeTitle}>Limited Access</Text>
              <Text style={styles.upgradeText}>
                Upgrade to unlock all exercises & features
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.gold} />
          </TouchableOpacity>
        )}

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Day {currentDay} of 30</Text>
            <Text style={styles.progressPercent}>
              {Math.round((completedDays.length / 30) * 100)}%
            </Text>
          </View>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${(completedDays.length / 30) * 100}%` }
              ]} 
            />
          </View>
          <Text style={styles.progressSubtext}>
            {completedDays.length} days completed • {30 - completedDays.length} remaining
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Today's Tasks</Text>
        <View style={styles.tasksContainer}>
          {dailyTasks.map((task, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.taskCard}
              onPress={() => navigation.navigate('Days')}
            >
              <View style={[styles.taskIcon, { backgroundColor: task.color + '30' }]}>
                <Ionicons name={task.icon as any} size={22} color={task.color} />
              </View>
              <View style={styles.taskContent}>
                <Text style={styles.taskLabel}>{task.label}</Text>
                <Text style={styles.taskDuration}>{task.duration}</Text>
              </View>
              <View style={styles.playButton}>
                <Ionicons name="play" size={14} color={colors.textPrimary} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Program Phases</Text>
        {phases.map((phase, index) => (
          <View 
            key={index} 
            style={[
              styles.phaseCard,
              getCurrentPhase() === index && styles.phaseCardActive
            ]}
          >
            <View style={styles.phaseIndicator}>
              {getCurrentPhase() > index ? (
                <Ionicons name="checkmark-circle" size={24} color={colors.accent} />
              ) : getCurrentPhase() === index ? (
                <View style={styles.currentDot} />
              ) : (
                <View style={styles.futureDot} />
              )}
            </View>
            <View style={styles.phaseContent}>
              <Text style={styles.phaseName}>{phase.name}</Text>
              <Text style={styles.phaseDays}>Days {phase.days}</Text>
              <Text style={styles.phaseDescription}>{phase.description}</Text>
            </View>
          </View>
        ))}

        <TouchableOpacity
          style={styles.startButton}
          onPress={() => navigation.navigate('Days')}
        >
          <LinearGradient
            colors={[colors.accent, '#3d9140']}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>START DAY {currentDay}</Text>
            <Ionicons name="arrow-forward" size={20} color={colors.textPrimary} />
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 152, 0, 0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    gap: spacing.xs,
  },
  streakText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.warning,
  },
  upgradeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(242, 180, 59, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(242, 180, 59, 0.3)',
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  upgradeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(242, 180, 59, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  upgradeContent: {
    flex: 1,
  },
  upgradeTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.gold,
  },
  upgradeText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  progressCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  progressLabel: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  progressPercent: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.accent,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 4,
  },
  progressSubtext: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  tasksContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  taskIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  taskContent: {
    flex: 1,
  },
  taskLabel: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  taskDuration: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  phaseCard: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.md,
    marginBottom: spacing.sm,
  },
  phaseCardActive: {
    borderColor: colors.accent,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  phaseIndicator: {
    width: 32,
    alignItems: 'center',
    paddingTop: spacing.xs,
  },
  currentDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.accent,
  },
  futureDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.textTertiary,
    opacity: 0.3,
  },
  phaseContent: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  phaseName: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  phaseDays: {
    fontSize: fontSize.sm,
    color: colors.accent,
    marginVertical: spacing.xs,
  },
  phaseDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  startButton: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xl,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    marginBottom: 100,
  },
  buttonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.sm,
  },
  buttonText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});
