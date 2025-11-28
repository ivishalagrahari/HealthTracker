import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, CheckCircle2, Zap, Heart, Brain, Wind } from 'lucide-react';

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
}

interface PlanDisplayProps {
  currentDay: number;
}

export function PlanDisplay({ currentDay }: PlanDisplayProps) {
  const [plan, setPlan] = useState<any>(null);
  const [todayPlan, setTodayPlan] = useState<DayPlan | null>(null);
  const [selectedDay, setSelectedDay] = useState(currentDay);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const res = await fetch('/api/plan', { credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          setPlan(data);
          
          if (data?.dayPlan && Array.isArray(data.dayPlan)) {
            const today = data.dayPlan.find((d: DayPlan) => d.dayNumber === currentDay);
            setTodayPlan(today || data.dayPlan[0]);
          }
        }
      } catch (error) {
        console.error("Error fetching plan:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, [currentDay]);

  if (loading) {
    return <div className="text-[#B0C4DE] text-center py-12">🔄 Loading your personalized plan...</div>;
  }

  if (!plan) {
    const handleGeneratePlan = async () => {
      try {
        await fetch('/api/plan/generate', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' }
        });
        // Reload page after generation
        window.location.reload();
      } catch (error) {
        console.error("Error generating plan:", error);
      }
    };

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative rounded-3xl bg-gradient-to-br from-[#F2B43B]/20 to-[#F2B43B]/5 border border-[#F2B43B]/40 p-8 text-center"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="text-5xl">✨</div>
          <h3 className="text-2xl font-bold text-white">Ready to Transform Your Health?</h3>
          <p className="text-[#B0C4DE] mb-6 max-w-md">Your personalized 30-day plan is waiting to be generated based on your assessment answers. Click below to create your customized routine.</p>
          <button
            onClick={handleGeneratePlan}
            className="bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold px-8 py-3 rounded-full transition-all"
            data-testid="button-generate-plan"
          >
            Generate My Personalized Plan
          </button>
        </div>
      </motion.div>
    );
  }

  const dayPlanData = plan.dayPlan as DayPlan[];
  const displayPlan = dayPlanData?.find((d: DayPlan) => d.dayNumber === selectedDay) || dayPlanData?.[0];

  if (!displayPlan) return null;

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case 'foundation': return { bg: 'from-blue-500/20 to-blue-500/5', border: 'border-blue-500/40', text: 'text-blue-300' };
      case 'strengthening': return { bg: 'from-violet-500/20 to-violet-500/5', border: 'border-violet-500/40', text: 'text-violet-300' };
      case 'performance': return { bg: 'from-cyan-500/20 to-cyan-500/5', border: 'border-cyan-500/40', text: 'text-cyan-300' };
      case 'stabilization': return { bg: 'from-emerald-500/20 to-emerald-500/5', border: 'border-emerald-500/40', text: 'text-emerald-300' };
      default: return { bg: 'from-[#F2B43B]/20 to-[#F2B43B]/5', border: 'border-[#F2B43B]/40', text: 'text-[#F2B43B]' };
    }
  };

  const colors = getPhaseColor(displayPlan.phase);
  const phaseLabel = {
    foundation: 'Foundation (Days 1-7)',
    strengthening: 'Strengthening (Days 8-15)',
    performance: 'Performance (Days 16-25)',
    stabilization: 'Stabilization (Days 26-30)',
    'full-30-day': 'Your 30-Day Plan'
  }[displayPlan.phase] || 'Day ' + displayPlan.dayNumber;

  return (
    <div className="space-y-8">
      {/* TODAY'S FOCUS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative rounded-3xl bg-gradient-to-br ${colors.bg} border ${colors.border} p-8 overflow-hidden`}
      >
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br opacity-10 rounded-full blur-3xl" />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className={`px-4 py-2 rounded-full text-xs font-bold ${colors.text} bg-black/30`}>
              {phaseLabel}
            </div>
            <span className="text-sm text-[#88A0BB] font-semibold">DAY {displayPlan.dayNumber}</span>
          </div>

          <h2 className="text-3xl font-bold text-white mb-2">{displayPlan.affirmation}</h2>
          <p className="text-[#B0C4DE] mb-8">{displayPlan.progressReason}</p>

          {/* Daily Schedule */}
          <div className="space-y-4">
            <div className="flex items-start gap-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">🌅</span>
              </div>
              <div>
                <h4 className="font-bold text-white">Morning Routine</h4>
                <p className="text-[#B0C4DE] text-sm">{displayPlan.morning}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-[#1A66FF]/20 flex items-center justify-center flex-shrink-0">
                <Zap size={18} className="text-[#1A66FF]" />
              </div>
              <div>
                <h4 className="font-bold text-white">Main Exercise</h4>
                <p className="text-[#B0C4DE] text-sm">{displayPlan.mainExercise}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <Heart size={18} className="text-purple-400" />
              </div>
              <div>
                <h4 className="font-bold text-white">Pelvic Floor Training</h4>
                <p className="text-[#B0C4DE] text-sm">{displayPlan.pelvicFloorTraining}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <Wind size={18} className="text-cyan-400" />
              </div>
              <div>
                <h4 className="font-bold text-white">Breathing & Mind</h4>
                <p className="text-[#B0C4DE] text-sm">{displayPlan.breathing}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">🎯</span>
              </div>
              <div>
                <h4 className="font-bold text-white">Daily Task</h4>
                <p className="text-[#B0C4DE] text-sm">{displayPlan.dailyTask}</p>
              </div>
            </div>

            <div className="flex items-start gap-4 pb-4 border-b border-white/10">
              <div className="w-10 h-10 rounded-full bg-green-600/20 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">🥗</span>
              </div>
              <div>
                <h4 className="font-bold text-white">Nutrition</h4>
                <p className="text-[#B0C4DE] text-sm">{displayPlan.nutrition}</p>
                <p className="text-[#88A0BB] text-xs mt-2">Avoid: {displayPlan.foodToAvoid}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">🌙</span>
              </div>
              <div>
                <h4 className="font-bold text-white">Evening Routine</h4>
                <p className="text-[#B0C4DE] text-sm">{displayPlan.evening}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 30-DAY TIMELINE */}
      <div>
        <h3 className="text-xl font-bold text-white mb-6">Your 30-Day Journey</h3>
        <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
          {dayPlanData?.map((day: DayPlan) => (
            <motion.button
              key={day.dayNumber}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedDay(day.dayNumber)}
              className={`aspect-square rounded-lg font-bold text-sm transition-all flex items-center justify-center ${
                selectedDay === day.dayNumber
                  ? 'bg-gradient-to-br from-[#F2B43B] to-[#FFC857] text-[#0A1A2F] scale-110 shadow-lg shadow-[#F2B43B]/40'
                  : day.dayNumber <= currentDay
                  ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/50'
                  : 'bg-white/10 text-[#B0C4DE] border border-white/20 hover:border-[#F2B43B]/50'
              }`}
              data-testid={`day-selector-${day.dayNumber}`}
            >
              {day.dayNumber <= currentDay ? '✓' : day.dayNumber}
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
