import React, { useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'ExerciseList'>;

interface Exercise {
  id: string;
  name: string;
  duration: string;
  type: 'kegel' | 'breathing' | 'yoga';
}

const allKegelExercises = [
  { name: 'Pelvic Floor Awareness', duration: '00:20' },
  { name: 'Pelvic Floor Clench', duration: '00:30' },
  { name: 'Quick Pulses', duration: '00:30' },
  { name: 'Hold & Release', duration: '00:45' },
  { name: 'Elevator Kegels', duration: '00:40' },
  { name: 'Power Kegels', duration: '00:45' },
];

const allBreathingExercises = [
  { name: 'Box Breathing', duration: '00:20' },
  { name: '4-7-8 Breathing', duration: '00:25' },
  { name: 'Diaphragm Breathing', duration: '00:30' },
  { name: 'Deep Ocean Breath', duration: '00:35' },
];

const allYogaExercises = [
  { name: "Child's Pose", duration: '00:45' },
  { name: 'Bridge Pose', duration: '00:40' },
  { name: 'Cat-Cow Pose', duration: '00:40' },
  { name: 'Warrior Pose I', duration: '00:45' },
  { name: 'Downward Dog', duration: '00:45' },
];

const categoryColors = {
  kegel: { bg: colors.kegel.bg, text: colors.kegel.text, dot: colors.kegel.dot },
  breathing: { bg: colors.breathing.bg, text: colors.breathing.text, dot: colors.breathing.dot },
  yoga: { bg: colors.yoga.bg, text: colors.yoga.text, dot: colors.yoga.dot },
};

const categoryLabels = {
  kegel: 'Pelvic Floor',
  breathing: 'Breathing',
  yoga: 'Yoga',
};

export default function ExerciseListScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { day } = route.params;

  const exercises = useMemo(() => {
    const list: Exercise[] = [];
    
    const kegelCount = day <= 7 ? 2 : day <= 15 ? 3 : 4;
    const breathingCount = 2;
    const yogaCount = day <= 7 ? 2 : 3;

    for (let i = 0; i < kegelCount; i++) {
      const ex = allKegelExercises[(i + day) % allKegelExercises.length];
      list.push({ ...ex, id: `kegel-${i}`, type: 'kegel' });
    }

    for (let i = 0; i < breathingCount; i++) {
      const ex = allBreathingExercises[(i + day) % allBreathingExercises.length];
      list.push({ ...ex, id: `breathing-${i}`, type: 'breathing' });
    }

    for (let i = 0; i < yogaCount; i++) {
      const ex = allYogaExercises[(i + day) % allYogaExercises.length];
      list.push({ ...ex, id: `yoga-${i}`, type: 'yoga' });
    }

    return list;
  }, [day]);

  const handleExercisePress = (exercise: Exercise) => {
    navigation.navigate('ExercisePlayer', {
      day,
      exerciseId: exercise.id,
      name: exercise.name,
      type: exercise.type,
    });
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
        <View>
          <Text style={styles.title}>Day {day}</Text>
          <Text style={styles.subtitle}>{exercises.length} exercises</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.exerciseList}>
          {exercises.map((exercise, index) => (
            <TouchableOpacity
              key={exercise.id}
              style={styles.exerciseCard}
              onPress={() => handleExercisePress(exercise)}
            >
              <View style={[styles.exerciseIcon, { backgroundColor: categoryColors[exercise.type].bg }]}>
                <Ionicons 
                  name={
                    exercise.type === 'kegel' ? 'fitness' :
                    exercise.type === 'breathing' ? 'cloud' : 'body'
                  } 
                  size={24} 
                  color={categoryColors[exercise.type].text} 
                />
              </View>
              
              <View style={styles.exerciseContent}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <View style={styles.exerciseMeta}>
                  <View style={[styles.categoryDot, { backgroundColor: categoryColors[exercise.type].dot }]} />
                  <Text style={[styles.categoryText, { color: categoryColors[exercise.type].text }]}>
                    {categoryLabels[exercise.type]}
                  </Text>
                </View>
              </View>

              <View style={styles.durationBadge}>
                <Text style={styles.durationText}>{exercise.duration}</Text>
              </View>

              <View style={styles.playButton}>
                <Ionicons name="play" size={16} color={colors.textPrimary} />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.summary}>
          <Text style={styles.summaryTitle}>Today's Breakdown</Text>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>
                {exercises.filter(e => e.type === 'kegel').length}
              </Text>
              <Text style={styles.summaryLabel}>Kegel</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>
                {exercises.filter(e => e.type === 'breathing').length}
              </Text>
              <Text style={styles.summaryLabel}>Breathing</Text>
            </View>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryValue}>
                {exercises.filter(e => e.type === 'yoga').length}
              </Text>
              <Text style={styles.summaryLabel}>Yoga</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => exercises[0] && handleExercisePress(exercises[0])}
        >
          <LinearGradient
            colors={[colors.primary, colors.primaryDark]}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>START WORKOUT</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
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
    paddingTop: 60,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
    gap: spacing.md,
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
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  exerciseList: {
    gap: spacing.sm,
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.md,
    gap: spacing.md,
  },
  exerciseIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseContent: {
    flex: 1,
  },
  exerciseName: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  exerciseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  categoryText: {
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
  durationBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  durationText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summary: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    marginTop: spacing.lg,
    marginBottom: 120,
  },
  summaryTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.md,
  },
  summaryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  summaryLabel: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    paddingBottom: spacing.xl,
    backgroundColor: colors.backgroundStart,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
  startButton: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  buttonGradient: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  buttonText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});
