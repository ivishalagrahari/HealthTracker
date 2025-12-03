import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { assessmentApi } from '../lib/api';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'Questionnaire'>;

const edQuestions = [
  { id: 'severity', question: 'How would you describe your symptoms?', options: ['Mild', 'Moderate', 'Severe'] },
  { id: 'pelvicFloor', question: 'Rate your pelvic floor strength', options: ['Weak', 'Moderate', 'Strong'] },
  { id: 'stressLevel', question: 'What is your stress level?', options: ['Low', 'Medium', 'High'] },
  { id: 'sleepQuality', question: 'How is your sleep quality?', options: ['Poor', 'Okay', 'Great'] },
  { id: 'exerciseHistory', question: 'Do you exercise regularly?', options: ['None', 'Some', 'Regular'] },
  { id: 'morningErections', question: 'Do you have morning erections?', options: ['Rarely', 'Sometimes', 'Often'] },
];

const peQuestions = [
  { id: 'severity', question: 'How would you describe your symptoms?', options: ['Mild', 'Moderate', 'Severe'] },
  { id: 'pelvicFloor', question: 'Rate your pelvic floor strength', options: ['Weak', 'Moderate', 'Strong'] },
  { id: 'stressLevel', question: 'What is your stress level?', options: ['Low', 'Medium', 'High'] },
  { id: 'sleepQuality', question: 'How is your sleep quality?', options: ['Poor', 'Okay', 'Great'] },
  { id: 'exerciseHistory', question: 'Do you exercise regularly?', options: ['None', 'Some', 'Regular'] },
  { id: 'duration', question: 'Average duration concern?', options: ['Very Short', 'Short', 'Moderate'] },
];

export default function QuestionnaireScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { condition } = route.params;
  
  const questions = condition === 'ED' ? edQuestions : peQuestions;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = async (answer: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: answer };
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setIsSubmitting(true);
      try {
        await assessmentApi.submit({ condition, answers: newAnswers });
        navigation.navigate('Analysis');
      } catch (error) {
        console.error('Failed to submit assessment:', error);
      } finally {
        setIsSubmitting(false);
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
        <Text style={styles.question}>{currentQuestion.question}</Text>

        <View style={styles.options}>
          {currentQuestion.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionCard,
                answers[currentQuestion.id] === option && styles.optionSelected
              ]}
              onPress={() => handleAnswer(option)}
              disabled={isSubmitting}
            >
              <Text style={[
                styles.optionText,
                answers[currentQuestion.id] === option && styles.optionTextSelected
              ]}>
                {option}
              </Text>
              {answers[currentQuestion.id] === option && (
                <Ionicons name="checkmark-circle" size={24} color={colors.primary} />
              )}
            </TouchableOpacity>
          ))}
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
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  progressText: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  question: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xl,
  },
  options: {
    gap: spacing.md,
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
    borderColor: colors.primary,
    backgroundColor: 'rgba(41, 98, 255, 0.1)',
  },
  optionText: {
    fontSize: fontSize.lg,
    fontWeight: '500',
    color: colors.textPrimary,
  },
  optionTextSelected: {
    color: colors.primary,
  },
});
