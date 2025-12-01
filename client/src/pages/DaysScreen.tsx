import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, Home, Check, Lock, Target, LockIcon } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';

export default function DaysScreen() {
  const { isSubscribed } = useApp();
  const [, setLocation] = useLocation();
  const [currentDay, setCurrentDay] = useState(1);
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/user/current-day', { credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          setCurrentDay(data.currentDay);
          setCompletedDays(data.completedDays || []);
        }
      } catch (error) {
        console.error('Error fetching current day:', error);
      }
    };
    fetchData();
  }, []);

  const getStatus = (day: number) => {
    if (completedDays.includes(day)) return 'completed';
    if (day < currentDay) return 'available';
    if (day === currentDay) return 'current';
    return 'locked';
  };

  const getPhaseInfo = (day: number) => {
    if (day <= 7) return { name: 'Foundation', color: 'text-emerald-600' };
    if (day <= 15) return { name: 'Strengthen', color: 'text-[#2962ff]' };
    if (day <= 25) return { name: 'Performance', color: 'text-purple-600' };
    return { name: 'Stabilize', color: 'text-amber-600' };
  };

  if (!isSubscribed) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mb-6">
          <LockIcon size={40} className="text-amber-600" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">30-Day Plan Locked</h1>
        <p className="text-gray-600 text-center mb-8 max-w-sm">
          The personalized 30-day workout program is exclusive to PrimeMen Pro members.
        </p>
        <Button
          onClick={() => setLocation('/subscription')}
          className="w-full max-w-sm bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] hover:from-[#0E4B91] hover:to-[#0A1A2F] text-white font-bold py-4 rounded-xl mb-4"
        >
          Upgrade to Pro
        </Button>
        <Button
          onClick={() => setLocation('/dashboard')}
          className="w-full max-w-sm bg-white border-2 border-gray-200 text-gray-700 font-bold py-4 rounded-xl hover:border-gray-300"
        >
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F]">
      {/* Clean Header */}
      <div className="sticky top-0 z-50 bg-gradient-to-b from-[#0A1A2F] to-transparent backdrop-blur-sm border-b border-white/10">
        <div className="px-5 py-4 flex items-center gap-4">
          <motion.button
            onClick={() => setLocation('/plan')}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            data-testid="button-back-plan"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </motion.button>
          <div className="flex-1 text-center">
            <h1 className="text-xl font-semibold text-white tracking-tight">30-Day Program</h1>
            <p className="text-sm text-[#B0C4DE] font-medium">Day {currentDay} of 30</p>
          </div>
          <motion.button
            onClick={() => setLocation('/dashboard')}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            data-testid="button-home-nav"
          >
            <Home className="w-5 h-5 text-white" />
          </motion.button>
        </div>
      </div>

      {/* Phase Indicator */}
      <div className="px-5 py-4 border-b border-white/10">
        <div className="flex justify-between text-center">
          {[
            { range: '1-7', name: 'Foundation', active: currentDay <= 7 },
            { range: '8-15', name: 'Strengthen', active: currentDay > 7 && currentDay <= 15 },
            { range: '16-25', name: 'Performance', active: currentDay > 15 && currentDay <= 25 },
            { range: '26-30', name: 'Stabilize', active: currentDay > 25 },
          ].map((phase, idx) => (
            <div key={phase.range} className="flex-1">
              <div className={`text-xs font-semibold ${phase.active ? 'text-[#F2B43B]' : 'text-white/40'}`}>
                {phase.name}
              </div>
              <div className={`text-[10px] mt-0.5 ${phase.active ? 'text-[#B0C4DE]' : 'text-white/30'}`}>
                Day {phase.range}
              </div>
              <div className={`mt-2 h-1 rounded-full mx-2 ${phase.active ? 'bg-[#F2B43B]' : 'bg-white/20'}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Days Grid */}
      <div className="px-5 py-6 pb-32">
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-3">
          {Array.from({ length: 30 }).map((_, index) => {
            const day = index + 1;
            const status = getStatus(day);
            const isLocked = status === 'locked';
            const isCompleted = status === 'completed';
            const isCurrent = status === 'current';

            return (
              <motion.button
                key={day}
                onClick={() => !isLocked && setLocation(`/exercise-list?day=${day}`)}
                disabled={isLocked}
                whileHover={{ scale: isLocked ? 1 : 1.08, y: isLocked ? 0 : -4 }}
                whileTap={{ scale: isLocked ? 1 : 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.02, duration: 0.3 }}
                className={`
                  relative aspect-square rounded-2xl flex flex-col items-center justify-center transition-all duration-300
                  ${isLocked 
                    ? 'bg-gray-50 text-gray-300' 
                    : isCompleted
                    ? 'bg-emerald-50 text-emerald-600 shadow-md shadow-emerald-100'
                    : isCurrent
                    ? 'bg-[#2962ff] text-white shadow-xl shadow-blue-500/30'
                    : 'bg-white text-gray-700 shadow-md shadow-gray-100 hover:shadow-lg hover:shadow-gray-200'
                  }
                `}
                data-testid={`button-day-${day}`}
              >
                {/* Status Icon */}
                <div className="mb-0.5">
                  {isCompleted ? (
                    <Check className="w-4 h-4" strokeWidth={3} />
                  ) : isCurrent ? (
                    <Target className="w-4 h-4" />
                  ) : isLocked ? (
                    <Lock className="w-3 h-3" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                  )}
                </div>
                
                {/* Day Number */}
                <span className={`text-sm font-bold ${isCurrent ? 'text-white' : ''}`}>
                  {day}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Progress Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.4 }}
          className="mt-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-5 border border-gray-100"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase">Your Progress</h3>
            <span className="text-sm font-bold text-[#2962ff]">{completedDays.length}/30 days</span>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#2962ff] to-[#448aff] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(completedDays.length / 30) * 100}%` }}
              transition={{ duration: 1, delay: 0.8 }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-3 text-center">
            {completedDays.length === 0 
              ? "Start your journey today!" 
              : completedDays.length < 10 
              ? "Great start! Keep going!" 
              : completedDays.length < 20 
              ? "You're making amazing progress!" 
              : "Almost there! Stay strong!"}
          </p>
        </motion.div>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-100 p-5 pb-8">
        <motion.button
          onClick={() => setLocation(`/exercise-list?day=${currentDay}`)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-[#2962ff] hover:bg-[#1e4bd8] text-white font-semibold py-4 rounded-full text-base tracking-wide transition-all shadow-xl shadow-blue-500/25"
          data-testid="button-continue-workout"
        >
          CONTINUE DAY {currentDay}
        </motion.button>
      </div>
    </div>
  );
}
