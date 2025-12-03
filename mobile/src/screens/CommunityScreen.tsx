import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp, generateAnonymousUsername } from '../lib/app-context';
import { communityApi, CommunityPost } from '../lib/api';

const categories = [
  { id: 'all', label: 'All', icon: 'grid' },
  { id: 'ED', label: 'ED', icon: 'flash' },
  { id: 'PE', label: 'PE', icon: 'timer' },
  { id: 'SUCCESS', label: 'Success', icon: 'trophy' },
  { id: 'ASK_DOCTOR', label: 'Ask Doctor', icon: 'medkit' },
];

const mockPosts: CommunityPost[] = [
  {
    id: '1',
    username: 'Strong_Phoenix_123',
    content: 'Just completed week 2 of my program. Already noticing improvements in control. The breathing exercises really help!',
    category: 'SUCCESS',
    likes: 24,
    comments: 8,
    createdAt: '2h ago',
  },
  {
    id: '2',
    username: 'Calm_Eagle_456',
    content: 'Does anyone else find the morning kegels more effective? I do mine right after waking up.',
    category: 'ED',
    likes: 15,
    comments: 12,
    createdAt: '4h ago',
  },
  {
    id: '3',
    username: 'Focused_Wolf_789',
    content: 'The stop-start technique is a game changer. Took me a few days to get it right but now seeing real results.',
    category: 'PE',
    likes: 31,
    comments: 5,
    createdAt: '6h ago',
  },
];

export default function CommunityScreen() {
  const { isSubscribed } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [posts, setPosts] = useState<CommunityPost[]>(mockPosts);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [newPost, setNewPost] = useState('');
  const [showCompose, setShowCompose] = useState(false);

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(p => p.category === selectedCategory);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(p => 
      p.id === postId ? { ...p, likes: p.likes + 1 } : p
    ));
  };

  const handlePost = () => {
    if (!newPost.trim() || !isSubscribed) return;
    
    const post: CommunityPost = {
      id: Date.now().toString(),
      username: generateAnonymousUsername(),
      content: newPost,
      category: 'ED',
      likes: 0,
      comments: 0,
      createdAt: 'Just now',
    };
    
    setPosts([post, ...posts]);
    setNewPost('');
    setShowCompose(false);
  };

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Community</Text>
        <Text style={styles.subtitle}>Anonymous support & experiences</Text>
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
              <Ionicons 
                name={cat.icon as any} 
                size={16} 
                color={selectedCategory === cat.id ? colors.backgroundStart : colors.textSecondary} 
              />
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

      <ScrollView 
        style={styles.postsContainer}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} onRefresh={handleRefresh} />
        }
      >
        {filteredPosts.map((post) => (
          <View key={post.id} style={styles.postCard}>
            <View style={styles.postHeader}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{post.username[0]}</Text>
              </View>
              <View style={styles.postMeta}>
                <Text style={styles.username}>{post.username}</Text>
                <View style={styles.postInfo}>
                  <View style={[styles.categoryBadge, { backgroundColor: colors[post.category.toLowerCase() === 'success' ? 'success' : 'primary'] + '30' }]}>
                    <Text style={[styles.categoryBadgeText, { color: colors[post.category.toLowerCase() === 'success' ? 'success' : 'primary'] }]}>
                      {post.category}
                    </Text>
                  </View>
                  <Text style={styles.timestamp}>{post.createdAt}</Text>
                </View>
              </View>
            </View>
            
            <Text style={styles.postContent}>{post.content}</Text>
            
            <View style={styles.postActions}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => handleLike(post.id)}
              >
                <Ionicons name="heart-outline" size={20} color={colors.textSecondary} />
                <Text style={styles.actionText}>{post.likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="chatbubble-outline" size={20} color={colors.textSecondary} />
                <Text style={styles.actionText}>{post.comments}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="bookmark-outline" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {!isSubscribed && (
          <View style={styles.premiumBanner}>
            <Ionicons name="lock-closed" size={24} color={colors.gold} />
            <Text style={styles.premiumTitle}>Unlock Full Community</Text>
            <Text style={styles.premiumText}>
              Upgrade to premium to post and engage with the community
            </Text>
          </View>
        )}
      </ScrollView>

      {isSubscribed && (
        <TouchableOpacity 
          style={styles.fab}
          onPress={() => setShowCompose(true)}
        >
          <Ionicons name="add" size={28} color={colors.backgroundStart} />
        </TouchableOpacity>
      )}

      {showCompose && (
        <View style={styles.composeOverlay}>
          <View style={styles.composeCard}>
            <View style={styles.composeHeader}>
              <Text style={styles.composeTitle}>New Post</Text>
              <TouchableOpacity onPress={() => setShowCompose(false)}>
                <Ionicons name="close" size={24} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <TextInput
              style={styles.composeInput}
              placeholder="Share your experience anonymously..."
              placeholderTextColor={colors.textTertiary}
              multiline
              value={newPost}
              onChangeText={setNewPost}
            />
            <TouchableOpacity 
              style={[styles.postButton, !newPost.trim() && styles.postButtonDisabled]}
              onPress={handlePost}
              disabled={!newPost.trim()}
            >
              <Text style={styles.postButtonText}>Post Anonymously</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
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
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
    gap: spacing.xs,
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
  postsContainer: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  postCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  postHeader: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  avatarText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  postMeta: {
    flex: 1,
  },
  username: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  postInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  categoryBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  categoryBadgeText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  timestamp: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
  postContent: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
    lineHeight: 22,
    marginBottom: spacing.md,
  },
  postActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    paddingTop: spacing.sm,
    gap: spacing.lg,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  actionText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  premiumBanner: {
    backgroundColor: 'rgba(242, 180, 59, 0.1)',
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    alignItems: 'center',
    marginVertical: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(242, 180, 59, 0.3)',
  },
  premiumTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.gold,
    marginTop: spacing.sm,
  },
  premiumText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  composeOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  composeCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
  },
  composeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  composeTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  composeInput: {
    backgroundColor: colors.backgroundStart,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    color: colors.textPrimary,
    fontSize: fontSize.base,
    minHeight: 120,
    textAlignVertical: 'top',
    marginBottom: spacing.md,
  },
  postButton: {
    backgroundColor: colors.accent,
    borderRadius: borderRadius.full,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  postButtonDisabled: {
    opacity: 0.5,
  },
  postButtonText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.backgroundStart,
  },
});
