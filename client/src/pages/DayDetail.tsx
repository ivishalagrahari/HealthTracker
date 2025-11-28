import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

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

const exerciseImages: { [key: string]: string } = {
  'kegel': '🧘‍♂️',
  'pelvic': '💜',
  'yoga': '🧘',
  'breathing': '🌬️',
  'meditation': '🧘‍♀️',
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

  const exerciseSections = [
    {
      title: 'Kegel Exercise',
      icon: '💜',
      description: currentDay.mainExercise,
      details: currentDay.pelvicFloorTraining,
      duration: '30 mins',
      color: 'from-purple-500/20 to-purple-500/5',
      borderColor: 'border-purple-500/40'
    },
    {
      title: 'Yoga',
      icon: '🧘',
      description: currentDay.breathing,
      details: currentDay.morning,
      duration: '20 mins',
      color: 'from-blue-500/20 to-blue-500/5',
      borderColor: 'border-blue-500/40'
    },
    {
      title: 'Breathing Exercise',
      icon: '🌬️',
      description: currentDay.breathing,
      details: currentDay.dailyTask,
      duration: '10 mins',
      color: 'from-cyan-500/20 to-cyan-500/5',
      borderColor: 'border-cyan-500/40'
    },
    {
      title: 'What to Eat',
      icon: '🥗',
      description: currentDay.nutrition,
      details: `❌ Avoid: ${currentDay.foodToAvoid}`,
      duration: 'All day',
      color: 'from-green-500/20 to-green-500/5',
      borderColor: 'border-green-500/40'
    }
  ];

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
        {/* Phase & Affirmation */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-[#F2B43B]/15 to-[#1A66FF]/10 rounded-2xl border border-[#F2B43B]/30 p-4"
        >
          <p className="text-sm text-[#88A0BB] mb-2">Phase: <span className="text-[#F2B43B] font-semibold">{currentDay.phase.toUpperCase()}</span></p>
          <p className="text-lg font-bold text-[#F2B43B]">✨ {currentDay.affirmation}</p>
        </motion.div>

        {/* Exercise Sections */}
        {exerciseSections.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`bg-gradient-to-br ${section.color} rounded-2xl border ${section.borderColor} overflow-hidden`}
          >
            {/* Section Header with Icon */}
            <div className="p-4 flex items-start gap-3">
              <div className="text-4xl">{section.icon}</div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">{section.title}</h3>
                <p className="text-sm text-[#88A0BB] mt-1">{section.duration}</p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10" />

            {/* Section Content */}
            <div className="p-4 space-y-3">
              <div>
                <p className="text-sm text-[#B0C4DE] leading-relaxed">{section.description}</p>
              </div>

              {section.details && (
                <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                  <p className="text-xs text-[#B0C4DE]">{section.details}</p>
                </div>
              )}

              <button
                className="w-full bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] hover:from-[#2575FF] hover:to-[#1559B0] text-white font-semibold py-2 px-4 rounded-lg transition-all mt-2"
                data-testid={`button-start-${section.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                Start {section.title}
              </button>
            </div>
          </motion.div>
        ))}

        {/* Why This Helps */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl border border-white/20 p-4"
        >
          <h4 className="text-sm font-bold text-[#F2B43B] mb-2">📖 Why This Helps</h4>
          <p className="text-sm text-[#B0C4DE] leading-relaxed">{currentDay.progressReason}</p>
        </motion.div>

        {/* Complete Day Button */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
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
