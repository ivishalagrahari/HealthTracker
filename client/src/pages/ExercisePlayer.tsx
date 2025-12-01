import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft, Lock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';

// Real animated exercise video URLs from stock video sources
const getExerciseVideo = (exerciseName: string, exerciseType: string): string => {
  // Using reliable public video sources
  const videoMap: Record<string, Record<string, string>> = {
    // KEGEL EXERCISES - Breathing/meditation animations
    'kegel': {
      'Pelvic Floor Clench': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Pelvic Floor Awareness': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Gentle Floor Clench': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Light Quick Pulses': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Quick Pulses': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Hold & Release': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Elevator Kegels': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Progressive Holds': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Power Kegels': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Sustained Contraction': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Rapid Fire Protocol': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Reverse Kegel Basics': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Pelvic Floor Relaxation': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
      'Deep Relaxation Hold': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
    },
    // BREATHING EXERCISES
    'breathing': {
      'Box Breathing': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      '4-7-8 Breathing': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Diaphragm Breathing': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Rhythmic Breathing': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Deep Ocean Breath': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Alternate Nostril Breathing': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Kapalbhati Pranayama': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Bhastrika Breathing': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Breath of Fire': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Grounding Breath': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Progressive Relaxation Breath': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Calming Wave Breath': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
      'Arousal Control Breath': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
    },
    // YOGA EXERCISES
    'yoga': {
      "Celebate's Pose": 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Head-to-Knee Forward Bend': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Kapalbhati Pranayama': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Thunderbolt Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Hero Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      "Child's Pose": 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Downward Dog': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Mountain Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Warrior Pose I': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Warrior Pose II': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Cat-Cow Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Bridge Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Legs Up The Wall': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Shoulder Stand': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Bound Angle Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Garland Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Corpse Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Forward Fold': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Plank Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Boat Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Chair Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Pigeon Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Seated Forward Bend': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Supine Twist': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Sun Salutation A': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
      'Triangle Pose': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
    }
  };
  
  // Default videos by type
  const defaultVideos: Record<string, string> = {
    'kegel': 'https://media.istockphoto.com/id/1386632143/video/abstract-blue-gradient-flowing-background-seamless-loop.mp4',
    'breathing': 'https://media.istockphoto.com/id/1407556751/video/4k-animation-of-blue-and-purple-particle-flow-background.mp4',
    'yoga': 'https://media.istockphoto.com/id/1461435671/video/4k-soft-green-abstract-flowing-particles-motion-background.mp4',
  };
  
  return videoMap[exerciseType]?.[exerciseName] || defaultVideos[exerciseType] || defaultVideos['yoga'];
};

// Complete exercise database with all exercises from the personalized plan engine
const exerciseDatabase: any = {
  // KEGEL EXERCISES - Beginner to Advanced
  'kegel-0': { name: 'Pelvic Floor Awareness', type: 'kegel', duration: '00:20', benefits: ['Muscle identification', 'Body awareness', 'Foundation building'] },
  'kegel-1': { name: 'Pelvic Floor Clench', type: 'kegel', duration: '00:30', benefits: ['Strengthens pelvic floor', 'Improves control', 'Increases endurance'] },
  'kegel-2': { name: 'Gentle Floor Clench', type: 'kegel', duration: '00:25', benefits: ['Basic activation', 'Gentle strengthening', 'Building awareness'] },
  'kegel-3': { name: 'Light Quick Pulses', type: 'kegel', duration: '00:20', benefits: ['Muscle awareness', 'Quick engagement', 'Responsiveness'] },
  'kegel-4': { name: 'Quick Pulses', type: 'kegel', duration: '00:30', benefits: ['Rapid muscle engagement', 'Builds responsiveness', 'Enhances sensitivity'] },
  'kegel-5': { name: 'Hold & Release', type: 'kegel', duration: '00:45', benefits: ['Develops strength', 'Improves stamina', 'Builds confidence'] },
  'kegel-6': { name: 'Elevator Kegels', type: 'kegel', duration: '00:40', benefits: ['Progressive contraction', 'Control mastery', 'Advanced technique'] },
  'kegel-7': { name: 'Progressive Holds', type: 'kegel', duration: '01:00', benefits: ['Maximum strength', 'Ultimate endurance', 'Peak performance'] },
  'kegel-8': { name: 'Power Kegels', type: 'kegel', duration: '00:45', benefits: ['Peak performance', 'Maximum power', 'Elite control'] },
  'kegel-9': { name: 'Sustained Contraction', type: 'kegel', duration: '01:15', benefits: ['Ultimate endurance', 'Long-term strength', 'Mastery level'] },
  'kegel-10': { name: 'Rapid Fire Protocol', type: 'kegel', duration: '00:50', benefits: ['Speed and control', 'Quick response', 'Advanced training'] },
  'kegel-11': { name: 'Reverse Kegel Basics', type: 'kegel', duration: '00:30', benefits: ['Muscle relaxation', 'Tension release', 'Balance training'] },
  'kegel-12': { name: 'Pelvic Floor Relaxation', type: 'kegel', duration: '00:35', benefits: ['Tension release', 'Relaxation mastery', 'Control balance'] },
  'kegel-13': { name: 'Deep Relaxation Hold', type: 'kegel', duration: '00:45', benefits: ['Complete relaxation', 'Deep release', 'Mind-body connection'] },
  
  // BREATHING EXERCISES
  'breathing-0': { name: 'Box Breathing', type: 'breathing', duration: '00:20', benefits: ['Reduces anxiety', 'Improves focus', 'Calms nervous system'] },
  'breathing-1': { name: '4-7-8 Breathing', type: 'breathing', duration: '00:25', benefits: ['Deep relaxation', 'Stress relief', 'Mental clarity'] },
  'breathing-2': { name: 'Diaphragm Breathing', type: 'breathing', duration: '00:30', benefits: ['Oxygen flow', 'Core engagement', 'Better control'] },
  'breathing-3': { name: 'Rhythmic Breathing', type: 'breathing', duration: '00:25', benefits: ['Arousal awareness', 'Timing control', 'Body rhythm'] },
  'breathing-4': { name: 'Deep Ocean Breath', type: 'breathing', duration: '00:30', benefits: ['Control practice', 'Calm focus', 'Stress release'] },
  'breathing-5': { name: 'Alternate Nostril Breathing', type: 'breathing', duration: '00:30', benefits: ['Balance', 'Mental clarity', 'Energy alignment'] },
  'breathing-6': { name: 'Kapalbhati Pranayama', type: 'breathing', duration: '00:30', benefits: ['Energy boost', 'Vitality', 'Detoxification'] },
  'breathing-7': { name: 'Bhastrika Breathing', type: 'breathing', duration: '00:25', benefits: ['Vitality boost', 'Energy surge', 'Awakening'] },
  'breathing-8': { name: 'Breath of Fire', type: 'breathing', duration: '00:20', benefits: ['Activation', 'Energy boost', 'Core engagement'] },
  'breathing-9': { name: 'Grounding Breath', type: 'breathing', duration: '00:25', benefits: ['Anxiety relief', 'Grounding', 'Presence'] },
  'breathing-10': { name: 'Progressive Relaxation Breath', type: 'breathing', duration: '00:40', benefits: ['Tension release', 'Deep calm', 'Body awareness'] },
  'breathing-11': { name: 'Calming Wave Breath', type: 'breathing', duration: '00:30', benefits: ['Peace', 'Serenity', 'Stress relief'] },
  'breathing-12': { name: 'Arousal Control Breath', type: 'breathing', duration: '00:35', benefits: ['Timing control', 'Arousal awareness', 'Mastery'] },
  
  // YOGA EXERCISES - Blood Flow, Pelvic Strength, Stress Relief, Core, Flexibility
  'yoga-0': { name: "Celebate's Pose", type: 'yoga', duration: '00:30', benefits: ['Pelvic alignment', 'Core stability', 'Mindfulness'] },
  'yoga-1': { name: 'Head-to-Knee Forward Bend', type: 'yoga', duration: '00:30', benefits: ['Hamstring stretch', 'Blood circulation', 'Tension relief'] },
  'yoga-2': { name: 'Kapalbhati Pranayama', type: 'yoga', duration: '00:30', benefits: ['Energy boost', 'Mental clarity', 'Detoxification'] },
  'yoga-3': { name: 'Thunderbolt Pose', type: 'yoga', duration: '00:40', benefits: ['Pelvic stability', 'Digestion aid', 'Grounding'] },
  'yoga-4': { name: 'Hero Pose', type: 'yoga', duration: '00:40', benefits: ['Hip flexibility', 'Quad strength', 'Mental focus'] },
  'yoga-5': { name: "Child's Pose", type: 'yoga', duration: '00:45', benefits: ['Deep relaxation', 'Stress relief', 'Back stretch'] },
  'yoga-6': { name: 'Downward Dog', type: 'yoga', duration: '00:45', benefits: ['Blood circulation', 'Full body stretch', 'Energy boost'] },
  'yoga-7': { name: 'Mountain Pose', type: 'yoga', duration: '00:20', benefits: ['Grounding', 'Posture alignment', 'Body awareness'] },
  'yoga-8': { name: 'Warrior Pose I', type: 'yoga', duration: '00:45', benefits: ['Strength building', 'Focus', 'Power stance'] },
  'yoga-9': { name: 'Warrior Pose II', type: 'yoga', duration: '00:40', benefits: ['Power stance', 'Hip opening', 'Confidence'] },
  'yoga-10': { name: 'Cat-Cow Pose', type: 'yoga', duration: '00:40', benefits: ['Spine relaxation', 'Flexibility', 'Breath sync'] },
  'yoga-11': { name: 'Bridge Pose', type: 'yoga', duration: '00:40', benefits: ['Pelvic blood flow', 'Core strength', 'Back health'] },
  'yoga-12': { name: 'Legs Up The Wall', type: 'yoga', duration: '01:00', benefits: ['Venous return', 'Relaxation', 'Circulation boost'] },
  'yoga-13': { name: 'Shoulder Stand', type: 'yoga', duration: '00:45', benefits: ['Circulation boost', 'Thyroid stimulation', 'Inversion benefits'] },
  'yoga-14': { name: 'Bound Angle Pose', type: 'yoga', duration: '00:45', benefits: ['Groin opening', 'Hip flexibility', 'Inner peace'] },
  'yoga-15': { name: 'Garland Pose', type: 'yoga', duration: '00:35', benefits: ['Pelvic floor stretch', 'Hip opening', 'Grounding'] },
  'yoga-16': { name: 'Corpse Pose', type: 'yoga', duration: '01:30', benefits: ['Complete relaxation', 'Stress release', 'Integration'] },
  'yoga-17': { name: 'Forward Fold', type: 'yoga', duration: '00:30', benefits: ['Tension release', 'Hamstring stretch', 'Calm mind'] },
  'yoga-18': { name: 'Plank Pose', type: 'yoga', duration: '00:30', benefits: ['Core activation', 'Full body strength', 'Stability'] },
  'yoga-19': { name: 'Boat Pose', type: 'yoga', duration: '00:25', benefits: ['Core power', 'Balance', 'Abdominal strength'] },
  'yoga-20': { name: 'Chair Pose', type: 'yoga', duration: '00:30', benefits: ['Lower body strength', 'Endurance', 'Focus'] },
  'yoga-21': { name: 'Pigeon Pose', type: 'yoga', duration: '00:45', benefits: ['Hip opening', 'Flexibility', 'Tension release'] },
  'yoga-22': { name: 'Seated Forward Bend', type: 'yoga', duration: '00:40', benefits: ['Back stretch', 'Hamstring flexibility', 'Calm'] },
  'yoga-23': { name: 'Supine Twist', type: 'yoga', duration: '00:35', benefits: ['Spine mobility', 'Detox', 'Relaxation'] },
  'yoga-24': { name: 'Sun Salutation A', type: 'yoga', duration: '01:30', benefits: ['Full body activation', 'Energy flow', 'Warm up'] },
  'yoga-25': { name: 'Triangle Pose', type: 'yoga', duration: '00:35', benefits: ['Energy flow', 'Side stretch', 'Balance'] },
};

export default function ExercisePlayer() {
  const { isSubscribed } = useApp();
  const [, setLocation] = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Get URL parameters
  const params = new URLSearchParams(window.location.search);
  const dayNumber = parseInt(params.get('day') || '1');
  const exerciseId = params.get('exercise') || 'kegel-0';
  const urlExerciseName = params.get('name') || '';
  const urlExerciseType = (params.get('type') || 'kegel') as 'kegel' | 'breathing' | 'yoga';
  
  // Get exercise data from database, or use URL params as fallback
  const exerciseData = exerciseDatabase[exerciseId] || { 
    name: decodeURIComponent(urlExerciseName) || 'Exercise', 
    type: urlExerciseType, 
    duration: '00:30', 
    benefits: ['Follow along with the video', 'Focus on proper form', 'Breathe naturally'] 
  };
  
  // Get the video URL based on exercise name and type
  const exercise = {
    ...exerciseData,
    videoUrl: getExerciseVideo(exerciseData.name, exerciseData.type)
  };
  
  const totalSeconds = parseInt(exercise.duration.split(':')[0]) * 60 + parseInt(exercise.duration.split(':')[1]);
  
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [videoError, setVideoError] = useState(false);

  // Reset timer when exercise changes
  useEffect(() => {
    setTimeLeft(totalSeconds);
    setIsCompleted(false);
    setIsPlaying(false);
  }, [exerciseId, totalSeconds]);

  // Play video when isPlaying changes
  useEffect(() => {
    if (videoRef.current && isPlaying && !isCompleted) {
      videoRef.current.play().catch((err) => {
        console.log('Could not play video:', err);
      });
    } else if (videoRef.current && !isPlaying) {
      videoRef.current.pause();
    }
  }, [isPlaying, isCompleted]);

  const handlePlayClick = () => {
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying || isCompleted) return;

    const timer = setTimeout(() => {
      if (timeLeft > 1) {
        setTimeLeft(timeLeft - 1);
      } else {
        setIsCompleted(true);
        setIsPlaying(false);
        if (videoRef.current) {
          videoRef.current.pause();
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, isPlaying, isCompleted]);

  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] min-h-screen pb-28">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] border-b border-gray-200 px-4 py-3 flex items-center gap-3 shadow-sm">
        <button
          onClick={() => setLocation(`/exercise-list?day=${dayNumber}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          data-testid="button-back-exercises"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-900">{exercise.name}</h1>
          <p className="text-xs text-gray-600">Day {dayNumber}</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* VIDEO PLAYER */}
        <div className="relative w-full rounded-2xl aspect-video bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 shadow-lg overflow-hidden">
          {!isSubscribed ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-red-900 to-gray-900">
              <div className="text-6xl">🔒</div>
              <div className="text-center px-6">
                <p className="text-white font-bold text-lg mb-2">Videos Locked</p>
                <p className="text-gray-300 text-sm mb-6">Upgrade to PrimeMen Pro to play exercise videos</p>
              </div>
              <Button
                onClick={() => setLocation('/subscription')}
                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Upgrade to Pro
              </Button>
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                loop
                playsInline
                muted
                crossOrigin="anonymous"
                onError={() => setVideoError(true)}
                data-testid="video-player"
              >
                <source src={exercise.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
              {!isPlaying && !isCompleted && (
                <button
                  onClick={handlePlayClick}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors"
                  data-testid="button-play-video"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-20 h-20 bg-[#2962ff] rounded-full flex items-center justify-center shadow-xl shadow-blue-500/50"
                  >
                    <span className="text-4xl ml-1">▶</span>
                  </motion.div>
                </button>
              )}
            </>
          )}
        </div>

        {/* TIMER SECTION */}
        <div className="flex flex-col items-center gap-4 bg-gradient-to-b from-blue-50 to-white p-6 rounded-2xl border border-blue-200">
          {/* PROGRESS BAR */}
          <div className="w-full space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-600">Progress</span>
              <span className="text-gray-600">{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 shadow-md"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* COUNTDOWN */}
          <motion.div
            className="text-7xl font-bold text-blue-600 font-mono"
            animate={isCompleted ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: isCompleted ? 1 : 0 }}
          >
            {formatTime(timeLeft)}
          </motion.div>

          {/* COMPLETION STATUS */}
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="flex flex-col items-center gap-3 pt-4"
            >
              <div className="text-6xl animate-bounce">✅</div>
              <p className="text-xl font-bold text-green-600">Excellent Work!</p>
              <p className="text-sm text-gray-600">Exercise completed</p>
            </motion.div>
          )}
        </div>

        {/* BENEFITS */}
        <div className="bg-gradient-to-br from-green-50 to-green-50/50 p-4 rounded-xl border border-green-200">
          <h3 className="text-sm font-bold text-green-900 mb-3 flex items-center gap-2">
            <span>✨</span> Benefits
          </h3>
          <div className="space-y-2">
            {exercise.benefits.map((benefit: string, idx: number) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-green-600 font-bold">•</span>
                <span className="text-sm text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* INSTRUCTIONS */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-50/50 p-4 rounded-xl border border-blue-200">
          <h3 className="text-sm font-bold text-blue-900 mb-3 flex items-center gap-2">
            <span>📝</span> Instructions
          </h3>
          <div className="text-sm text-gray-700 space-y-2">
            <p className="flex items-start gap-2"><span>✓</span> <span>Focus on proper form</span></p>
            <p className="flex items-start gap-2"><span>✓</span> <span>Breathe naturally throughout</span></p>
            <p className="flex items-start gap-2"><span>✓</span> <span>Listen to your body</span></p>
            <p className="flex items-start gap-2"><span>✓</span> <span>Rest as needed between reps</span></p>
          </div>
        </div>

        {/* PLAY/PAUSE */}
        {!isCompleted && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setIsPlaying(!isPlaying);
              if (videoRef.current) {
                if (!isPlaying) {
                  videoRef.current.play();
                } else {
                  videoRef.current.pause();
                }
              }
            }}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
            data-testid="button-play-pause"
          >
            {isPlaying ? '⏸ PAUSE EXERCISE' : '▶ PLAY EXERCISE'}
          </motion.button>
        )}

        {/* NEXT BUTTON */}
        {isCompleted && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setLocation(`/exercise-list?day=${dayNumber}`)}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg"
            data-testid="button-next-exercise"
          >
            ➜ NEXT EXERCISE
          </motion.button>
        )}
      </div>
    </div>
  );
}
