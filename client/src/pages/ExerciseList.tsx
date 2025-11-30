import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

interface Exercise {
  id: string;
  name: string;
  duration: string;
  type: 'kegel' | 'breathing' | 'yoga';
  icon: string;
}

// Complete exercise database matching the plan engine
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

// Map exercise name to its ID in the exercise database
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

export default function ExerciseList() {
  const [, setLocation] = useLocation();
  const dayNumber = parseInt(new URLSearchParams(window.location.search).get('day') || '1');
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    // Generate exercises based on day and phase
    const getExercisesForDay = (day: number) => {
      let kegelCount: number, breathingCount: number, yogaCount: number;
      let kegelStartIdx: number, breathingStartIdx: number, yogaStartIdx: number;
      
      // Phase-based exercise selection (matching plan engine)
      if (day <= 7) {
        // Foundation phase - gentler exercises
        kegelCount = 2;
        breathingCount = 2;
        yogaCount = 3;
        kegelStartIdx = 0; // Start with beginner kegels
        breathingStartIdx = 0;
        yogaStartIdx = 0;
      } else if (day <= 15) {
        // Strengthening phase - intermediate
        kegelCount = 3;
        breathingCount = 2;
        yogaCount = 3;
        kegelStartIdx = 2; // Move to intermediate kegels
        breathingStartIdx = 1;
        yogaStartIdx = 4;
      } else if (day <= 25) {
        // Performance phase - advanced
        kegelCount = 4;
        breathingCount = 2;
        yogaCount = 4;
        kegelStartIdx = 5; // Advanced kegels
        breathingStartIdx = 3;
        yogaStartIdx = 8;
      } else {
        // Stabilization phase - maintenance
        kegelCount = 3;
        breathingCount = 2;
        yogaCount = 3;
        kegelStartIdx = 3;
        breathingStartIdx = 0;
        yogaStartIdx = 12;
      }

      const exerciseList: Exercise[] = [];
      
      // Add kegel exercises with rotation based on day
      for (let i = 0; i < kegelCount; i++) {
        const idx = (kegelStartIdx + i + (day % 3)) % allKegelExercises.length;
        const ex = allKegelExercises[idx];
        exerciseList.push({ 
          ...ex, 
          id: getExerciseId(ex.name, 'kegel'), 
          type: 'kegel' 
        });
      }

      // Add breathing exercises
      for (let i = 0; i < breathingCount; i++) {
        const idx = (breathingStartIdx + i + (day % 4)) % allBreathingExercises.length;
        const ex = allBreathingExercises[idx];
        exerciseList.push({ 
          ...ex, 
          id: getExerciseId(ex.name, 'breathing'), 
          type: 'breathing' 
        });
      }

      // Add yoga exercises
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

  // Organize into rounds
  const rounds = [
    exercises.filter((_, i) => i % 2 === 0),
    exercises.filter((_, i) => i % 2 === 1)
  ];

  // Get phase name
  const getPhase = (day: number) => {
    if (day <= 7) return { name: 'Foundation', color: 'text-green-600', bg: 'bg-green-50' };
    if (day <= 15) return { name: 'Strengthening', color: 'text-blue-600', bg: 'bg-blue-50' };
    if (day <= 25) return { name: 'Performance', color: 'text-purple-600', bg: 'bg-purple-50' };
    return { name: 'Stabilization', color: 'text-gold-600', bg: 'bg-yellow-50' };
  };

  const phase = getPhase(dayNumber);

  return (
    <div className="w-full bg-gray-50 min-h-screen pb-28">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLocation('/days')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            data-testid="button-back-days"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900">Day {dayNumber}</h1>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${phase.bg} ${phase.color}`}>
                {phase.name}
              </span>
            </div>
            <p className="text-xs text-gray-600">{exercises.length} exercises • {rounds[0].length + rounds[1].length} total</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {rounds.map((round, roundIdx) => (
          round.length > 0 && (
            <motion.div 
              key={roundIdx} 
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: roundIdx * 0.1 }}
            >
              <h2 className="text-sm font-bold text-blue-600 uppercase tracking-wide border-l-4 border-blue-600 pl-3 flex items-center gap-2">
                <span>Round {roundIdx + 1}</span>
                <span className="text-xs font-normal text-gray-500">({round.length} exercises)</span>
              </h2>

              {round.map((exercise, idx) => (
                <motion.button
                  key={exercise.id + idx}
                  onClick={() => setLocation(`/exercise-player?day=${dayNumber}&exercise=${exercise.id}&name=${encodeURIComponent(exercise.name)}&type=${exercise.type}`)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (roundIdx * round.length + idx) * 0.05 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4 hover:border-blue-400 hover:shadow-md transition-all duration-200"
                  data-testid={`card-exercise-${exercise.id}`}
                >
                  {/* LEFT: EXERCISE ICON */}
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg flex items-center justify-center text-3xl border border-blue-200 shadow-sm">
                    {exercise.icon}
                  </div>

                  {/* MIDDLE: EXERCISE NAME & TYPE */}
                  <div className="flex-1 text-left">
                    <p className="text-base font-bold text-gray-900">{exercise.name}</p>
                    <p className="text-xs text-gray-500 capitalize mt-1 flex items-center gap-1">
                      <span className={`w-2 h-2 rounded-full ${
                        exercise.type === 'kegel' ? 'bg-purple-500' : 
                        exercise.type === 'breathing' ? 'bg-blue-500' : 'bg-green-500'
                      }`}></span>
                      {exercise.type}
                    </p>
                  </div>

                  {/* RIGHT: TIMER */}
                  <div className="flex-shrink-0 text-right bg-blue-50 px-3 py-2 rounded-lg border border-blue-200">
                    <p className="text-lg font-bold text-blue-600">{exercise.duration}</p>
                    <p className="text-xs text-gray-600">mins</p>
                  </div>

                  {/* Play indicator */}
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">▶</span>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          )
        ))}

        {/* EXERCISE SUMMARY */}
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-4 border border-blue-100">
          <h3 className="text-sm font-bold text-blue-900 mb-3">Today's Focus</h3>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-white rounded-lg p-3 border border-purple-100">
              <p className="text-2xl font-bold text-purple-600">{exercises.filter(e => e.type === 'kegel').length}</p>
              <p className="text-xs text-gray-600">Kegel</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-blue-100">
              <p className="text-2xl font-bold text-blue-600">{exercises.filter(e => e.type === 'breathing').length}</p>
              <p className="text-xs text-gray-600">Breathing</p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-green-100">
              <p className="text-2xl font-bold text-green-600">{exercises.filter(e => e.type === 'yoga').length}</p>
              <p className="text-xs text-gray-600">Yoga</p>
            </div>
          </div>
        </div>
      </div>

      {/* START BUTTON */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-2xl">
        <motion.button
          onClick={() => {
            const first = exercises[0];
            if (first) {
              setLocation(`/exercise-player?day=${dayNumber}&exercise=${first.id}&name=${encodeURIComponent(first.name)}&type=${first.type}`);
            }
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 rounded-xl text-lg transition-all shadow-lg flex items-center justify-center gap-2"
          data-testid="button-start-workout"
        >
          <span className="text-2xl">🎬</span>
          <span>START WORKOUT</span>
          <span className="text-sm opacity-80">({exercises.length} exercises)</span>
        </motion.button>
      </div>
    </div>
  );
}
