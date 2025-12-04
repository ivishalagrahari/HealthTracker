import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Video, ResizeMode } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp } from '../lib/app-context';
import { userApi } from '../lib/api';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type RouteProps = RouteProp<RootStackParamList, 'ExercisePlayer'>;

const { width } = Dimensions.get('window');

const exerciseVideos: Record<string, Record<string, string>> = {
  kegel: {
    'Pelvic Floor Awareness': 'https://videos.pexels.com/video-files/4325389/4325389-hd_1920_1080_25fps.mp4',
    'Pelvic Floor Clench': 'https://videos.pexels.com/video-files/4536388/4536388-hd_1920_1080_25fps.mp4',
    'Quick Pulses': 'https://videos.pexels.com/video-files/4536391/4536391-hd_1920_1080_25fps.mp4',
    'Hold & Release': 'https://videos.pexels.com/video-files/4536385/4536385-hd_1920_1080_25fps.mp4',
    'Elevator Kegels': 'https://videos.pexels.com/video-files/4536388/4536388-hd_1920_1080_25fps.mp4',
    'Power Kegels': 'https://videos.pexels.com/video-files/4325389/4325389-hd_1920_1080_25fps.mp4',
    default: 'https://videos.pexels.com/video-files/4536388/4536388-hd_1920_1080_25fps.mp4',
  },
  breathing: {
    'Box Breathing': 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
    '4-7-8 Breathing': 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
    'Diaphragm Breathing': 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
    'Deep Ocean Breath': 'https://videos.pexels.com/video-files/1409899/1409899-hd_1920_1080_25fps.mp4',
    default: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
  },
  yoga: {
    "Child's Pose": 'https://videos.pexels.com/video-files/3209211/3209211-uhd_2560_1440_25fps.mp4',
    'Bridge Pose': 'https://videos.pexels.com/video-files/4536391/4536391-hd_1920_1080_25fps.mp4',
    'Cat-Cow Pose': 'https://videos.pexels.com/video-files/4536385/4536385-hd_1920_1080_25fps.mp4',
    'Warrior Pose I': 'https://videos.pexels.com/video-files/4536388/4536388-hd_1920_1080_25fps.mp4',
    'Downward Dog': 'https://videos.pexels.com/video-files/4325389/4325389-hd_1920_1080_25fps.mp4',
    default: 'https://videos.pexels.com/video-files/3209211/3209211-uhd_2560_1440_25fps.mp4',
  },
};

const exerciseBenefits: Record<string, string[]> = {
  kegel: ['Strengthens pelvic floor', 'Improves control', 'Increases endurance'],
  breathing: ['Reduces anxiety', 'Improves focus', 'Calms nervous system'],
  yoga: ['Increases flexibility', 'Improves blood flow', 'Reduces stress'],
};

const exerciseInstructions: Record<string, Record<string, string[]>> = {
  kegel: {
    'Pelvic Floor Awareness': [
      'Lie on your back with knees bent',
      'Breathe deeply and relax your body',
      'Focus on identifying your pelvic floor muscles',
      'Gently squeeze as if stopping urine flow',
    ],
    'Pelvic Floor Clench': [
      'Squeeze your pelvic floor muscles',
      'Hold for 3-5 seconds',
      'Release slowly and rest',
      'Repeat 10 times',
    ],
    'Quick Pulses': [
      'Quickly contract pelvic floor muscles',
      'Release immediately',
      'Repeat rapidly 10 times',
      'Rest for 5 seconds, then repeat',
    ],
    'Hold & Release': [
      'Contract pelvic muscles firmly',
      'Hold for 5-10 seconds',
      'Release slowly over 5 seconds',
      'Rest and repeat 8 times',
    ],
    'Elevator Kegels': [
      'Imagine your pelvic floor as an elevator',
      'Contract upward in 3 stages',
      'Hold at top for 3 seconds',
      'Release down in 3 stages',
    ],
    'Power Kegels': [
      'Contract muscles as hard as possible',
      'Hold for 10 seconds',
      'Release completely',
      'Rest 10 seconds, repeat 5 times',
    ],
  },
  breathing: {
    default: [
      'Find a comfortable position',
      'Breathe in slowly through your nose',
      'Hold briefly at the top',
      'Exhale slowly through your mouth',
    ],
  },
  yoga: {
    "Child's Pose": [
      'Kneel on the floor with toes together',
      'Sit back on your heels',
      'Extend arms forward and lower chest to thighs',
      'Rest forehead on the floor and breathe deeply',
    ],
    'Bridge Pose': [
      'Lie on your back with knees bent',
      'Place feet hip-width apart, flat on floor',
      'Press feet down and lift hips toward ceiling',
      'Hold and squeeze glutes, then lower slowly',
    ],
    'Cat-Cow Pose': [
      'Start on hands and knees (tabletop position)',
      'Inhale: drop belly, lift chest and tailbone (Cow)',
      'Exhale: round spine, tuck chin to chest (Cat)',
      'Flow between poses with each breath',
    ],
    'Warrior Pose I': [
      'Stand with feet 3-4 feet apart',
      'Turn right foot out 90 degrees',
      'Bend right knee over ankle',
      'Raise arms overhead, hold and breathe',
    ],
    'Downward Dog': [
      'Start on hands and knees',
      'Lift hips up and back, straighten legs',
      'Press palms flat, spread fingers wide',
      'Relax head between arms, hold 30 seconds',
    ],
    default: [
      'Move into the pose slowly',
      'Hold for 30-60 seconds',
      'Breathe deeply throughout',
      'Release gently',
    ],
  },
};

export default function ExercisePlayerScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { day, exerciseId, name, type } = route.params;
  const { refreshProgress } = useApp();
  
  const videoRef = useRef<Video>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const duration = 30;

  const getVideoUrl = () => {
    const typeVideos = exerciseVideos[type];
    if (!typeVideos) return exerciseVideos.kegel.default;
    return typeVideos[name] || typeVideos.default;
  };

  const getInstructions = () => {
    const typeInstructions = exerciseInstructions[type];
    if (!typeInstructions) return [];
    return typeInstructions[name] || typeInstructions.default || [];
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isPlaying && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => {
          const newTime = prev - 1;
          setProgress(((duration - newTime) / duration) * 100);
          
          if (newTime <= 0) {
            handleComplete();
          }
          return newTime;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isPlaying, timeLeft]);

  const handleComplete = async () => {
    setIsPlaying(false);
    setIsCompleted(true);
    
    try {
      await userApi.completeDay(day);
      await refreshProgress();
    } catch (error) {
      console.error('Failed to mark complete:', error);
    }
  };

  const togglePlayPause = async () => {
    if (isCompleted) return;
    
    setIsPlaying(!isPlaying);
    
    if (videoRef.current) {
      if (!isPlaying) {
        await videoRef.current.playAsync();
      } else {
        await videoRef.current.pauseAsync();
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <View>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.subtitle}>Day {day}</Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.videoContainer}>
          <Video
            ref={videoRef}
            style={styles.video}
            source={{ uri: getVideoUrl() }}
            resizeMode={ResizeMode.COVER}
            isLooping
            shouldPlay={false}
          />
          {!isPlaying && !isCompleted && (
            <TouchableOpacity
              style={styles.playOverlay}
              onPress={togglePlayPause}
            >
              <View style={styles.playButton}>
                <Ionicons name="play" size={40} color={colors.textPrimary} />
              </View>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <Text style={styles.progressLabel}>Progress</Text>
            <Text style={styles.progressPercent}>{Math.round(progress)}%</Text>
          </View>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progress}%` }]} />
          </View>
        </View>

        <View style={styles.timerContainer}>
          <Text style={styles.timer}>{formatTime(timeLeft)}</Text>
          {isCompleted && (
            <View style={styles.completedBadge}>
              <Ionicons name="checkmark-circle" size={32} color={colors.success} />
              <Text style={styles.completedText}>Excellent Work!</Text>
            </View>
          )}
        </View>

        <View style={styles.benefitsCard}>
          <Text style={styles.benefitsTitle}>Benefits</Text>
          {exerciseBenefits[type]?.map((benefit, index) => (
            <View key={index} style={styles.benefitRow}>
              <Ionicons name="checkmark" size={16} color={colors.success} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
        </View>

        {getInstructions().length > 0 && (
          <View style={styles.instructionsCard}>
            <Text style={styles.instructionsTitle}>How To Do It</Text>
            {getInstructions().map((instruction, index) => (
              <View key={index} style={styles.instructionRow}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.instructionText}>{instruction}</Text>
              </View>
            ))}
          </View>
        )}

        {!isCompleted ? (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={togglePlayPause}
          >
            <LinearGradient
              colors={[colors.primary, colors.primaryDark]}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>
                {isPlaying ? 'PAUSE' : 'START EXERCISE'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate('ExerciseList', { day })}
          >
            <LinearGradient
              colors={[colors.success, '#16a34a']}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>CONTINUE</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
    gap: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
  },
  videoContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    backgroundColor: '#000',
    marginBottom: spacing.lg,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  playOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressSection: {
    marginBottom: spacing.lg,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  progressLabel: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  progressPercent: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  timer: {
    fontSize: 72,
    fontWeight: 'bold',
    color: colors.primary,
    fontVariant: ['tabular-nums'],
  },
  completedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  completedText: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.success,
  },
  benefitsCard: {
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  benefitsTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.success,
    marginBottom: spacing.sm,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  benefitText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
  instructionsCard: {
    backgroundColor: 'rgba(30, 64, 175, 0.15)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(30, 64, 175, 0.3)',
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  instructionsTitle: {
    fontSize: fontSize.sm,
    fontWeight: 'bold',
    color: colors.primaryLight,
    marginBottom: spacing.sm,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    fontSize: fontSize.xs,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  instructionText: {
    flex: 1,
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  actionButton: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  buttonGradient: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  buttonText: {
    fontSize: fontSize.base,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
});
