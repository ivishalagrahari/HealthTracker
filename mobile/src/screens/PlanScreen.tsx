import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp, FREE_TRIAL_DAYS } from '../lib/app-context';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function PlanScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { currentDay, completedDays, isSubscribed, condition } = useApp();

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
          <Text style={styles.title}>Your 30-Day Plan</Text>
          <Text style={styles.subtitle}>
            Personalized for {condition === 'ED' ? 'Erectile Function' : 'Duration Control'}
          </Text>
        </View>

        {!isSubscribed && (
          <TouchableOpacity 
            style={styles.upgradeBanner}
            onPress={() => navigation.navigate('Subscription')}
          >
            <Ionicons name="lock-closed" size={20} color={colors.accent} />
            <View style={styles.upgradeContent}>
              <Text style={styles.upgradeTitle}>Free Trial Active</Text>
              <Text style={styles.upgradeText}>
                Days 1-{FREE_TRIAL_DAYS} unlocked • Upgrade for all 30 days
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.accent} />
          </TouchableOpacity>
        )}

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>Overall Progress</Text>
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
            {completedDays.length} of 30 days completed
          </Text>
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
                <Ionicons name="checkmark-circle" size={24} color={colors.success} />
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
            colors={[colors.primary, colors.primaryDark]}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>START YOUR 30-DAY WORKOUT</Text>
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
    gap: spacing.sm,
  },
  upgradeContent: {
    flex: 1,
  },
  upgradeTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.accent,
  },
  upgradeText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  progressSection: {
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
  progressTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  progressPercent: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.primary,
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
    backgroundColor: colors.primary,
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
    borderColor: colors.primary,
    backgroundColor: 'rgba(41, 98, 255, 0.1)',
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
    backgroundColor: colors.primary,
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
    color: colors.primary,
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
  },
  buttonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  buttonText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});
