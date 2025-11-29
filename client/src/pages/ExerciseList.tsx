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

const yogaExercises = [
  { name: "Celebate's Pose", duration: '00:30', icon: '🧘' },
  { name: 'Head-to-Knee Forward Bend', duration: '00:30', icon: '🧘' },
  { name: 'Kapalbhati Pranayama', duration: '00:30', icon: '🧘' },
  { name: 'Thunderbolt Pose', duration: '00:40', icon: '🧘' },
  { name: 'Hero Pose', duration: '00:40', icon: '🧘' }
];

const kegelExercises = [
  { name: 'Pelvic Floor Clench', duration: '00:30', icon: '💜' },
  { name: 'Quick Pulses', duration: '00:30', icon: '💜' },
  { name: 'Hold & Release', duration: '00:45', icon: '💜' },
  { name: 'Progressive Holds', duration: '01:00', icon: '💜' }
];

const breathingExercises = [
  { name: 'Box Breathing', duration: '00:20', icon: '🌬️' },
  { name: '4-7-8 Breathing', duration: '00:20', icon: '🌬️' },
  { name: 'Diaphragm Breathing', duration: '00:30', icon: '🌬️' }
];

export default function ExerciseList() {
  const [, setLocation] = useLocation();
  const dayNumber = parseInt(new URLSearchParams(window.location.search).get('day') || '1');
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    // Generate exercises based on day
    const getExerciseCounts = (day: number) => {
      if (day <= 7) return { kegel: 2, breathing: 2, yoga: 3 };
      if (day <= 15) return { kegel: 3, breathing: 2, yoga: 3 };
      if (day <= 25) return { kegel: 4, breathing: 2, yoga: 4 };
      return { kegel: 3, breathing: 2, yoga: 3 };
    };

    const counts = getExerciseCounts(dayNumber);
    const exerciseList: Exercise[] = [];
    let id = 0;

    for (let i = 0; i < counts.kegel; i++) {
      const ex = kegelExercises[(dayNumber + i) % kegelExercises.length];
      exerciseList.push({ ...ex, id: `kegel-${id}`, type: 'kegel' });
      id++;
    }

    for (let i = 0; i < counts.breathing; i++) {
      const ex = breathingExercises[(dayNumber + i) % breathingExercises.length];
      exerciseList.push({ ...ex, id: `breathing-${id}`, type: 'breathing' });
      id++;
    }

    for (let i = 0; i < counts.yoga; i++) {
      const ex = yogaExercises[(dayNumber + i) % yogaExercises.length];
      exerciseList.push({ ...ex, id: `yoga-${id}`, type: 'yoga' });
      id++;
    }

    setExercises(exerciseList);
  }, [dayNumber]);

  const rounds = [
    exercises.filter((_, i) => i % 2 === 0),
    exercises.filter((_, i) => i % 2 === 1)
  ];

  return (
    <div className="w-full bg-white min-h-screen pb-20">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setLocation('/days')}
          className="p-2 hover:bg-gray-100 rounded-lg"
          data-testid="button-back"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Day {dayNumber}</h1>
      </div>

      <div className="p-4 space-y-6">
        {rounds.map((round, roundIdx) => (
          round.length > 0 && (
            <div key={roundIdx} className="space-y-3">
              <h2 className="text-sm font-bold text-blue-600 border-l-4 border-blue-600 pl-2">
                Round {roundIdx + 1}
              </h2>

              {round.map((exercise, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setLocation(`/exercise-player?day=${dayNumber}&exercise=${exercise.id}`)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white border border-gray-200 rounded-xl p-3 flex items-center gap-3 hover:border-blue-400 hover:bg-blue-50 transition-all"
                  data-testid={`card-exercise-${exercise.id}`}
                >
                  {/* LEFT: EXERCISE ICON */}
                  <div className="flex-shrink-0 w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center text-2xl">
                    {exercise.icon}
                  </div>

                  {/* MIDDLE: EXERCISE NAME */}
                  <div className="flex-1 text-left">
                    <p className="text-sm font-bold text-gray-800">{exercise.name}</p>
                    <p className="text-xs text-gray-500">{exercise.type}</p>
                  </div>

                  {/* RIGHT: DURATION */}
                  <div className="flex-shrink-0 text-right">
                    <p className="text-lg font-bold text-blue-600">{exercise.duration}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          )
        ))}
      </div>

      {/* START BUTTON */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <button
          onClick={() => setLocation(`/exercise-player?day=${dayNumber}&exercise=${exercises[0]?.id || 'kegel-0'}`)}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg text-lg transition-colors"
          data-testid="button-start-day"
        >
          START EXERCISES ({exercises.length} total)
        </button>
      </div>
    </div>
  );
}
