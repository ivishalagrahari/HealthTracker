import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

interface Exercise {
  type: 'kegel' | 'breathing' | 'yoga';
  count: number;
  duration: string;
  description: string;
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
  morning: string;
  mainExercise: string;
  pelvicFloorTraining: string;
  breathing: string;
  dailyTask: string;
  nutrition: string;
  foodToAvoid: string;
  evening: string;
  affirmation: string;
  progressReason: string;
  exercises?: Exercise[];
  foods?: FoodItem[];
}

const exerciseIcons: { [key: string]: string } = {
  'kegel': '💜',
  'breathing': '🌬️',
  'yoga': '🧘'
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
    <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] min-h-screen pb-24">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-gradient-to-b from-[#0A1A2F] to-[#0D2847]/50 backdrop-blur-sm border-b border-white/10 px-4 py-4 flex items-center gap-3">
        <button
          onClick={() => setLocation('/plan')}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
          data-testid="button-back"
        >
          <ChevronLeft className="w-6 h-6 text-[#F2B43B]" />
        </button>
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="text-2xl flex-shrink-0">🍌</div>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-white truncate">Day {currentDay.dayNumber}</h1>
            <p className="text-xs text-[#F2B43B] font-semibold">{currentDay.phase.toUpperCase()}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Affirmation Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#F2B43B]/15 to-[#1A66FF]/10 rounded-2xl border border-[#F2B43B]/30 p-4"
        >
          <p className="text-lg font-bold text-[#F2B43B]">✨ {currentDay.affirmation}</p>
        </motion.div>

        {/* Exercises Section */}
        {currentDay.exercises && currentDay.exercises.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-3"
          >
            <h2 className="text-lg font-bold text-white px-2">💪 Today's Exercises</h2>
            
            <div className="grid gap-3">
              {currentDay.exercises.map((exercise, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + idx * 0.05 }}
                  className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl border border-white/20 p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-3xl">{exerciseIcons[exercise.type]}</div>
                    <div className="flex-1">
                      <h3 className="text-base font-bold text-white capitalize">{exercise.type} Exercises</h3>
                      <p className="text-sm text-[#88A0BB]">{exercise.description}</p>
                      <div className="flex gap-4 mt-2">
                        <span className="text-xs font-semibold text-[#F2B43B]">📊 {exercise.count} sets</span>
                        <span className="text-xs font-semibold text-[#1A66FF]">⏱️ {exercise.duration}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Food Section */}
        {currentDay.foods && currentDay.foods.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-3"
          >
            <h2 className="text-lg font-bold text-white px-2">🥗 Food to Eat Today</h2>
            
            <div className="grid grid-cols-1 gap-3">
              {currentDay.foods.map((food, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 + idx * 0.05 }}
                  className="bg-gradient-to-r from-green-500/10 to-emerald-500/5 rounded-xl border border-green-500/20 overflow-hidden"
                >
                  <div className="flex gap-3 p-3">
                    {/* Food Image */}
                    <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden bg-white/10 border border-white/20">
                      <img
                        src={food.imageUrl}
                        alt={food.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2280%22 height=%2280%22 viewBox=%220 0 80 80%22%3E%3Crect fill=%22%231A66FF%22 width=%2280%22 height=%2280%22/%3E%3Ctext x=%2240%22 y=%2245%22 font-size=%2240%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22%3E' + encodeURIComponent(food.emoji) + '%3C/text%3E%3C/svg%3E';
                        }}
                      />
                    </div>
                    
                    {/* Food Info */}
                    <div className="flex-1 flex flex-col justify-center">
                      <h3 className="text-sm font-bold text-white">{food.name}</h3>
                      <p className="text-xs text-[#88A0BB]">{food.benefit}</p>
                      <div className="mt-2 inline-flex bg-green-500/20 rounded-full px-2 py-1 w-fit">
                        <span className="text-xs font-semibold text-green-300">{food.emoji}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Daily Guidance */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-2xl border border-blue-500/20 p-4"
        >
          <h4 className="text-sm font-bold text-[#1A66FF] mb-2">📅 Today's Routine</h4>
          <div className="space-y-2 text-xs text-[#B0C4DE]">
            <p><span className="text-[#F2B43B] font-semibold">🌅 Morning:</span> {currentDay.morning}</p>
            <p><span className="text-[#F2B43B] font-semibold">⚡ Main:</span> {currentDay.mainExercise}</p>
            <p><span className="text-[#F2B43B] font-semibold">🌙 Evening:</span> {currentDay.evening}</p>
          </div>
        </motion.div>

        {/* Why This Helps */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 p-4"
        >
          <h4 className="text-sm font-bold text-[#F2B43B] mb-2">📖 Why This Helps</h4>
          <p className="text-sm text-[#B0C4DE] leading-relaxed">{currentDay.progressReason}</p>
        </motion.div>

        {/* Complete Day Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          onClick={handleCompleteDay}
          disabled={completing}
          className="w-full bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] disabled:opacity-50 text-[#0A1A2F] font-bold py-3 rounded-xl transition-all"
          data-testid="button-complete-day"
        >
          {completing ? 'Completing...' : 'Mark Day Complete ✓'}
        </motion.button>
      </div>
    </div>
  );
}
