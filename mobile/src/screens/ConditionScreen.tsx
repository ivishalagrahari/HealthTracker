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

  const selectCondition = (condition: 'ED' | 'PE') => {
    navigation.navigate('Questionnaire', { condition });
  };

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>What would you like to improve?</Text>
        <Text style={styles.subtitle}>
          Select your primary focus area for a personalized program
        </Text>

        <TouchableOpacity
          style={styles.card}
          onPress={() => selectCondition('ED')}
        >
          <View style={styles.cardIcon}>
            <Ionicons name="flash" size={32} color={colors.primary} />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Erectile Function</Text>
            <Text style={styles.cardDescription}>
              Improve blood flow, strength, and performance
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={colors.textTertiary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => selectCondition('PE')}
        >
          <View style={[styles.cardIcon, { backgroundColor: 'rgba(242, 180, 59, 0.2)' }]}>
            <Ionicons name="timer" size={32} color={colors.accent} />
          </View>
          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Duration Control</Text>
            <Text style={styles.cardDescription}>
              Build control, confidence, and lasting power
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={colors.textTertiary} />
        </TouchableOpacity>

        <View style={styles.confidentialBadge}>
          <Ionicons name="lock-closed" size={16} color={colors.success} />
          <Text style={styles.confidentialText}>
            Your information is private and secure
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
    marginBottom: spacing.xxl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  cardIcon: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.md,
    backgroundColor: 'rgba(41, 98, 255, 0.2)',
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
  },
  confidentialBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.xxl,
    gap: spacing.sm,
  },
  confidentialText: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
});
