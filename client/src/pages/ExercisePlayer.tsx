import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

// Video URL mapping for each exercise type and name
const getExerciseVideo = (exerciseName: string, exerciseType: string): string => {
  const videoMap: Record<string, Record<string, string>> = {
    // KEGEL EXERCISES - Pelvic floor strengthening
    'kegel': {
      'Pelvic Floor Clench': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerBlazes.mp4',
      'Quick Pulses': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerEscapes.mp4',
      'Hold & Release': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerFun.mp4',
      'Progressive Holds': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerJoyrides.mp4',
    },
    // BREATHING EXERCISES - Breathing techniques
    'breathing': {
      'Box Breathing': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ElephantsDream.mp4',
      '4-7-8 Breathing': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
      'Diaphragm Breathing': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/Sintel.mp4',
    },
    // YOGA EXERCISES - Yoga poses
    'yoga': {
      "Celebate's Pose": 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/TearsOfSteel.mp4',
      'Head-to-Knee Forward Bend': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/VideoFormatTestFile.mp4',
      'Kapalbhati Pranayama': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/Sintel.mp4',
      'Thunderbolt Pose': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
      'Hero Pose': 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ElephantsDream.mp4',
    }
  };
  
  return videoMap[exerciseType]?.[exerciseName] || 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4';
};

const exerciseDatabase: any = {
  'kegel-0': { name: 'Pelvic Floor Clench', type: 'kegel', duration: '00:30', benefits: ['Strengthens pelvic floor', 'Improves control', 'Increases endurance'] },
  'kegel-1': { name: 'Quick Pulses', type: 'kegel', duration: '00:30', benefits: ['Rapid muscle engagement', 'Builds responsiveness', 'Enhances sensitivity'] },
  'kegel-2': { name: 'Hold & Release', type: 'kegel', duration: '00:45', benefits: ['Develops strength', 'Improves stamina', 'Builds confidence'] },
  'kegel-3': { name: 'Progressive Holds', type: 'kegel', duration: '01:00', benefits: ['Advanced training', 'Maximum endurance', 'Peak performance'] },
  'breathing-0': { name: 'Box Breathing', type: 'breathing', duration: '00:20', benefits: ['Reduces anxiety', 'Improves focus', 'Calms nervous system'] },
  'breathing-1': { name: '4-7-8 Breathing', type: 'breathing', duration: '00:20', benefits: ['Deep relaxation', 'Stress relief', 'Mental clarity'] },
  'breathing-2': { name: 'Diaphragm Breathing', type: 'breathing', duration: '00:30', benefits: ['Oxygen flow', 'Core engagement', 'Better control'] },
  'yoga-0': { name: "Celebate's Pose", type: 'yoga', duration: '00:30', benefits: ['Pelvic alignment', 'Core stability', 'Mindfulness'] },
  'yoga-1': { name: 'Head-to-Knee Forward Bend', type: 'yoga', duration: '00:30', benefits: ['Flexibility', 'Blood circulation', 'Tension relief'] },
  'yoga-2': { name: 'Kapalbhati Pranayama', type: 'yoga', duration: '00:30', benefits: ['Energy boost', 'Mental clarity', 'Detoxification'] },
  'yoga-3': { name: 'Thunderbolt Pose', type: 'yoga', duration: '00:40', benefits: ['Digestion aid', 'Flexibility', 'Grounding'] },
  'yoga-4': { name: 'Hero Pose', type: 'yoga', duration: '00:40', benefits: ['Quad strength', 'Hip flexibility', 'Mental focus'] }
};

export default function ExercisePlayer() {
  const [, setLocation] = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const dayNumber = parseInt(new URLSearchParams(window.location.search).get('day') || '1');
  const exerciseId = new URLSearchParams(window.location.search).get('exercise') || 'kegel-0';
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);

  const exerciseData = exerciseDatabase[exerciseId] || { name: 'Exercise', type: 'kegel', duration: '00:30', benefits: [] };
  const exercise = {
    ...exerciseData,
    videoUrl: getExerciseVideo(exerciseData.name, exerciseData.type)
  };
  const totalSeconds = parseInt(exercise.duration.split(':')[0]) * 60 + parseInt(exercise.duration.split(':')[1]);

  useEffect(() => {
    if (videoRef.current && isPlaying && !isCompleted) {
      videoRef.current.play().catch(() => {
        console.log('Auto-play failed, may need user interaction');
      });
    }
  }, [isPlaying, isCompleted]);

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
    <div className="w-full bg-white min-h-screen pb-28">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 shadow-sm">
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
        <video
          ref={videoRef}
          src={exercise.videoUrl}
          className="w-full rounded-2xl aspect-video bg-gray-900 object-cover shadow-lg"
          loop
          playsInline
          controls
          muted
          autoPlay
          crossOrigin="anonymous"
          data-testid="video-player"
        />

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
