import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';

interface DisclaimerScreenProps {
  onAccept: () => void;
}

export default function DisclaimerScreen({ onAccept }: DisclaimerScreenProps) {
  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="medical" size={40} color={colors.accent} />
        </View>
        <Text style={styles.title}>Medical Disclaimer</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <Text style={styles.heading}>Important Health Information</Text>
          <Text style={styles.paragraph}>
            PrimeMen is a wellness and fitness application designed to provide general health 
            information and exercise guidance. The content provided is for educational and 
            informational purposes only.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Not Medical Advice</Text>
          <Text style={styles.paragraph}>
            The exercises, tips, and recommendations in this app are NOT a substitute for 
            professional medical advice, diagnosis, or treatment. Always seek the advice of 
            your physician or qualified healthcare provider with any questions you may have 
            regarding a medical condition.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Consult Your Doctor If:</Text>
          <View style={styles.bulletList}>
            <View style={styles.bulletItem}>
              <Ionicons name="alert-circle" size={18} color={colors.warning} />
              <Text style={styles.bulletText}>You have high blood pressure</Text>
            </View>
            <View style={styles.bulletItem}>
              <Ionicons name="alert-circle" size={18} color={colors.warning} />
              <Text style={styles.bulletText}>You have diabetes or heart conditions</Text>
            </View>
            <View style={styles.bulletItem}>
              <Ionicons name="alert-circle" size={18} color={colors.warning} />
              <Text style={styles.bulletText}>You are taking any medications</Text>
            </View>
            <View style={styles.bulletItem}>
              <Ionicons name="alert-circle" size={18} color={colors.warning} />
              <Text style={styles.bulletText}>You experience pain during exercises</Text>
            </View>
            <View style={styles.bulletItem}>
              <Ionicons name="alert-circle" size={18} color={colors.warning} />
              <Text style={styles.bulletText}>Your symptoms persist or worsen</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Your Responsibility</Text>
          <Text style={styles.paragraph}>
            By using this app, you acknowledge that you understand and accept these terms. 
            You agree to use the app responsibly and consult a healthcare professional 
            before starting any new exercise program.
          </Text>
        </View>

        <View style={styles.safetyCard}>
          <Ionicons name="shield-checkmark" size={24} color={colors.accent} />
          <View style={styles.safetyContent}>
            <Text style={styles.safetyTitle}>Your Privacy is Protected</Text>
            <Text style={styles.safetyText}>
              All your data is encrypted and kept strictly confidential. We comply with 
              GDPR and Google Play policies.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.acceptButton} onPress={onAccept}>
          <LinearGradient
            colors={[colors.accent, '#3d9140']}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>I Understand & Accept</Text>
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
    alignItems: 'center',
    paddingTop: 80,
    paddingBottom: spacing.lg,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  heading: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  paragraph: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  bulletList: {
    gap: spacing.sm,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  bulletText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    flex: 1,
  },
  safetyCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.3)',
    padding: spacing.lg,
    marginBottom: spacing.xl,
    gap: spacing.md,
  },
  safetyContent: {
    flex: 1,
  },
  safetyTitle: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.accent,
    marginBottom: spacing.xs,
  },
  safetyText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  footer: {
    padding: spacing.lg,
    paddingBottom: spacing.xl,
  },
  acceptButton: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});
