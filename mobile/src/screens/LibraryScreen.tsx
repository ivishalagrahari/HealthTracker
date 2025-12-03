import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp } from '../lib/app-context';

interface LibraryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  icon: string;
  isPremium: boolean;
}

const categories = [
  { id: 'all', label: 'All' },
  { id: 'techniques', label: 'Techniques' },
  { id: 'nutrition', label: 'Nutrition' },
  { id: 'lifestyle', label: 'Lifestyle' },
  { id: 'science', label: 'Science' },
];

const libraryItems: LibraryItem[] = [
  {
    id: '1',
    title: 'Understanding ED: Causes & Solutions',
    description: 'Learn about the physical and psychological factors behind erectile dysfunction.',
    category: 'science',
    duration: '8 min read',
    icon: 'school',
    isPremium: false,
  },
  {
    id: '2',
    title: 'Kegel Exercises: Complete Guide',
    description: 'Step-by-step tutorial on proper kegel technique for maximum benefit.',
    category: 'techniques',
    duration: '5 min read',
    icon: 'fitness',
    isPremium: false,
  },
  {
    id: '3',
    title: 'Stop-Start Technique Mastery',
    description: 'Learn the scientifically-proven method for improving duration control.',
    category: 'techniques',
    duration: '7 min read',
    icon: 'timer',
    isPremium: true,
  },
  {
    id: '4',
    title: 'Foods That Boost Performance',
    description: 'Discover the best foods for improving blood flow and hormonal health.',
    category: 'nutrition',
    duration: '6 min read',
    icon: 'nutrition',
    isPremium: false,
  },
  {
    id: '5',
    title: 'The Squeeze Technique',
    description: 'Master this essential PE control method with our detailed guide.',
    category: 'techniques',
    duration: '5 min read',
    icon: 'hand-left',
    isPremium: true,
  },
  {
    id: '6',
    title: 'Sleep & Sexual Health',
    description: 'How quality sleep impacts your performance and recovery.',
    category: 'lifestyle',
    duration: '4 min read',
    icon: 'moon',
    isPremium: true,
  },
  {
    id: '7',
    title: 'Stress Management for Better Performance',
    description: 'Techniques to reduce anxiety and boost confidence.',
    category: 'lifestyle',
    duration: '6 min read',
    icon: 'leaf',
    isPremium: false,
  },
  {
    id: '8',
    title: 'Supplements: What Actually Works',
    description: 'Evidence-based review of supplements for sexual health.',
    category: 'nutrition',
    duration: '8 min read',
    icon: 'flask',
    isPremium: true,
  },
  {
    id: '9',
    title: 'Yoga Poses for Performance',
    description: 'Targeted yoga sequences to improve flexibility and blood flow.',
    category: 'techniques',
    duration: '10 min read',
    icon: 'body',
    isPremium: true,
  },
  {
    id: '10',
    title: 'The Science of Erections',
    description: 'Understanding the physiology behind healthy erectile function.',
    category: 'science',
    duration: '7 min read',
    icon: 'medkit',
    isPremium: false,
  },
];

export default function LibraryScreen() {
  const { isSubscribed } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredItems = selectedCategory === 'all'
    ? libraryItems
    : libraryItems.filter(item => item.category === selectedCategory);

  const handleItemPress = (item: LibraryItem) => {
    if (item.isPremium && !isSubscribed) {
      return;
    }
  };

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Library</Text>
        <Text style={styles.subtitle}>Educational guides & tutorials</Text>
      </View>

      <View style={styles.categories}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryChip,
                selectedCategory === cat.id && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(cat.id)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === cat.id && styles.categoryTextActive,
              ]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.itemCard,
              item.isPremium && !isSubscribed && styles.itemCardLocked,
            ]}
            onPress={() => handleItemPress(item)}
          >
            <View style={[
              styles.itemIcon,
              { backgroundColor: item.isPremium ? 'rgba(242, 180, 59, 0.2)' : 'rgba(76, 175, 80, 0.2)' },
            ]}>
              <Ionicons 
                name={item.icon as any} 
                size={24} 
                color={item.isPremium ? colors.gold : colors.accent} 
              />
            </View>
            
            <View style={styles.itemContent}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemTitle} numberOfLines={1}>{item.title}</Text>
                {item.isPremium && !isSubscribed && (
                  <Ionicons name="lock-closed" size={16} color={colors.gold} />
                )}
              </View>
              <Text style={styles.itemDescription} numberOfLines={2}>
                {item.description}
              </Text>
              <View style={styles.itemMeta}>
                <Ionicons name="time-outline" size={14} color={colors.textTertiary} />
                <Text style={styles.itemDuration}>{item.duration}</Text>
                {item.isPremium && (
                  <View style={styles.premiumBadge}>
                    <Text style={styles.premiumBadgeText}>PREMIUM</Text>
                  </View>
                )}
              </View>
            </View>

            <Ionicons name="chevron-forward" size={20} color={colors.textTertiary} />
          </TouchableOpacity>
        ))}

        {!isSubscribed && (
          <View style={styles.upgradeBanner}>
            <LinearGradient
              colors={[colors.primary, colors.primaryDark]}
              style={styles.upgradeGradient}
            >
              <View style={styles.upgradeIcon}>
                <Ionicons name="library" size={32} color={colors.textPrimary} />
              </View>
              <Text style={styles.upgradeTitle}>Unlock Full Library</Text>
              <Text style={styles.upgradeText}>
                Get access to all guides, techniques, and expert content
              </Text>
              <TouchableOpacity style={styles.upgradeButton}>
                <Text style={styles.upgradeButtonText}>Upgrade Now</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        )}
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
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  categories: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  categoryChip: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
  },
  categoryChipActive: {
    backgroundColor: colors.accent,
  },
  categoryText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: colors.backgroundStart,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    gap: spacing.md,
  },
  itemCardLocked: {
    opacity: 0.7,
  },
  itemIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemContent: {
    flex: 1,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  itemTitle: {
    fontSize: fontSize.base,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  itemDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: spacing.xs,
  },
  itemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  itemDuration: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  premiumBadge: {
    backgroundColor: 'rgba(242, 180, 59, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    marginLeft: spacing.sm,
  },
  premiumBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: colors.gold,
  },
  upgradeBanner: {
    marginVertical: spacing.lg,
    borderRadius: borderRadius.xl,
    overflow: 'hidden',
    marginBottom: 100,
  },
  upgradeGradient: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  upgradeIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  upgradeTitle: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  upgradeText: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  upgradeButton: {
    backgroundColor: colors.textPrimary,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.full,
  },
  upgradeButtonText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.primary,
  },
});
