import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp, FREE_TRIAL_EXERCISES } from '../lib/app-context';

export default function DashboardScreen() {
  const navigation = useNavigation();
  const { user, currentDay, completedDays, isSubscribed, streak, confidenceScore } = useApp();

  const completionRate = Math.round((completedDays.length / 30) * 100);

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.name}>{user?.name || 'Champion'}</Text>
          </View>
          <View style={styles.dayBadge}>
            <Text style={styles.dayLabel}>Day</Text>
            <Text style={styles.dayNumber}>{currentDay}</Text>
          </View>
        </View>

        {!isSubscribed && (
          <TouchableOpacity 
            style={styles.trialBanner}
            onPress={() => navigation.navigate('Subscription' as never)}
          >
            <Ionicons name="sparkles" size={20} color={colors.gold} />
            <Text style={styles.trialText}>
              Free Access: {FREE_TRIAL_EXERCISES.kegel} Kegels, {FREE_TRIAL_EXERCISES.breathing} Breathing, {FREE_TRIAL_EXERCISES.yoga} Yoga
            </Text>
            <Ionicons name="chevron-forward" size={20} color={colors.gold} />
          </TouchableOpacity>
        )}

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Ionicons name="flame" size={24} color={colors.warning} />
            <Text style={styles.statValue}>{streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="checkmark-circle" size={24} color={colors.accent} />
            <Text style={styles.statValue}>{completedDays.length}</Text>
            <Text style={styles.statLabel}>Days Done</Text>
          </View>
          <View style={styles.statCard}>
            <Ionicons name="trending-up" size={24} color={colors.info} />
            <Text style={styles.statValue}>{completionRate}%</Text>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
        </View>

        <View style={styles.confidenceCard}>
          <View style={styles.confidenceHeader}>
            <Text style={styles.confidenceTitle}>Weekly Confidence Score</Text>
            <View style={styles.confidenceBadge}>
              <Ionicons name="star" size={14} color={colors.gold} />
              <Text style={styles.confidenceScore}>{confidenceScore || 0}</Text>
            </View>
          </View>
          <View style={styles.confidenceBar}>
            <View style={[styles.confidenceFill, { width: `${confidenceScore || 0}%` }]} />
          </View>
          <Text style={styles.confidenceText}>
            Keep completing exercises to boost your score!
          </Text>
        </View>

        <TouchableOpacity
          style={styles.workoutCard}
          onPress={() => navigation.navigate('Plan' as never)}
        >
          <LinearGradient
            colors={[colors.accent, '#3d9140']}
            style={styles.workoutGradient}
          >
            <View style={styles.workoutContent}>
              <Text style={styles.workoutTitle}>Today's Workout</Text>
              <Text style={styles.workoutSubtitle}>Day {currentDay} • Ready to start</Text>
            </View>
            <View style={styles.playButton}>
              <Ionicons name="play" size={32} color={colors.accent} />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Meditation' as never)}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(33, 150, 243, 0.2)' }]}>
              <Ionicons name="leaf" size={24} color={colors.info} />
            </View>
            <Text style={styles.actionText}>Meditate</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Progress' as never)}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(76, 175, 80, 0.2)' }]}>
              <Ionicons name="stats-chart" size={24} color={colors.accent} />
            </View>
            <Text style={styles.actionText}>Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Library' as never)}
          >
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(156, 39, 176, 0.2)' }]}>
              <Ionicons name="library" size={24} color="#CE93D8" />
            </View>
            <Text style={styles.actionText}>Library</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tipCard}>
          <Ionicons name="bulb" size={24} color={colors.gold} />
          <View style={styles.tipContent}>
            <Text style={styles.tipTitle}>Pro Tip</Text>
            <Text style={styles.tipText}>
              Consistency is key! Complete your exercises at the same time each day for best results.
            </Text>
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
  scrollView: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  name: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  dayBadge: {
    backgroundColor: colors.accent,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  dayLabel: {
    fontSize: fontSize.xs,
    color: colors.textPrimary,
    opacity: 0.8,
  },
  dayNumber: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  trialBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(242, 180, 59, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(242, 180, 59, 0.3)',
    marginHorizontal: spacing.lg,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  trialText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.gold,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  confidenceCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  confidenceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  confidenceTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  confidenceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  confidenceScore: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.gold,
  },
  confidenceBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: spacing.sm,
  },
  confidenceFill: {
    height: '100%',
    backgroundColor: colors.gold,
    borderRadius: 4,
  },
  confidenceText: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  workoutCard: {
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  workoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  workoutContent: {
    flex: 1,
  },
  workoutTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  workoutSubtitle: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  playButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.textPrimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.sm,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  tipCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(242, 180, 59, 0.1)',
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(242, 180, 59, 0.2)',
    marginBottom: 100,
    gap: spacing.md,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.gold,
    marginBottom: spacing.xs,
  },
  tipText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
