import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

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
  const [, setLocation] = useLocation();
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [expandedDay, setExpandedDay] = useState<number | null>(currentDay);
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const res = await fetch('/api/plan', { credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          setPlan(data);
        }
        
        const dayRes = await fetch('/api/user/current-day', { credentials: 'include' });
        if (dayRes.ok) {
          const dayData = await dayRes.json();
          setCompletedDays(dayData?.completedDays || []);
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
    return <div className="text-[#B0C4DE] text-center py-12">🔄 Loading your plan...</div>;
  }

  if (!plan) {
    const handleGeneratePlan = async () => {
      try {
        await fetch('/api/plan/generate', {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' }
        });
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
          <h3 className="text-2xl font-bold text-white">Ready to Start Your 30-Day Plan?</h3>
          <p className="text-[#B0C4DE] mb-6 max-w-md">Generate your personalized routine based on your assessment.</p>
          <button
            onClick={handleGeneratePlan}
            className="bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold px-8 py-3 rounded-full"
            data-testid="button-generate-plan"
          >
            Generate My Plan
          </button>
        </div>
      </motion.div>
    );
  }

  const dayPlanData = plan.dayPlan as DayPlan[];
  
  // Group days into weeks
  const weeks = [];
  for (let w = 0; w < 4; w++) {
    weeks.push(dayPlanData.slice(w * 7, (w + 1) * 7));
  }

  return (
    <div className="space-y-6">
      {weeks.map((week, weekIndex) => (
        <div key={weekIndex}>
          <h3 className="text-lg font-bold text-white mb-4">Week {weekIndex + 1}</h3>
          <div className="space-y-3">
            {week.map((day: DayPlan) => (
              <motion.div
                key={day.dayNumber}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setLocation(`/day?day=${day.dayNumber}`)}
                className={`rounded-2xl border cursor-pointer transition-all ${
                  expandedDay === day.dayNumber
                    ? 'bg-gradient-to-br from-[#F2B43B]/20 to-[#1A66FF]/10 border-[#F2B43B]/60'
                    : 'bg-gradient-to-br from-white/5 to-white/5 border-white/20 hover:border-[#F2B43B]/40'
                }`}
              >
                {/* Day Header */}
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                      completedDays.includes(day.dayNumber)
                        ? 'bg-emerald-500/40 text-emerald-300'
                        : day.dayNumber === currentDay
                        ? 'bg-[#F2B43B]/30 text-[#F2B43B]'
                        : 'bg-white/10 text-[#B0C4DE]'
                    }`}>
                      {completedDays.includes(day.dayNumber) ? '✓' : day.dayNumber}
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Day {day.dayNumber}</h4>
                      <p className="text-xs text-[#88A0BB]">{day.affirmation.substring(0, 40)}...</p>
                    </div>
                  </div>
                  <ChevronDown className="text-[#B0C4DE]" />
                </div>

                {/* Preview Hint */}
                {expandedDay === day.dayNumber && (
                  <div className="px-4 pb-4 border-t border-white/10 pt-4">
                    <p className="text-xs text-[#88A0BB] italic">Click to view full day detail →</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
