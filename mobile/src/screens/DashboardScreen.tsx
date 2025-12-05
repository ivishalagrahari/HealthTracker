import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp, FREE_TRIAL_DAYS } from '../lib/app-context';

const { width } = Dimensions.get('window');

const motivationalQuotes = [
  "Every rep counts. Keep pushing!",
  "Consistency beats intensity.",
  "You're stronger than yesterday.",
  "Progress, not perfection.",
  "Your body adapts. Trust the process.",
];

export default function DashboardScreen() {
  const navigation = useNavigation();
  const { user, currentDay, completedDays, isSubscribed, streak, confidenceScore, condition } = useApp();
  const [quote, setQuote] = useState('');
  
  const fadeAnim = useState(new Animated.Value(0))[0];
  const scaleAnim = useState(new Animated.Value(0.95))[0];

  useEffect(() => {
    setQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
    
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const completionRate = Math.round((completedDays.length / 30) * 100);
  const exercisesToday = currentDay <= 7 ? 6 : currentDay <= 15 ? 7 : 8;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getPhase = () => {
    if (currentDay <= 7) return { name: 'Foundation', color: '#3b82f6' };
    if (currentDay <= 14) return { name: 'Development', color: '#8b5cf6' };
    if (currentDay <= 21) return { name: 'Strengthening', color: '#f59e0b' };
    return { name: 'Mastery', color: colors.accent };
  };

  const phase = getPhase();

  return (
    <LinearGradient
      colors={['#0f172a', '#1e293b', '#0f172a']}
      style={styles.container}
    >
      <ScrollView 
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>{getGreeting()}</Text>
              <Text style={styles.userName}>{user?.name || 'Champion'}</Text>
            </View>
            <TouchableOpacity 
              style={styles.profileButton}
              onPress={() => navigation.navigate('Profile' as never)}
            >
              <LinearGradient
                colors={[colors.accent, '#059669']}
                style={styles.profileGradient}
              >
                <Text style={styles.profileInitial}>
                  {(user?.name || 'U').charAt(0).toUpperCase()}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {!isSubscribed && (
            <TouchableOpacity 
              style={styles.upgradeBanner}
              onPress={() => navigation.navigate('Subscription' as never)}
            >
              <View style={styles.upgradeIconBg}>
                <Ionicons name="diamond" size={16} color="#fbbf24" />
              </View>
              <View style={styles.upgradeContent}>
                <Text style={styles.upgradeTitle}>Free Trial Active</Text>
                <Text style={styles.upgradeText}>
                  {FREE_TRIAL_DAYS} days free • Upgrade for full access
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color="#fbbf24" />
            </TouchableOpacity>
          )}
        </Animated.View>

        <Animated.View style={[styles.heroCard, { transform: [{ scale: scaleAnim }] }]}>
          <LinearGradient
            colors={[colors.accent, '#059669']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroGradient}
          >
            <View style={styles.heroHeader}>
              <View style={styles.dayBadge}>
                <Text style={styles.dayLabel}>DAY</Text>
                <Text style={styles.dayNumber}>{currentDay}</Text>
              </View>
              <View style={styles.phaseBadge}>
                <Text style={styles.phaseText}>{phase.name} Phase</Text>
              </View>
            </View>

            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>Today's Workout</Text>
              <Text style={styles.heroSubtitle}>{exercisesToday} exercises • ~15 min</Text>
            </View>

            <TouchableOpacity
              style={styles.startButton}
              onPress={() => navigation.navigate('Days' as never)}
              activeOpacity={0.9}
            >
              <View style={styles.startButtonInner}>
                <Text style={styles.startButtonText}>START NOW</Text>
                <Ionicons name="play" size={18} color={colors.accent} />
              </View>
            </TouchableOpacity>

            <View style={styles.heroDecor}>
              <View style={styles.decorCircle1} />
              <View style={styles.decorCircle2} />
            </View>
          </LinearGradient>
        </Animated.View>

        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <View style={[styles.statIconBg, { backgroundColor: 'rgba(251, 146, 60, 0.15)' }]}>
              <Ionicons name="flame" size={22} color="#fb923c" />
            </View>
            <Text style={styles.statValue}>{streak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={[styles.statIconBg, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <Ionicons name="checkmark-circle" size={22} color={colors.accent} />
            </View>
            <Text style={styles.statValue}>{completedDays.length}</Text>
            <Text style={styles.statLabel}>Days Done</Text>
          </View>
          
          <View style={styles.statCard}>
            <View style={[styles.statIconBg, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="trending-up" size={22} color="#3b82f6" />
            </View>
            <Text style={styles.statValue}>{completionRate}%</Text>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressTitle}>30-Day Progress</Text>
            <Text style={styles.progressPercent}>{completionRate}%</Text>
          </View>
          <View style={styles.progressBarBg}>
            <Animated.View 
              style={[
                styles.progressBarFill, 
                { width: `${completionRate}%` }
              ]} 
            />
          </View>
          <View style={styles.progressMeta}>
            <Text style={styles.progressMetaText}>
              {completedDays.length} of 30 days completed
            </Text>
            <Text style={styles.progressMetaText}>
              {30 - completedDays.length} days remaining
            </Text>
          </View>
        </View>

        <View style={styles.confidenceCard}>
          <View style={styles.confidenceHeader}>
            <View style={styles.confidenceIconBg}>
              <Ionicons name="star" size={20} color="#fbbf24" />
            </View>
            <View style={styles.confidenceInfo}>
              <Text style={styles.confidenceTitle}>Confidence Score</Text>
              <Text style={styles.confidenceDesc}>Based on your progress</Text>
            </View>
            <Text style={styles.confidenceValue}>{confidenceScore || 0}</Text>
          </View>
          <View style={styles.confidenceBarBg}>
            <View style={[styles.confidenceBarFill, { width: `${confidenceScore || 0}%` }]} />
          </View>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Meditation' as never)}
          >
            <LinearGradient
              colors={['rgba(139, 92, 246, 0.15)', 'rgba(139, 92, 246, 0.05)']}
              style={styles.actionGradient}
            >
              <View style={styles.actionIconBg}>
                <Ionicons name="leaf" size={24} color="#a78bfa" />
              </View>
              <Text style={styles.actionTitle}>Meditate</Text>
              <Text style={styles.actionDesc}>Reduce stress</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Progress' as never)}
          >
            <LinearGradient
              colors={['rgba(16, 185, 129, 0.15)', 'rgba(16, 185, 129, 0.05)']}
              style={styles.actionGradient}
            >
              <View style={styles.actionIconBg}>
                <Ionicons name="analytics" size={24} color={colors.accent} />
              </View>
              <Text style={styles.actionTitle}>Analytics</Text>
              <Text style={styles.actionDesc}>View progress</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Library' as never)}
          >
            <LinearGradient
              colors={['rgba(59, 130, 246, 0.15)', 'rgba(59, 130, 246, 0.05)']}
              style={styles.actionGradient}
            >
              <View style={styles.actionIconBg}>
                <Ionicons name="book" size={24} color="#60a5fa" />
              </View>
              <Text style={styles.actionTitle}>Learn</Text>
              <Text style={styles.actionDesc}>Articles & tips</Text>
            </LinearGradient>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => navigation.navigate('Chat' as never)}
          >
            <LinearGradient
              colors={['rgba(251, 146, 60, 0.15)', 'rgba(251, 146, 60, 0.05)']}
              style={styles.actionGradient}
            >
              <View style={styles.actionIconBg}>
                <Ionicons name="chatbubbles" size={24} color="#fb923c" />
              </View>
              <Text style={styles.actionTitle}>AI Doctor</Text>
              <Text style={styles.actionDesc}>Ask questions</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={styles.quoteCard}>
          <Ionicons name="bulb" size={22} color="#fbbf24" />
          <Text style={styles.quoteText}>{quote}</Text>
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
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  greeting: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  userName: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  profileButton: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  profileGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  upgradeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 191, 36, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.2)',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    gap: spacing.sm,
  },
  upgradeIconBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  upgradeContent: {
    flex: 1,
  },
  upgradeTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  upgradeText: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  heroCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
  },
  heroGradient: {
    padding: spacing.lg,
    position: 'relative',
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  dayBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  dayLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
    letterSpacing: 1,
  },
  dayNumber: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  phaseBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  phaseText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  heroContent: {
    marginBottom: spacing.lg,
  },
  heroTitle: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  heroSubtitle: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: spacing.xs,
  },
  startButton: {
    alignSelf: 'flex-start',
  },
  startButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
    gap: spacing.sm,
  },
  startButtonText: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.accent,
  },
  heroDecor: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 150,
  },
  decorCircle1: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    right: -40,
    top: 20,
  },
  decorCircle2: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    right: 30,
    bottom: 10,
  },
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  statIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  statLabel: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
    marginTop: 2,
  },
  progressCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    color: colors.accent,
  },
  progressBarBg: {
    height: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 5,
  },
  progressMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  progressMetaText: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  confidenceCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    backgroundColor: 'rgba(251, 191, 36, 0.08)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.15)',
  },
  confidenceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  confidenceIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(251, 191, 36, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confidenceInfo: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  confidenceTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  confidenceDesc: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  confidenceValue: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: '#fbbf24',
  },
  confidenceBarBg: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  confidenceBarFill: {
    height: '100%',
    backgroundColor: '#fbbf24',
    borderRadius: 3,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  actionCard: {
    width: (width - spacing.lg * 2 - spacing.sm) / 2,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  actionGradient: {
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: borderRadius.lg,
  },
  actionIconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  actionTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  actionDesc: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
    marginTop: 2,
  },
  quoteCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 191, 36, 0.08)',
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.15)',
    gap: spacing.md,
  },
  quoteText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
});
