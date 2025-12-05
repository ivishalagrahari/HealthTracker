import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { RootStackParamList } from '../navigation/AppNavigator';
import DisclaimerScreen from './DisclaimerScreen';

const { width, height } = Dimensions.get('window');

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Landing'>;

const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '92%', label: 'Success Rate' },
  { value: '4.8', label: 'App Rating' },
];

const testimonials = [
  { text: '"Life-changing results in just 30 days"', author: 'Verified User' },
  { text: '"Finally found something that actually works"', author: 'Verified User' },
  { text: '"Discreet and professional approach"', author: 'Verified User' },
];

export default function LandingScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(30))[0];
  const pulseAnim = useState(new Animated.Value(1))[0];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();

    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();

    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 4000);

    return () => {
      pulse.stop();
      clearInterval(testimonialInterval);
    };
  }, []);

  if (showDisclaimer) {
    return (
      <DisclaimerScreen
        onAccept={() => {
          setShowDisclaimer(false);
          navigation.navigate('Condition');
        }}
      />
    );
  }

  return (
    <LinearGradient
      colors={['#0f172a', '#1e293b', '#0f172a']}
      style={styles.container}
    >
      <View style={styles.backgroundDecor}>
        <View style={styles.circle1} />
        <View style={styles.circle2} />
        <View style={styles.circle3} />
      </View>

      <Animated.View 
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}
      >
        <View style={styles.heroSection}>
          <Animated.View style={[styles.logoContainer, { transform: [{ scale: pulseAnim }] }]}>
            <LinearGradient
              colors={[colors.accent, '#2dd4bf']}
              style={styles.logoGradient}
            >
              <Ionicons name="shield-checkmark" size={44} color="#fff" />
            </LinearGradient>
          </Animated.View>
          
          <Text style={styles.appName}>PrimeMen</Text>
          <Text style={styles.tagline}>Science-Backed Recovery Program</Text>
          
          <View style={styles.ratingBadge}>
            <Ionicons name="star" size={14} color="#fbbf24" />
            <Text style={styles.ratingText}>4.8 Rating • 50,000+ Users</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statItem}>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.featuresSection}>
          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <Ionicons name="fitness" size={22} color={colors.accent} />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>Personalized 30-Day Plan</Text>
              <Text style={styles.featureDesc}>AI-powered program tailored to you</Text>
            </View>
          </View>
          
          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="play-circle" size={22} color="#3b82f6" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>HD Video Exercises</Text>
              <Text style={styles.featureDesc}>Step-by-step guided workouts</Text>
            </View>
          </View>
          
          <View style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: 'rgba(168, 85, 247, 0.15)' }]}>
              <Ionicons name="lock-closed" size={22} color="#a855f7" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>100% Private & Secure</Text>
              <Text style={styles.featureDesc}>Encrypted data, discreet app icon</Text>
            </View>
          </View>
        </View>

        <View style={styles.testimonialCard}>
          <Ionicons name="chatbubble-ellipses" size={20} color={colors.gold} />
          <Text style={styles.testimonialText}>{testimonials[currentTestimonial].text}</Text>
          <Text style={styles.testimonialAuthor}>— {testimonials[currentTestimonial].author}</Text>
        </View>
      </Animated.View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => setShowDisclaimer(true)}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={[colors.accent, '#059669']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Start Your Transformation</Text>
            <View style={styles.buttonArrow}>
              <Ionicons name="arrow-forward" size={18} color={colors.accent} />
            </View>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.ageVerification}>
          <Ionicons name="shield-checkmark" size={14} color={colors.textTertiary} />
          <Text style={styles.ageText}>Adults 18+ Only • Medical Disclaimer Required</Text>
        </View>

        <Text style={styles.terms}>
          By continuing, you agree to our{' '}
          <Text style={styles.link}>Terms</Text> and{' '}
          <Text style={styles.link}>Privacy Policy</Text>
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundDecor: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  circle1: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    top: -100,
    right: -100,
  },
  circle2: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(59, 130, 246, 0.06)',
    bottom: 200,
    left: -80,
  },
  circle3: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(168, 85, 247, 0.05)',
    bottom: 100,
    right: -50,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: 70,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  logoContainer: {
    marginBottom: spacing.md,
  },
  logoGradient: {
    width: 88,
    height: 88,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  appName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(251, 191, 36, 0.1)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  ratingText: {
    fontSize: fontSize.xs,
    color: '#fbbf24',
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.md,
    marginBottom: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
  },
  statItem: {
    alignItems: 'center',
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
  featuresSection: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    gap: spacing.md,
  },
  featureIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  featureDesc: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
    marginTop: 2,
  },
  testimonialCard: {
    backgroundColor: 'rgba(251, 191, 36, 0.08)',
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(251, 191, 36, 0.15)',
  },
  testimonialText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  testimonialAuthor: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
    marginTop: spacing.xs,
  },
  footer: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  startButton: {
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonGradient: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    gap: spacing.sm,
  },
  buttonText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  buttonArrow: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ageVerification: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.md,
  },
  ageText: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  terms: {
    fontSize: 11,
    color: colors.textTertiary,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  link: {
    color: colors.accent,
  },
});
