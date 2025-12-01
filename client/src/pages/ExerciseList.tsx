import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import kegelImage1 from '@assets/generated_images/kegel_exercise_-_pelvic_floor.png';
import kegelImage2 from '@assets/generated_images/advanced_kegel_exercise.png';
import breathingImage1 from '@assets/generated_images/breathing_exercise_-_deep_breath.png';
import breathingImage2 from '@assets/generated_images/deep_breathing_technique.png';
import yogaImage1 from '@assets/generated_images/yoga_exercise_-_downward_dog.png';
import yogaImage2 from '@assets/generated_images/warrior_pose_ii_-_standing_power.png';
import yogaImage3 from '@assets/generated_images/bridge_pose_-_core_strength.png';

interface Exercise {
  id: string;
  name: string;
  duration: string;
  type: 'kegel' | 'breathing' | 'yoga';
  icon: string;
}

const allYogaExercises = [
  { name: "Celebate's Pose", duration: '00:30', icon: '🧘' },
  { name: 'Head-to-Knee Forward Bend', duration: '00:30', icon: '🧘' },
  { name: 'Thunderbolt Pose', duration: '00:40', icon: '🧘' },
  { name: 'Hero Pose', duration: '00:40', icon: '🧘' },
  { name: "Child's Pose", duration: '00:45', icon: '🧘' },
  { name: 'Downward Dog', duration: '00:45', icon: '🧘' },
  { name: 'Mountain Pose', duration: '00:20', icon: '🧘' },
  { name: 'Warrior Pose I', duration: '00:45', icon: '⚔️' },
  { name: 'Warrior Pose II', duration: '00:40', icon: '⚔️' },
  { name: 'Cat-Cow Pose', duration: '00:40', icon: '🐱' },
  { name: 'Bridge Pose', duration: '00:40', icon: '🌉' },
  { name: 'Legs Up The Wall', duration: '01:00', icon: '🦵' },
  { name: 'Shoulder Stand', duration: '00:45', icon: '🧘' },
  { name: 'Bound Angle Pose', duration: '00:45', icon: '🦋' },
  { name: 'Garland Pose', duration: '00:35', icon: '🧘' },
  { name: 'Corpse Pose', duration: '01:30', icon: '😌' },
  { name: 'Forward Fold', duration: '00:30', icon: '🙏' },
  { name: 'Plank Pose', duration: '00:30', icon: '💪' },
  { name: 'Boat Pose', duration: '00:25', icon: '⛵' },
  { name: 'Chair Pose', duration: '00:30', icon: '🪑' },
  { name: 'Pigeon Pose', duration: '00:45', icon: '🐦' },
  { name: 'Seated Forward Bend', duration: '00:40', icon: '🧘' },
  { name: 'Supine Twist', duration: '00:35', icon: '🔄' },
  { name: 'Sun Salutation A', duration: '01:30', icon: '☀️' },
  { name: 'Triangle Pose', duration: '00:35', icon: '📐' },
];

const allKegelExercises = [
  { name: 'Pelvic Floor Awareness', duration: '00:20', icon: '🎯' },
  { name: 'Pelvic Floor Clench', duration: '00:30', icon: '💜' },
  { name: 'Gentle Floor Clench', duration: '00:25', icon: '💜' },
  { name: 'Light Quick Pulses', duration: '00:20', icon: '⚡' },
  { name: 'Quick Pulses', duration: '00:30', icon: '⚡' },
  { name: 'Hold & Release', duration: '00:45', icon: '💪' },
  { name: 'Elevator Kegels', duration: '00:40', icon: '🛗' },
  { name: 'Progressive Holds', duration: '01:00', icon: '📈' },
  { name: 'Power Kegels', duration: '00:45', icon: '🔥' },
  { name: 'Sustained Contraction', duration: '01:15', icon: '⏱️' },
  { name: 'Rapid Fire Protocol', duration: '00:50', icon: '💥' },
  { name: 'Reverse Kegel Basics', duration: '00:30', icon: '🔄' },
  { name: 'Pelvic Floor Relaxation', duration: '00:35', icon: '😌' },
  { name: 'Deep Relaxation Hold', duration: '00:45', icon: '🧘' },
];

const allBreathingExercises = [
  { name: 'Box Breathing', duration: '00:20', icon: '📦' },
  { name: '4-7-8 Breathing', duration: '00:25', icon: '🌬️' },
  { name: 'Diaphragm Breathing', duration: '00:30', icon: '🫁' },
  { name: 'Rhythmic Breathing', duration: '00:25', icon: '🎵' },
  { name: 'Deep Ocean Breath', duration: '00:30', icon: '🌊' },
  { name: 'Alternate Nostril Breathing', duration: '00:30', icon: '👃' },
  { name: 'Kapalbhati Pranayama', duration: '00:30', icon: '✨' },
  { name: 'Bhastrika Breathing', duration: '00:25', icon: '💨' },
  { name: 'Breath of Fire', duration: '00:20', icon: '🔥' },
  { name: 'Grounding Breath', duration: '00:25', icon: '🌍' },
  { name: 'Progressive Relaxation Breath', duration: '00:40', icon: '😮‍💨' },
  { name: 'Calming Wave Breath', duration: '00:30', icon: '🌊' },
  { name: 'Arousal Control Breath', duration: '00:35', icon: '🎮' },
];

function getExerciseId(name: string, type: 'kegel' | 'breathing' | 'yoga'): string {
  if (type === 'kegel') {
    const idx = allKegelExercises.findIndex(e => e.name === name);
    return `kegel-${idx >= 0 ? idx : 0}`;
  } else if (type === 'breathing') {
    const idx = allBreathingExercises.findIndex(e => e.name === name);
    return `breathing-${idx >= 0 ? idx : 0}`;
  } else {
    const idx = allYogaExercises.findIndex(e => e.name === name);
    return `yoga-${idx >= 0 ? idx : 0}`;
  }
}

const categoryColors = {
  kegel: { dot: 'bg-purple-500', text: 'text-purple-600' },
  breathing: { dot: 'bg-sky-500', text: 'text-sky-600' },
  yoga: { dot: 'bg-emerald-500', text: 'text-emerald-600' },
};

const categoryLabels = {
  kegel: 'Kegel',
  breathing: 'Breathing',
  yoga: 'Yoga',
};

// Get exercise image based on type and name for variety
const getExerciseImage = (type: 'kegel' | 'breathing' | 'yoga', name?: string): string => {
  // Kegel exercises with specific images
  const kegelMap: Record<string, string> = {
    // Beginner/basic kegel exercises - Image 1
    "Basic Kegel Contraction": kegelImage1,
    "Quick Flicks": kegelImage1,
    "Slow Squeeze": kegelImage1,
    "Endurance Hold": kegelImage1,
    
    // Advanced kegel exercises - Image 2
    "Advanced Kegel": kegelImage2,
    "Reverse Kegel": kegelImage2,
    "Kegel with Pulse": kegelImage2,
    "Power Kegel": kegelImage2,
  };

  // Breathing exercises with specific images
  const breathingMap: Record<string, string> = {
    // Basic breathing - Image 1
    "Deep Breathing": breathingImage1,
    "Box Breathing": breathingImage1,
    "Grounding Breath": breathingImage1,
    "Nasal Breathing": breathingImage1,
    
    // Advanced breathing - Image 2
    "Arousal Control Breathing": breathingImage2,
    "Extended Exhale": breathingImage2,
    "Alternate Nostril": breathingImage2,
    "Power Breathing": breathingImage2,
  };

  // Yoga poses with specific images
  const yogaPoseMap: Record<string, string> = {
    // Image 1 - Downward Dog style (stretching)
    "Downward Dog": yogaImage1,
    "Head-to-Knee Forward Bend": yogaImage1,
    "Forward Fold": yogaImage1,
    "Seated Forward Bend": yogaImage1,
    "Child's Pose": yogaImage1,
    
    // Image 2 - Warrior Pose style (power/strength)
    "Warrior Pose I": yogaImage2,
    "Warrior Pose II": yogaImage2,
    "Mountain Pose": yogaImage2,
    "Chair Pose": yogaImage2,
    "Plank Pose": yogaImage2,
    "Hero Pose": yogaImage2,
    
    // Image 3 - Bridge Pose style (core/pelvic)
    "Bridge Pose": yogaImage3,
    "Boat Pose": yogaImage3,
    "Celebate's Pose": yogaImage3,
    "Thunderbolt Pose": yogaImage3,
    "Bound Angle Pose": yogaImage3,
  };

  if (type === 'kegel' && name && kegelMap[name]) {
    return kegelMap[name];
  }
  if (type === 'breathing' && name && breathingMap[name]) {
    return breathingMap[name];
  }
  if (type === 'yoga' && name && yogaPoseMap[name]) {
    return yogaPoseMap[name];
  }

  const images: Record<string, string> = {
    kegel: kegelImage1,
    breathing: breathingImage1,
    yoga: yogaImage1,
  };
  return images[type] || kegelImage1;
};

// Get exercise video URL based on type
const getExerciseVideo = (type: 'kegel' | 'breathing' | 'yoga'): string => {
  // Video sources for different exercise types
  const videos: Record<string, string> = {
    kegel: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4',
    breathing: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ElephantsDream.mp4',
    yoga: 'https://commondatastorage.googleapis.com/gtv-videos-library/sample/ForBiggerBlazes.mp4',
  };
  return videos[type] || videos.kegel;
};

export default function ExerciseList() {
  const [, setLocation] = useLocation();
  const dayNumber = parseInt(new URLSearchParams(window.location.search).get('day') || '1');
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    const getExercisesForDay = (day: number) => {
      let kegelCount: number, breathingCount: number, yogaCount: number;
      let kegelStartIdx: number, breathingStartIdx: number, yogaStartIdx: number;
      
      if (day <= 7) {
        kegelCount = 2;
        breathingCount = 2;
        yogaCount = 3;
        kegelStartIdx = 0;
        breathingStartIdx = 0;
        yogaStartIdx = 0;
      } else if (day <= 15) {
        kegelCount = 3;
        breathingCount = 2;
        yogaCount = 3;
        kegelStartIdx = 2;
        breathingStartIdx = 1;
        yogaStartIdx = 4;
      } else if (day <= 25) {
        kegelCount = 4;
        breathingCount = 2;
        yogaCount = 4;
        kegelStartIdx = 5;
        breathingStartIdx = 3;
        yogaStartIdx = 8;
      } else {
        kegelCount = 3;
        breathingCount = 2;
        yogaCount = 3;
        kegelStartIdx = 3;
        breathingStartIdx = 0;
        yogaStartIdx = 12;
      }

      const exerciseList: Exercise[] = [];
      
      for (let i = 0; i < kegelCount; i++) {
        const idx = (kegelStartIdx + i + (day % 3)) % allKegelExercises.length;
        const ex = allKegelExercises[idx];
        exerciseList.push({ 
          ...ex, 
          id: getExerciseId(ex.name, 'kegel'), 
          type: 'kegel' 
        });
      }

      for (let i = 0; i < breathingCount; i++) {
        const idx = (breathingStartIdx + i + (day % 4)) % allBreathingExercises.length;
        const ex = allBreathingExercises[idx];
        exerciseList.push({ 
          ...ex, 
          id: getExerciseId(ex.name, 'breathing'), 
          type: 'breathing' 
        });
      }

      for (let i = 0; i < yogaCount; i++) {
        const idx = (yogaStartIdx + i + (day % 5)) % allYogaExercises.length;
        const ex = allYogaExercises[idx];
        exerciseList.push({ 
          ...ex, 
          id: getExerciseId(ex.name, 'yoga'), 
          type: 'yoga' 
        });
      }

      return exerciseList;
    };

    setExercises(getExercisesForDay(dayNumber));
  }, [dayNumber]);

  const rounds = [
    exercises.filter((_, i) => i < Math.ceil(exercises.length / 2)),
    exercises.filter((_, i) => i >= Math.ceil(exercises.length / 2))
  ];

  const formatDuration = (duration: string) => {
    return `${duration} mins`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F]">
      {/* Clean Header */}
      <div className="sticky top-0 z-50 bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F]/95 backdrop-blur-sm border-b border-white/10">
        <div className="px-5 py-4 flex items-center gap-4">
          <motion.button
            onClick={() => setLocation('/days')}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            data-testid="button-back-days"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </motion.button>
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-white tracking-tight">Day {dayNumber}</h1>
            <p className="text-sm text-[#B0C4DE] font-medium">{exercises.length} exercises</p>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="px-5 py-6 pb-32 space-y-8">
        {rounds.map((round, roundIdx) => (
          round.length > 0 && (
            <motion.section 
              key={roundIdx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: roundIdx * 0.15, duration: 0.4 }}
              className="space-y-4"
            >
              {/* Section Title */}
              <div className="flex items-center gap-3">
                <div className="w-1 h-5 bg-[#2962ff] rounded-full" />
                <h2 className="text-xs font-bold tracking-widest text-[#2962ff] uppercase">
                  Round {roundIdx + 1} ({round.length} Exercises)
                </h2>
              </div>

              {/* Exercise Cards */}
              <div className="space-y-3">
                {round.map((exercise, idx) => (
                  <motion.div
                    key={exercise.id + idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: roundIdx * 0.1 + idx * 0.05, duration: 0.3 }}
                  >
                    <motion.button
                      onClick={() => setLocation(`/exercise-player?day=${dayNumber}&exercise=${exercise.id}&name=${encodeURIComponent(exercise.name)}&type=${exercise.type}`)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] rounded-2xl p-4 flex items-center gap-4 shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)] transition-all duration-300 border border-white/10"
                      data-testid={`card-exercise-${exercise.id}`}
                    >
                      {/* Left: Exercise Image with Play Overlay */}
                      <div className="flex-shrink-0 w-12 h-12 rounded-xl overflow-hidden bg-gray-900 flex items-center justify-center relative group">
                        <img 
                          src={getExerciseImage(exercise.type, exercise.name)}
                          alt={exercise.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all flex items-center justify-center">
                          <Play className="w-4 h-4 text-white fill-white" />
                        </div>
                      </div>

                      {/* Middle: Name & Category */}
                      <div className="flex-1 min-w-0 text-left">
                        <p className="text-[15px] font-semibold text-white truncate leading-tight">
                          {exercise.name}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className={`w-2 h-2 rounded-full ${categoryColors[exercise.type].dot}`} />
                          <span className={`text-xs font-medium ${categoryColors[exercise.type].text}`}>
                            {categoryLabels[exercise.type]}
                          </span>
                        </div>
                      </div>

                      {/* Right: Duration Badge */}
                      <div className="flex-shrink-0 bg-white/10 px-3 py-1.5 rounded-full">
                        <span className="text-xs font-semibold text-[#B0C4DE]">
                          {formatDuration(exercise.duration)}
                        </span>
                      </div>

                      {/* Far Right: Play Button */}
                      <motion.div 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex-shrink-0 w-10 h-10 bg-[#2962ff] rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30"
                      >
                        <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      </motion.div>
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )
        ))}

        {/* Exercise Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="bg-white/5 rounded-2xl p-5 border border-white/10"
        >
          <h3 className="text-xs font-bold tracking-widest text-[#B0C4DE] uppercase mb-4">Today's Breakdown</h3>
          <div className="flex justify-between">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-purple-500/20 rounded-2xl flex items-center justify-center mb-2">
                <span className="text-2xl font-bold text-purple-300">{exercises.filter(e => e.type === 'kegel').length}</span>
              </div>
              <span className="text-xs font-medium text-[#B0C4DE]">Kegel</span>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-sky-500/20 rounded-2xl flex items-center justify-center mb-2">
                <span className="text-2xl font-bold text-sky-300">{exercises.filter(e => e.type === 'breathing').length}</span>
              </div>
              <span className="text-xs font-medium text-[#B0C4DE]">Breathing</span>
            </div>
            <div className="text-center">
              <div className="w-14 h-14 mx-auto bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-2">
                <span className="text-2xl font-bold text-emerald-300">{exercises.filter(e => e.type === 'yoga').length}</span>
              </div>
              <span className="text-xs font-medium text-[#B0C4DE]">Yoga</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F]/95 backdrop-blur-sm border-t border-white/10 p-5 pb-8">
        <motion.button
          onClick={() => {
            const first = exercises[0];
            if (first) {
              setLocation(`/exercise-player?day=${dayNumber}&exercise=${first.id}&name=${encodeURIComponent(first.name)}&type=${first.type}`);
            }
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-[#2962ff] hover:bg-[#1e4bd8] text-white font-semibold py-4 rounded-full text-base tracking-wide transition-all shadow-xl shadow-blue-500/25"
          data-testid="button-start-workout"
        >
          START WORKOUT
        </motion.button>
      </div>
    </div>
  );
}
