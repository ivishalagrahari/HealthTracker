import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { assessmentApi } from '../lib/api';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'Questionnaire'>;

interface Question {
  id: string;
  question: string;
  type: 'choice' | 'slider' | 'multi';
  options?: string[];
  min?: number;
  max?: number;
  labels?: { min: string; max: string };
}

const questions: Question[] = [
  {
    id: 'ageGroup',
    question: 'What is your age group?',
    type: 'choice',
    options: ['18-25', '26-35', '36-45', '46-55', '55+'],
  },
  {
    id: 'severity',
    question: 'How severe are your symptoms?',
    type: 'slider',
    min: 1,
    max: 10,
    labels: { min: 'Mild', max: 'Severe' },
  },
  {
    id: 'duration',
    question: 'How long have you experienced this?',
    type: 'choice',
    options: ['Less than 6 months', '6-12 months', '1-2 years', 'More than 2 years'],
  },
  {
    id: 'lifestyle',
    question: 'Select all that apply to you:',
    type: 'multi',
    options: ['Smoking', 'Regular alcohol', 'High stress job', 'Sedentary lifestyle', 'Poor sleep', 'None of these'],
  },
  {
    id: 'exercise',
    question: 'How often do you exercise?',
    type: 'choice',
    options: ['Never', '1-2 times/week', '3-4 times/week', '5+ times/week'],
  },
  {
    id: 'goals',
    question: 'What are your main goals?',
    type: 'multi',
    options: ['Better control', 'Longer duration', 'Stronger erections', 'More confidence', 'Reduce anxiety'],
  },
  {
    id: 'stressLevel',
    question: 'Rate your daily stress level:',
    type: 'slider',
    min: 1,
    max: 10,
    labels: { min: 'Low stress', max: 'High stress' },
  },
  {
    id: 'sleepQuality',
    question: 'How would you rate your sleep quality?',
    type: 'choice',
    options: ['Poor', 'Fair', 'Good', 'Excellent'],
  },
];

export default function QuestionnaireScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { condition } = route.params;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [sliderValue, setSliderValue] = useState(5);
  const [multiSelect, setMultiSelect] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = async (answer: any) => {
    const newAnswers = { ...answers, [currentQuestion.id]: answer };
    setAnswers(newAnswers);
    setSliderValue(5);
    setMultiSelect([]);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsSubmitting(true);
      try {
        await assessmentApi.submit({ condition, answers: newAnswers });
        navigation.navigate('Analysis', { condition });
      } catch (error) {
        console.error('Failed to submit assessment:', error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleMultiToggle = (option: string) => {
    if (option === 'None of these') {
      setMultiSelect(['None of these']);
    } else {
      const filtered = multiSelect.filter(o => o !== 'None of these');
      if (filtered.includes(option)) {
        setMultiSelect(filtered.filter(o => o !== option));
      } else {
        setMultiSelect([...filtered, option]);
      }
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      navigation.goBack();
    }
  };

  const renderSlider = () => (
    <View style={styles.sliderContainer}>
      <View style={styles.sliderTrack}>
        {[...Array(10)].map((_, i) => (
          <TouchableOpacity
            key={i}
            style={[
              styles.sliderDot,
              sliderValue >= i + 1 && styles.sliderDotActive,
            ]}
            onPress={() => setSliderValue(i + 1)}
          />
        ))}
      </View>
      <View style={styles.sliderLabels}>
        <Text style={styles.sliderLabel}>{currentQuestion.labels?.min}</Text>
        <Text style={styles.sliderValue}>{sliderValue}</Text>
        <Text style={styles.sliderLabel}>{currentQuestion.labels?.max}</Text>
      </View>
      <TouchableOpacity
        style={styles.confirmButton}
        onPress={() => handleAnswer(sliderValue)}
      >
        <Text style={styles.confirmButtonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );

  const renderMultiSelect = () => (
    <View style={styles.options}>
      {currentQuestion.options?.map((option, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.multiOption,
            multiSelect.includes(option) && styles.multiOptionSelected,
          ]}
          onPress={() => handleMultiToggle(option)}
        >
          <Ionicons
            name={multiSelect.includes(option) ? 'checkbox' : 'square-outline'}
            size={24}
            color={multiSelect.includes(option) ? colors.accent : colors.textSecondary}
          />
          <Text style={[
            styles.optionText,
            multiSelect.includes(option) && styles.optionTextSelected,
          ]}>
            {option}
          </Text>
        </TouchableOpacity>
      ))}
      <TouchableOpacity
        style={[styles.confirmButton, multiSelect.length === 0 && styles.confirmButtonDisabled]}
        onPress={() => handleAnswer(multiSelect)}
        disabled={multiSelect.length === 0}
      >
        <Text style={styles.confirmButtonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );

  const renderChoices = () => (
    <View style={styles.options}>
      {currentQuestion.options?.map((option, index) => (
        <TouchableOpacity
          key={index}
          style={[
            styles.optionCard,
            answers[currentQuestion.id] === option && styles.optionSelected,
          ]}
          onPress={() => handleAnswer(option)}
          disabled={isSubmitting}
        >
          <Text style={[
            styles.optionText,
            answers[currentQuestion.id] === option && styles.optionTextSelected,
          ]}>
            {option}
          </Text>
          {answers[currentQuestion.id] === option && (
            <Ionicons name="checkmark-circle" size={24} color={colors.accent} />
          )}
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {currentIndex + 1} of {questions.length}
          </Text>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.conditionBadge}>
          <Text style={styles.conditionText}>
            {condition === 'ED' ? 'Erectile Dysfunction' : condition === 'PE' ? 'Premature Ejaculation' : 'ED & PE'}
          </Text>
        </View>

        <Text style={styles.question}>{currentQuestion.question}</Text>

        {currentQuestion.type === 'choice' && renderChoices()}
        {currentQuestion.type === 'slider' && renderSlider()}
        {currentQuestion.type === 'multi' && renderMultiSelect()}
      </ScrollView>

      <View style={styles.disclaimer}>
        <Ionicons name="shield-checkmark" size={16} color={colors.accent} />
        <Text style={styles.disclaimerText}>Your answers are private and encrypted</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressContainer: {
    gap: spacing.xs,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 3,
  },
  progressText: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  conditionBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
    marginBottom: spacing.lg,
  },
  conditionText: {
    fontSize: fontSize.xs,
    color: colors.accent,
    fontWeight: '600',
  },
  question: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xl,
    lineHeight: 34,
  },
  options: {
    gap: spacing.sm,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
  },
  optionSelected: {
    borderColor: colors.accent,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  optionText: {
    fontSize: fontSize.lg,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  optionTextSelected: {
    color: colors.accent,
  },
  multiOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    padding: spacing.md,
    gap: spacing.md,
  },
  multiOptionSelected: {
    borderColor: colors.accent,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  sliderContainer: {
    gap: spacing.lg,
  },
  sliderTrack: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
  },
  sliderDot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderColor: colors.cardBorder,
  },
  sliderDotActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sliderLabel: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  sliderValue: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.accent,
  },
  confirmButton: {
    backgroundColor: colors.accent,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  confirmButtonDisabled: {
    opacity: 0.5,
  },
  confirmButtonText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.backgroundStart,
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
  disclaimerText: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
});
