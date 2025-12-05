import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp } from '../lib/app-context';
import { RootStackParamList } from '../navigation/AppNavigator';
import DisclaimerScreen from './DisclaimerScreen';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Condition'>;

export default function ConditionScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { setCondition } = useApp();
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(30))[0];

  useEffect(() => {
    if (!showDisclaimer) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [showDisclaimer]);

  const selectCondition = (condition: 'ED' | 'PE' | 'BOTH') => {
    setCondition(condition);
    navigation.navigate('Questionnaire', { condition });
  };

  if (showDisclaimer) {
    return (
      <DisclaimerScreen
        onAccept={() => setShowDisclaimer(false)}
      />
    );
  }

  return (
    <LinearGradient
      colors={['#0f172a', '#1e293b', '#0f172a']}
      style={styles.container}
    >
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View 
          style={[
            styles.content,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]}
        >
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <LinearGradient
                colors={[colors.accent, '#059669']}
                style={styles.logoGradient}
              >
                <Ionicons name="shield-checkmark" size={32} color="#fff" />
              </LinearGradient>
            </View>
            <Text style={styles.appName}>PrimeMen</Text>
            <Text style={styles.title}>What would you like to improve?</Text>
            <Text style={styles.subtitle}>
              Select your primary concern for a personalized 30-day program
            </Text>
          </View>

          <View style={styles.cards}>
            <TouchableOpacity
              style={styles.card}
              onPress={() => selectCondition('ED')}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['rgba(59, 130, 246, 0.15)', 'rgba(59, 130, 246, 0.05)']}
                style={styles.cardGradient}
              >
                <View style={[styles.cardIcon, { backgroundColor: 'rgba(59, 130, 246, 0.2)' }]}>
                  <Ionicons name="flash" size={28} color="#3b82f6" />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>Erectile Function</Text>
                  <Text style={styles.cardDescription}>
                    Improve blood flow, strength & confidence
                  </Text>
                </View>
                <View style={styles.cardArrow}>
                  <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
                </View>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              onPress={() => selectCondition('PE')}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['rgba(16, 185, 129, 0.15)', 'rgba(16, 185, 129, 0.05)']}
                style={styles.cardGradient}
              >
                <View style={[styles.cardIcon, { backgroundColor: 'rgba(16, 185, 129, 0.2)' }]}>
                  <Ionicons name="timer" size={28} color={colors.accent} />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>Duration Control</Text>
                  <Text style={styles.cardDescription}>
                    Build control & last longer naturally
                  </Text>
                </View>
                <View style={styles.cardArrow}>
                  <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
                </View>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.card}
              onPress={() => selectCondition('BOTH')}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={['rgba(251, 191, 36, 0.15)', 'rgba(251, 191, 36, 0.05)']}
                style={styles.cardGradient}
              >
                <View style={[styles.cardIcon, { backgroundColor: 'rgba(251, 191, 36, 0.2)' }]}>
                  <Ionicons name="fitness" size={28} color="#fbbf24" />
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>Complete Program</Text>
                  <Text style={styles.cardDescription}>
                    Address both ED & PE comprehensively
                  </Text>
                </View>
                <View style={styles.cardArrow}>
                  <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.features}>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.accent} />
              <Text style={styles.featureText}>Personalized to your answers</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.accent} />
              <Text style={styles.featureText}>Science-backed exercises</Text>
            </View>
            <View style={styles.featureItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.accent} />
              <Text style={styles.featureText}>Results in 30 days</Text>
            </View>
          </View>

          <View style={styles.confidentialBadge}>
            <View style={styles.confidentialIcon}>
              <Ionicons name="lock-closed" size={14} color={colors.accent} />
            </View>
            <Text style={styles.confidentialText}>
              100% private • Encrypted • HIPAA compliant
            </Text>
          </View>
        </Animated.View>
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
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 60,
  },
  content: {
    paddingHorizontal: spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoContainer: {
    marginBottom: spacing.md,
  },
  logoGradient: {
    width: 64,
    height: 64,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  appName: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  cards: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  card: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  cardGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: borderRadius.lg,
  },
  cardIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  cardTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  cardArrow: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  features: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  featureText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  confidentialBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.15)',
  },
  confidentialIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confidentialText: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
});
