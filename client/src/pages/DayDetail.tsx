import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

interface ExerciseItem {
  name: string;
  sanskritName?: string;
  duration: string;
  type: 'kegel' | 'breathing' | 'yoga';
}

interface ExerciseRound {
  round: number;
  exercises: ExerciseItem[];
}

interface FoodItem {
  name: string;
  emoji: string;
  imageUrl: string;
  benefit: string;
}

interface DayPlan {
  dayNumber: number;
  phase: string;
  exerciseRounds?: ExerciseRound[];
  foods?: FoodItem[];
  affirmation: string;
  progressReason: string;
}

const exerciseTypeIcons: { [key: string]: string } = {
  'kegel': '💜',
  'breathing': '🌬️',
  'yoga': '🧘'
};

const foodDatabase: { [key: string]: FoodItem[] } = {
  'nitric_oxide': [
    { name: 'Beets', emoji: '🍓', imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200', benefit: 'Improves blood flow' },
    { name: 'Spinach', emoji: '🥬', imageUrl: 'https://images.unsplash.com/photo-1511621776486-a01980e01a18?w=200', benefit: 'Rich in nitric oxide' },
    { name: 'Pomegranate', emoji: '🍎', imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd5a0d7?w=200', benefit: 'Boosts circulation' }
  ],
  'zinc': [
    { name: 'Oysters', emoji: '🦪', imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=200', benefit: 'High in zinc' },
    { name: 'Pumpkin Seeds', emoji: '🎃', imageUrl: 'https://images.unsplash.com/photo-1585644156929-51fa2e7b2d25?w=200', benefit: 'Testosterone boost' },
    { name: 'Beef', emoji: '🥩', imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200', benefit: 'Protein & zinc' }
  ],
  'magnesium': [
    { name: 'Dark Leafy Greens', emoji: '🥗', imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=200', benefit: 'Relaxation' },
    { name: 'Almonds', emoji: '🌰', imageUrl: 'https://images.unsplash.com/photo-1585518419759-ce22f2ac9ca9?w=200', benefit: 'Stress relief' }
  ],
  'arginine': [
    { name: 'Nuts', emoji: '🥜', imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=200', benefit: 'Blood flow' },
    { name: 'Seeds', emoji: '🌾', imageUrl: 'https://images.unsplash.com/photo-1599599810620-f5e5b5e9d4f0?w=200', benefit: 'Energy' },
    { name: 'Chicken', emoji: '🍗', imageUrl: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=200', benefit: 'Lean protein' }
  ]
};

const yogaExercises = [
  { name: "Celebate's Pose", sanskritName: 'BRAHMA CHARYASANA', duration: '00:30' },
  { name: 'Head-to-Knee Forward Bend', sanskritName: 'JANU SIRSASANA', duration: '00:30' },
  { name: 'Kapalbhati Pranayama', sanskritName: 'KAPALBHATI PRANAYAMA', duration: '00:30' },
  { name: 'Thunderbolt Pose', sanskritName: 'VAJRASANA', duration: '00:40' },
  { name: 'Hero Pose', sanskritName: 'VIRASANA', duration: '00:40' }
];

const kegelExercises = [
  { name: 'Pelvic Floor Clench', duration: '00:30' },
  { name: 'Quick Pulses', duration: '00:30' },
  { name: 'Hold & Release', duration: '00:45' },
  { name: 'Progressive Holds', duration: '01:00' }
];

const breathingExercises = [
  { name: 'Box Breathing', duration: '00:20' },
  { name: '4-7-8 Breathing', duration: '00:20' },
  { name: 'Diaphragm Breathing', duration: '00:30' }
];

export default function DayDetail() {
  const [, setLocation] = useLocation();
  const [searchParams] = useState(new URLSearchParams(window.location.search));
  const dayNumber = parseInt(searchParams.get('day') || '1');
  
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const res = await fetch('/api/plan', { credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          setPlan(data);
        }
      } catch (error) {
        console.error("Error fetching plan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, []);

  const handleCompleteDay = async () => {
    setCompleting(true);
    try {
      const res = await fetch('/api/day/complete', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dayNumber })
      });

      if (res.ok) {
        toast.success('Day completed! 🎉');
        setTimeout(() => {
          setLocation('/plan');
        }, 500);
      } else {
        toast.error('Failed to mark day complete');
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error('Error completing day');
    } finally {
      setCompleting(false);
    }
  };

  if (loading) {
    return (
      <div className="w-full bg-white min-h-screen pb-24">
        <div className="text-gray-600 text-center py-12">🔄 Loading...</div>
      </div>
    );
  }

  const dayPlanData = plan?.dayPlan as DayPlan[];
  const currentDay = dayPlanData?.find(d => d.dayNumber === dayNumber);

  if (!currentDay) {
    return (
      <div className="w-full bg-white min-h-screen pb-24">
        <div className="text-gray-600 text-center py-12">Day not found</div>
      </div>
    );
  }

  // Generate fallback exercises if not in new format
  const getFallbackExercises = (): ExerciseRound[] => {
    if (currentDay.exerciseRounds && currentDay.exerciseRounds.length > 0) {
      return currentDay.exerciseRounds;
    }
    
    // Fallback generation based on day number
    const rounds: ExerciseRound[] = [];
    let round = 1;
    
    // Determine counts based on phase
    let kegelCount = 2, breathingCount = 2, yogaCount = 3;
    if (currentDay.dayNumber >= 8 && currentDay.dayNumber <= 15) {
      kegelCount = 3;
    } else if (currentDay.dayNumber >= 16 && currentDay.dayNumber <= 25) {
      kegelCount = 4; yogaCount = 4;
    }
    
    // Build rounds
    const allExercises: ExerciseItem[] = [];
    
    for (let i = 0; i < kegelCount; i++) {
      allExercises.push({
        ...kegelExercises[(dayNumber + i) % kegelExercises.length],
        type: 'kegel'
      });
    }
    
    for (let i = 0; i < breathingCount; i++) {
      allExercises.push({
        ...breathingExercises[(dayNumber + i) % breathingExercises.length],
        type: 'breathing'
      });
    }
    
    for (let i = 0; i < yogaCount; i++) {
      allExercises.push({
        ...yogaExercises[(dayNumber + i) % yogaExercises.length],
        type: 'yoga'
      });
    }
    
    // Distribute across rounds
    let r1: ExerciseItem[] = [];
    let r2: ExerciseItem[] = [];
    allExercises.forEach((ex, idx) => {
      if (idx % 2 === 0) r1.push(ex);
      else r2.push(ex);
    });
    
    if (r1.length > 0) rounds.push({ round: 1, exercises: r1 });
    if (r2.length > 0) rounds.push({ round: 2, exercises: r2 });
    
    return rounds;
  };

  const getFallbackFoods = (): FoodItem[] => {
    if (currentDay.foods && currentDay.foods.length > 0) {
      return currentDay.foods;
    }
    
    // Fallback based on phase
    if (currentDay.dayNumber <= 7) return foodDatabase['nitric_oxide'];
    if (currentDay.dayNumber <= 15) return foodDatabase['zinc'];
    if (currentDay.dayNumber <= 25) return foodDatabase['arginine'];
    return foodDatabase['magnesium'];
  };

  const exercises = getFallbackExercises();
  const foods = getFallbackFoods();

  return (
    <div className="w-full bg-white min-h-screen pb-24">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-gray-100 to-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setLocation('/plan')}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          data-testid="button-back"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Day {currentDay.dayNumber}</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* Exercises by Rounds */}
        <div className="space-y-4">
          {exercises.map((round, roundIdx) => (
            <motion.div
              key={roundIdx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: roundIdx * 0.1 }}
              className="space-y-3"
            >
              {round.exercises.length > 0 && (
                <h3 className="text-sm font-bold text-blue-600 px-2 border-l-4 border-blue-600">
                  Round {round.round}
                </h3>
              )}

              {round.exercises.map((exercise, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: roundIdx * 0.1 + idx * 0.05 }}
                  className="bg-gray-50 rounded-lg border border-gray-200 p-3 flex gap-3"
                >
                  {/* Exercise Icon/Placeholder */}
                  <div className="flex-shrink-0 w-16 h-16 rounded bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-2xl">
                    {exerciseTypeIcons[exercise.type]}
                  </div>

                  {/* Exercise Info */}
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-800 uppercase">
                      {exercise.name}
                      {exercise.sanskritName && (
                        <>
                          <br />
                          <span className="text-xs text-gray-600">({exercise.sanskritName})</span>
                        </>
                      )}
                    </h3>
                    <p className="text-sm font-bold text-blue-600 mt-1">{exercise.duration}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ))}
        </div>

        {/* Food Section */}
        {foods && foods.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 space-y-3"
          >
            <h2 className="text-sm font-bold text-gray-800 px-2">Food to eat today:</h2>
            
            <div className="space-y-3">
              {foods.map((food, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + idx * 0.05 }}
                  className="bg-gray-50 rounded-lg border border-gray-200 p-3 flex gap-3"
                >
                  {/* Food Image */}
                  <div className="flex-shrink-0 w-16 h-16 rounded bg-gray-200 flex items-center justify-center text-2xl overflow-hidden">
                    <img
                      src={food.imageUrl}
                      alt={food.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).parentElement!.textContent = food.emoji;
                      }}
                    />
                  </div>

                  {/* Food Info */}
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-gray-800">{food.name}</h3>
                    <p className="text-xs text-gray-600">{food.benefit}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* START Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={handleCompleteDay}
          disabled={completing}
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 text-white font-bold py-4 rounded-lg transition-all text-lg mt-6"
          data-testid="button-complete-day"
        >
          {completing ? 'Completing...' : 'START'}
        </motion.button>
      </div>
    </div>
  );
}
