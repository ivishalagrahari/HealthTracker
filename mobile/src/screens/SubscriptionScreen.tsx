import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp } from '../lib/app-context';
import { paymentApi, SUBSCRIPTION_PLANS } from '../lib/api';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const features = [
  { icon: 'calendar', text: 'Full personalized 30-day plan' },
  { icon: 'fitness', text: 'All exercise videos & tutorials' },
  { icon: 'library', text: 'Complete educational library' },
  { icon: 'chatbubbles', text: 'Unlimited AI doctor chat' },
  { icon: 'people', text: 'Full community access' },
  { icon: 'stats-chart', text: 'Weekly progress insights' },
  { icon: 'nutrition', text: 'Nutrition & supplement guides' },
  { icon: 'notifications', text: 'Daily reminders & tips' },
];

export default function SubscriptionScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { refreshUser, completeOnboarding, condition } = useApp();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'quarterly'>('quarterly');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubscribe = async () => {
    setIsProcessing(true);
    
    try {
      const orderResult = await paymentApi.createOrder(selectedPlan);
      
      if (orderResult.error) {
        Alert.alert('Error', orderResult.error);
        return;
      }

      Alert.alert(
        'Payment',
        `Subscribe for ₹${SUBSCRIPTION_PLANS[selectedPlan].price}/${SUBSCRIPTION_PLANS[selectedPlan].duration}?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Subscribe',
            onPress: async () => {
              if (condition) {
                await completeOnboarding(condition);
              } else {
                await refreshUser();
              }
            }
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to process payment. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStartFreeTrial = async () => {
    if (condition) {
      await completeOnboarding(condition);
    } else {
      await refreshUser();
    }
  };

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="close" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <View style={styles.crownIcon}>
            <Ionicons name="diamond" size={48} color={colors.gold} />
          </View>
          <Text style={styles.title}>Unlock Your Prime Performance</Text>
          <Text style={styles.subtitle}>
            Access your personalized 30-day plan & full support
          </Text>
        </View>

        <View style={styles.plansContainer}>
          <TouchableOpacity
            style={[
              styles.planCard,
              selectedPlan === 'quarterly' && styles.planCardSelected,
            ]}
            onPress={() => setSelectedPlan('quarterly')}
          >
            {SUBSCRIPTION_PLANS.quarterly.popular && (
              <View style={styles.popularBadge}>
                <Text style={styles.popularText}>MOST POPULAR</Text>
              </View>
            )}
            <View style={styles.planHeader}>
              <View style={styles.planRadio}>
                {selectedPlan === 'quarterly' && (
                  <View style={styles.planRadioInner} />
                )}
              </View>
              <View style={styles.planInfo}>
                <Text style={styles.planDuration}>{SUBSCRIPTION_PLANS.quarterly.duration}</Text>
                <Text style={styles.planPrice}>₹{SUBSCRIPTION_PLANS.quarterly.price}</Text>
              </View>
              {SUBSCRIPTION_PLANS.quarterly.savings && (
                <View style={styles.savingsBadge}>
                  <Text style={styles.savingsText}>Save {SUBSCRIPTION_PLANS.quarterly.savings}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.planCard,
              selectedPlan === 'monthly' && styles.planCardSelected,
            ]}
            onPress={() => setSelectedPlan('monthly')}
          >
            <View style={styles.planHeader}>
              <View style={styles.planRadio}>
                {selectedPlan === 'monthly' && (
                  <View style={styles.planRadioInner} />
                )}
              </View>
              <View style={styles.planInfo}>
                <Text style={styles.planDuration}>{SUBSCRIPTION_PLANS.monthly.duration}</Text>
                <Text style={styles.planPrice}>₹{SUBSCRIPTION_PLANS.monthly.price}</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.featuresSection}>
          <Text style={styles.featuresTitle}>What's Included</Text>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <View style={styles.featureIcon}>
                <Ionicons name={feature.icon as any} size={18} color={colors.accent} />
              </View>
              <Text style={styles.featureText}>{feature.text}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.subscribeButton}
          onPress={handleSubscribe}
          disabled={isProcessing}
        >
          <LinearGradient
            colors={[colors.accent, '#3d9140']}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>
              {isProcessing ? 'Processing...' : `Subscribe for ₹${SUBSCRIPTION_PLANS[selectedPlan].price}`}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.freeTrialButton}
          onPress={handleStartFreeTrial}
        >
          <Text style={styles.freeTrialText}>Start 3-Day Free Trial</Text>
          <Ionicons name="arrow-forward" size={18} color={colors.textSecondary} />
        </TouchableOpacity>

        <View style={styles.paymentInfo}>
          <Ionicons name="logo-google-playstore" size={16} color={colors.textTertiary} />
          <Text style={styles.paymentText}>Payment via Google Play Billing</Text>
        </View>

        <Text style={styles.disclaimer}>
          Subscription automatically renews. Cancel anytime from your Google Play settings. 
          By subscribing, you agree to our Terms of Service and Privacy Policy.
        </Text>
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
    alignItems: 'flex-end',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  heroSection: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  crownIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(242, 180, 59, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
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
  plansContainer: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  planCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    padding: spacing.lg,
    position: 'relative',
  },
  planCardSelected: {
    borderColor: colors.accent,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  popularBadge: {
    position: 'absolute',
    top: -12,
    right: spacing.md,
    backgroundColor: colors.gold,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  popularText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.backgroundStart,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  planRadioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
  planInfo: {
    flex: 1,
  },
  planDuration: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  planPrice: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.accent,
  },
  savingsBadge: {
    backgroundColor: 'rgba(242, 180, 59, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  savingsText: {
    fontSize: fontSize.xs,
    fontWeight: 'bold',
    color: colors.gold,
  },
  featuresSection: {
    marginBottom: spacing.xl,
  },
  featuresTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureText: {
    flex: 1,
    fontSize: fontSize.base,
    color: colors.textPrimary,
  },
  subscribeButton: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    marginBottom: spacing.md,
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
  freeTrialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  freeTrialText: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  paymentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  paymentText: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
  },
  disclaimer: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 100,
  },
});
