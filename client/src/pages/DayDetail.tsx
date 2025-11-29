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
  imageUrl?: string;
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

const exerciseImages: { [key: string]: string } = {
  "pelvic floor clench": "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300",
  "quick pulses": "https://images.unsplash.com/photo-1552196881-acf0f2d3a1b6?w=300",
  "hold & release": "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=300",
  "progressive holds": "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=300",
  "advanced protocol": "https://images.unsplash.com/photo-1549060279-cb3cce0cbfab?w=300",
  "box breathing": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
  "4-7-8 breathing": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
  "diaphragm breathing": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
  "rhythmic breathing": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
  "deep ocean breath": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
  "celebate's pose": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
  "head-to-knee forward bend": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
  "kapalbhati pranayama": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
  "thunderbolt pose": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
  "hero pose": "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300",
};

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
      <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] min-h-screen pb-24">
        <div className="text-[#B0C4DE] text-center py-12">🔄 Loading...</div>
      </div>
    );
  }

  const dayPlanData = plan?.dayPlan as DayPlan[];
  const currentDay = dayPlanData?.find(d => d.dayNumber === dayNumber);

  if (!currentDay) {
    return (
      <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] min-h-screen pb-24">
        <div className="text-[#B0C4DE] text-center py-12">Day not found</div>
      </div>
    );
  }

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
        {/* Exercises organized by rounds */}
        {currentDay.exerciseRounds && currentDay.exerciseRounds.length > 0 && (
          <div className="space-y-4">
            {currentDay.exerciseRounds.map((round, roundIdx) => (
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
                    {/* Exercise Image */}
                    <div className="flex-shrink-0 w-16 h-16 rounded bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                      <img
                        src={exerciseImages[exercise.name.toLowerCase()] || "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=80"}
                        alt={exercise.name}
                        className="w-full h-full object-cover rounded"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          e.currentTarget.parentElement!.innerHTML = exerciseTypeIcons[exercise.type];
                        }}
                      />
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
        )}

        {/* Food Section */}
        {currentDay.foods && currentDay.foods.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-6 space-y-3"
          >
            <h2 className="text-sm font-bold text-gray-800 px-2">Food to eat today:</h2>
            
            <div className="space-y-3">
              {currentDay.foods.map((food, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + idx * 0.05 }}
                  className="bg-gray-50 rounded-lg border border-gray-200 p-3 flex gap-3"
                >
                  {/* Food Image */}
                  <div className="flex-shrink-0 w-16 h-16 rounded bg-gray-100">
                    <img
                      src={food.imageUrl}
                      alt={food.name}
                      className="w-full h-full object-cover rounded"
                      onError={(e) => {
                        e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22 viewBox=%220 0 64 64%22%3E%3Crect fill=%22%23E5E7EB%22 width=%2264%22 height=%2264%22/%3E%3Ctext x=%2232%22 y=%2240%22 font-size=%2232%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22%3E' + encodeURIComponent(food.emoji) + '%3C/text%3E%3C/svg%3E';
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
