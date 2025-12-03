import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp, FREE_TRIAL_DAYS } from '../lib/app-context';

export default function DashboardScreen() {
  const navigation = useNavigation();
  const { user, currentDay, completedDays, isSubscribed } = useApp();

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
            <Ionicons name="sparkles" size={20} color={colors.accent} />
            <Text style={styles.trialText}>
              Free Trial: Days 1-{FREE_TRIAL_DAYS} • Upgrade for full access
            </Text>
            <Ionicons name="chevron-forward" size={20} color={colors.accent} />
          </TouchableOpacity>
        )}

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{completedDays.length}</Text>
            <Text style={styles.statLabel}>Days Done</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{completionRate}%</Text>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{30 - currentDay}</Text>
            <Text style={styles.statLabel}>Days Left</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.workoutCard}
          onPress={() => navigation.navigate('Plan' as never)}
        >
          <LinearGradient
            colors={[colors.primary, colors.primaryDark]}
            style={styles.workoutGradient}
          >
            <View style={styles.workoutContent}>
              <Text style={styles.workoutTitle}>Today's Workout</Text>
              <Text style={styles.workoutSubtitle}>Day {currentDay} • Ready to start</Text>
            </View>
            <View style={styles.playButton}>
              <Ionicons name="play" size={32} color={colors.primary} />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Meditation' as never)}
          >
            <Ionicons name="leaf" size={28} color={colors.success} />
            <Text style={styles.actionText}>Meditate</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Progress' as never)}
          >
            <Ionicons name="stats-chart" size={28} color={colors.primary} />
            <Text style={styles.actionText}>Progress</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.tipCard}>
          <Ionicons name="bulb" size={24} color={colors.accent} />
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
    backgroundColor: colors.primary,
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
    color: colors.accent,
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
  },
  statValue: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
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
    padding: spacing.lg,
    alignItems: 'center',
    gap: spacing.sm,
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
    marginBottom: spacing.xxl,
    gap: spacing.md,
  },
  tipContent: {
    flex: 1,
  },
  tipTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.accent,
    marginBottom: spacing.xs,
  },
  tipText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
