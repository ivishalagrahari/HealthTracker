import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Condition'>;

export default function ConditionScreen() {
  const navigation = useNavigation<NavigationProp>();

  const selectCondition = (condition: 'ED' | 'PE' | 'BOTH') => {
    navigation.navigate('Questionnaire', { condition });
  };

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>What would you like to improve?</Text>
          <Text style={styles.subtitle}>
            Select your primary concern for a personalized program
          </Text>
        </View>

        <View style={styles.cards}>
          <TouchableOpacity
            style={styles.card}
            onPress={() => selectCondition('ED')}
          >
            <View style={[styles.cardIcon, { backgroundColor: 'rgba(30, 58, 95, 0.5)' }]}>
              <Ionicons name="flash" size={36} color={colors.primaryLight} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Erectile Function</Text>
              <Text style={styles.cardDescription}>
                Improve blood flow, erection strength, and confidence
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => selectCondition('PE')}
          >
            <View style={[styles.cardIcon, { backgroundColor: 'rgba(76, 175, 80, 0.2)' }]}>
              <Ionicons name="timer" size={36} color={colors.accent} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Duration Control</Text>
              <Text style={styles.cardDescription}>
                Build control, last longer, and increase confidence
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.card}
            onPress={() => selectCondition('BOTH')}
          >
            <View style={[styles.cardIcon, { backgroundColor: 'rgba(242, 180, 59, 0.2)' }]}>
              <Ionicons name="fitness" size={36} color={colors.gold} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Both Issues</Text>
              <Text style={styles.cardDescription}>
                Comprehensive program addressing ED and PE together
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>

        <View style={styles.confidentialBadge}>
          <Ionicons name="lock-closed" size={16} color={colors.accent} />
          <Text style={styles.confidentialText}>
            Your information is private, encrypted, and secure
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  header: {
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  cards: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
  },
  cardIcon: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  cardTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  cardDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  confidentialBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  confidentialText: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
});
