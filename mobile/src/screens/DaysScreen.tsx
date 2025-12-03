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

export default function DaysScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { currentDay, completedDays, isSubscribed } = useApp();

  const days = Array.from({ length: 30 }, (_, i) => i + 1);

  const getDayStatus = (day: number) => {
    if (completedDays.includes(day)) return 'completed';
    if (day === currentDay) return 'current';
    if (day < currentDay) return 'available';
    if (!isSubscribed && day > FREE_TRIAL_DAYS) return 'locked';
    if (day <= currentDay + 1) return 'available';
    return 'locked';
  };

  const getPhase = (day: number) => {
    if (day <= 7) return 'Foundation';
    if (day <= 14) return 'Development';
    if (day <= 21) return 'Strengthening';
    return 'Mastery';
  };

  const handleDayPress = (day: number) => {
    const status = getDayStatus(day);
    if (status === 'locked') {
      if (!isSubscribed && day > FREE_TRIAL_DAYS) {
        navigation.navigate('Subscription');
      }
      return;
    }
    navigation.navigate('ExerciseList', { day });
  };

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.title}>30-Day Program</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {days.map((day) => {
            const status = getDayStatus(day);
            const isNewPhase = day === 1 || day === 8 || day === 15 || day === 22;

            return (
              <React.Fragment key={day}>
                {isNewPhase && (
                  <View style={styles.phaseHeader}>
                    <Text style={styles.phaseText}>{getPhase(day)}</Text>
                  </View>
                )}
                <TouchableOpacity
                  style={[
                    styles.dayCard,
                    status === 'completed' && styles.dayCompleted,
                    status === 'current' && styles.dayCurrent,
                    status === 'locked' && styles.dayLocked,
                  ]}
                  onPress={() => handleDayPress(day)}
                  disabled={status === 'locked'}
                >
                  {status === 'completed' ? (
                    <Ionicons name="checkmark" size={24} color={colors.success} />
                  ) : status === 'current' ? (
                    <Text style={styles.dayNumberCurrent}>{day}</Text>
                  ) : status === 'locked' ? (
                    <Ionicons name="lock-closed" size={20} color={colors.textTertiary} />
                  ) : (
                    <Text style={styles.dayNumber}>{day}</Text>
                  )}
                </TouchableOpacity>
              </React.Fragment>
            );
          })}
        </View>

        <View style={styles.legend}>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.success }]} />
            <Text style={styles.legendText}>Completed</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.primary }]} />
            <Text style={styles.legendText}>Current</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendDot, { backgroundColor: colors.textTertiary }]} />
            <Text style={styles.legendText}>Locked</Text>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    paddingBottom: spacing.lg,
  },
  phaseHeader: {
    width: '100%',
    paddingVertical: spacing.sm,
  },
  phaseText: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.primary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  dayCard: {
    width: '18%',
    aspectRatio: 1,
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayCompleted: {
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    borderColor: colors.success,
  },
  dayCurrent: {
    backgroundColor: 'rgba(41, 98, 255, 0.2)',
    borderColor: colors.primary,
    borderWidth: 2,
  },
  dayLocked: {
    opacity: 0.5,
  },
  dayNumber: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  dayNumberCurrent: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.primary,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
    paddingVertical: spacing.lg,
    marginBottom: spacing.xxl,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
});
