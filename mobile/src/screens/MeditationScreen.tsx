import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Audio } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';

interface MeditationSession {
  id: string;
  title: string;
  duration: string;
  durationSeconds: number;
  description: string;
  category: string;
  audioUrl: string;
  gradient: [string, string];
  icon: keyof typeof Ionicons.glyphMap;
}

const meditations: MeditationSession[] = [
  {
    id: '1',
    title: 'Quick Calm',
    duration: '3 min',
    durationSeconds: 180,
    description: 'A quick breathing exercise to calm your mind',
    category: 'Breathing & Grounding',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/03/15/audio_115b9c0e04.mp3',
    gradient: ['#4facfe', '#00f2fe'],
    icon: 'water',
  },
  {
    id: '2',
    title: 'Deep Relaxation',
    duration: '10 min',
    durationSeconds: 600,
    description: 'Full body relaxation for stress relief',
    category: 'Full Body Relaxation',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/02/07/audio_89a6b3e064.mp3',
    gradient: ['#667eea', '#764ba2'],
    icon: 'moon',
  },
  {
    id: '3',
    title: 'Focus & Energy',
    duration: '8 min',
    durationSeconds: 480,
    description: 'Boost your concentration and mental clarity',
    category: 'Mental Clarity',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/03/10/audio_49fb2d59e4.mp3',
    gradient: ['#f093fb', '#f5576c'],
    icon: 'flash',
  },
  {
    id: '4',
    title: 'Sleep Preparation',
    duration: '12 min',
    durationSeconds: 720,
    description: 'Prepare your mind and body for restful sleep',
    category: 'Sleep & Rest',
    audioUrl: 'https://cdn.pixabay.com/audio/2021/08/04/audio_0625c1d6c9.mp3',
    gradient: ['#4facfe', '#00f2fe'],
    icon: 'bed',
  },
  {
    id: '5',
    title: 'Stress Relief',
    duration: '6 min',
    durationSeconds: 360,
    description: 'Release tension and restore inner peace',
    category: 'Tension Release',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/01/18/audio_aef3e86cce.mp3',
    gradient: ['#11998e', '#38ef7d'],
    icon: 'leaf',
  },
  {
    id: '6',
    title: 'Confidence Boost',
    duration: '9 min',
    durationSeconds: 540,
    description: 'Build mental strength and emotional resilience',
    category: 'Mental Strength',
    audioUrl: 'https://cdn.pixabay.com/audio/2022/03/15/audio_115b9c0e04.mp3',
    gradient: ['#fa709a', '#fee140'],
    icon: 'trophy',
  },
];

export default function MeditationScreen() {
  const [selectedSession, setSelectedSession] = useState<MeditationSession | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const soundRef = useRef<Audio.Sound | null>(null);

  const playSession = async (session: MeditationSession) => {
    if (soundRef.current) {
      await soundRef.current.unloadAsync();
    }

    setSelectedSession(session);
    setProgress(0);
    setCurrentTime(0);

    try {
      const { sound } = await Audio.Sound.createAsync(
        { uri: session.audioUrl },
        { shouldPlay: true },
        (status) => {
          if (status.isLoaded) {
            setCurrentTime(status.positionMillis / 1000);
            setProgress((status.positionMillis / status.durationMillis!) * 100);
            setIsPlaying(status.isPlaying);
          }
        }
      );
      soundRef.current = sound;
      setIsPlaying(true);
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };

  const togglePlayPause = async () => {
    if (!soundRef.current) return;

    if (isPlaying) {
      await soundRef.current.pauseAsync();
    } else {
      await soundRef.current.playAsync();
    }
    setIsPlaying(!isPlaying);
  };

  const stopSession = async () => {
    if (soundRef.current) {
      await soundRef.current.stopAsync();
      await soundRef.current.unloadAsync();
    }
    setSelectedSession(null);
    setIsPlaying(false);
    setProgress(0);
    setCurrentTime(0);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (selectedSession) {
    return (
      <LinearGradient
        colors={selectedSession.gradient}
        style={styles.playerContainer}
      >
        <TouchableOpacity style={styles.closeButton} onPress={stopSession}>
          <Ionicons name="close" size={28} color={colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.playerContent}>
          <View style={styles.iconCircle}>
            <Ionicons name={selectedSession.icon} size={48} color={colors.textPrimary} />
          </View>

          <Text style={styles.playerTitle}>{selectedSession.title}</Text>
          <Text style={styles.playerCategory}>{selectedSession.category}</Text>

          <View style={styles.progressContainer}>
            <View style={styles.progressBarPlayer}>
              <View style={[styles.progressFillPlayer, { width: `${progress}%` }]} />
            </View>
            <View style={styles.timeRow}>
              <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
              <Text style={styles.timeText}>{selectedSession.duration}</Text>
            </View>
          </View>

          <View style={styles.controls}>
            <TouchableOpacity onPress={() => {}} style={styles.controlButton}>
              <Ionicons name="play-back" size={32} color={colors.textPrimary} />
            </TouchableOpacity>
            
            <TouchableOpacity onPress={togglePlayPause} style={styles.playPauseButton}>
              <Ionicons 
                name={isPlaying ? 'pause' : 'play'} 
                size={40} 
                color={selectedSession.gradient[0]} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity onPress={() => {}} style={styles.controlButton}>
              <Ionicons name="play-forward" size={32} color={colors.textPrimary} />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Meditation</Text>
        <Text style={styles.subtitle}>Find your calm</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {meditations.map((session) => (
            <TouchableOpacity
              key={session.id}
              style={styles.card}
              onPress={() => playSession(session)}
            >
              <LinearGradient
                colors={session.gradient}
                style={styles.cardGradient}
              >
                <View style={styles.cardIcon}>
                  <Ionicons name={session.icon} size={28} color={colors.textPrimary} />
                </View>
                <Text style={styles.cardTitle}>{session.title}</Text>
                <Text style={styles.cardDuration}>{session.duration}</Text>
              </LinearGradient>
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
    paddingTop: 70,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    paddingBottom: 100,
  },
  card: {
    width: '47%',
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  cardGradient: {
    padding: spacing.lg,
    aspectRatio: 1,
    justifyContent: 'space-between',
  },
  cardIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  cardDuration: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  playerContainer: {
    flex: 1,
    paddingTop: 60,
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: spacing.lg,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  playerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  playerTitle: {
    fontSize: fontSize['3xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  playerCategory: {
    fontSize: fontSize.base,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: spacing.xxl,
  },
  progressContainer: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  progressBarPlayer: {
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFillPlayer: {
    height: '100%',
    backgroundColor: colors.textPrimary,
    borderRadius: 3,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  timeText: {
    fontSize: fontSize.sm,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
  },
  controlButton: {
    opacity: 0.8,
  },
  playPauseButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.textPrimary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
