import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp } from '../lib/app-context';

export default function ProgressScreen() {
  const { completedDays, currentDay, condition } = useApp();

  const completionRate = Math.round((completedDays.length / 30) * 100);
  const streak = completedDays.length;
  const exercisesCompleted = completedDays.length * 7;

  const weeklyData = [
    { day: 'M', completed: completedDays.includes(1) },
    { day: 'T', completed: completedDays.includes(2) },
    { day: 'W', completed: completedDays.includes(3) },
    { day: 'T', completed: completedDays.includes(4) },
    { day: 'F', completed: completedDays.includes(5) },
    { day: 'S', completed: completedDays.includes(6) },
    { day: 'S', completed: completedDays.includes(7) },
  ];

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Your Progress</Text>
        <Text style={styles.subtitle}>
          Track your {condition === 'ED' ? 'erectile function' : 'duration control'} journey
        </Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.mainCard}>
          <View style={styles.progressCircle}>
            <Text style={styles.progressPercent}>{completionRate}%</Text>
            <Text style={styles.progressLabel}>Complete</Text>
          </View>
          <View style={styles.progressStats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{completedDays.length}</Text>
              <Text style={styles.statLabel}>Days Done</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{30 - completedDays.length}</Text>
              <Text style={styles.statLabel}>Days Left</Text>
            </View>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: 'rgba(34, 197, 94, 0.15)' }]}>
            <Ionicons name="flame" size={28} color={colors.warning} />
            <Text style={[styles.cardValue, { color: colors.warning }]}>{streak}</Text>
            <Text style={styles.cardLabel}>Day Streak</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: 'rgba(41, 98, 255, 0.15)' }]}>
            <Ionicons name="fitness" size={28} color={colors.primary} />
            <Text style={[styles.cardValue, { color: colors.primary }]}>{exercisesCompleted}</Text>
            <Text style={styles.cardLabel}>Exercises</Text>
          </View>
        </View>

        <View style={styles.weeklyCard}>
          <Text style={styles.sectionTitle}>This Week</Text>
          <View style={styles.weekDays}>
            {weeklyData.map((item, index) => (
              <View key={index} style={styles.dayColumn}>
                <View style={[
                  styles.dayIndicator,
                  item.completed && styles.dayCompleted
                ]}>
                  {item.completed && (
                    <Ionicons name="checkmark" size={16} color={colors.textPrimary} />
                  )}
                </View>
                <Text style={styles.dayLabel}>{item.day}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.achievementsCard}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achievementsList}>
            <View style={styles.achievement}>
              <View style={[styles.achievementIcon, completedDays.length >= 1 && styles.achievementUnlocked]}>
                <Ionicons name="star" size={24} color={completedDays.length >= 1 ? colors.accent : colors.textTertiary} />
              </View>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>First Step</Text>
                <Text style={styles.achievementDesc}>Complete your first day</Text>
              </View>
              {completedDays.length >= 1 && (
                <Ionicons name="checkmark-circle" size={24} color={colors.success} />
              )}
            </View>
            <View style={styles.achievement}>
              <View style={[styles.achievementIcon, completedDays.length >= 7 && styles.achievementUnlocked]}>
                <Ionicons name="flame" size={24} color={completedDays.length >= 7 ? colors.warning : colors.textTertiary} />
              </View>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>Week Warrior</Text>
                <Text style={styles.achievementDesc}>Complete 7 days</Text>
              </View>
              {completedDays.length >= 7 && (
                <Ionicons name="checkmark-circle" size={24} color={colors.success} />
              )}
            </View>
            <View style={styles.achievement}>
              <View style={[styles.achievementIcon, completedDays.length >= 30 && styles.achievementUnlocked]}>
                <Ionicons name="trophy" size={24} color={completedDays.length >= 30 ? colors.success : colors.textTertiary} />
              </View>
              <View style={styles.achievementContent}>
                <Text style={styles.achievementTitle}>Champion</Text>
                <Text style={styles.achievementDesc}>Complete 30 days</Text>
              </View>
              {completedDays.length >= 30 && (
                <Ionicons name="checkmark-circle" size={24} color={colors.success} />
              )}
            </View>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 70,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  mainCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  progressCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.lg,
  },
  progressPercent: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  progressLabel: {
    fontSize: fontSize.xs,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  progressStats: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.cardBorder,
  },
  statValue: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.xs,
  },
  cardValue: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
  },
  cardLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  weeklyCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayColumn: {
    alignItems: 'center',
    gap: spacing.xs,
  },
  dayIndicator: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayCompleted: {
    backgroundColor: colors.success,
  },
  dayLabel: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  achievementsCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    marginBottom: 100,
  },
  achievementsList: {
    gap: spacing.md,
  },
  achievement: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  achievementUnlocked: {
    backgroundColor: 'rgba(242, 180, 59, 0.2)',
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  achievementDesc: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});
