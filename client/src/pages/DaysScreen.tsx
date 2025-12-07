import { useLocation } from 'wouter';
import { useState, useEffect } from 'react';
import { ChevronLeft, Home, Check, Lock, Target, LockIcon, Sparkles } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';

const FREE_TRIAL_DAYS = 3;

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
    if (!isSubscribed && day > FREE_TRIAL_DAYS) return 'premium';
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Clean Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 py-3 flex items-center gap-4">
          <button
            onClick={() => setLocation('/plan')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            data-testid="button-back-plan"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <div className="flex-1 text-center">
            <h1 className="text-xl font-bold text-gray-900">30-Day Program</h1>
            <p className="text-sm text-gray-500">Day {currentDay} of 30</p>
          </div>
          <button
            onClick={() => setLocation('/dashboard')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            data-testid="button-home-nav"
          >
            <Home className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Phase Indicator */}
      <div className="px-4 py-4 bg-white border-b border-gray-100">
        <div className="flex justify-between text-center">
          {[
            { range: '1-7', name: 'Foundation', active: currentDay <= 7 },
            { range: '8-15', name: 'Strengthen', active: currentDay > 7 && currentDay <= 15 },
            { range: '16-25', name: 'Performance', active: currentDay > 15 && currentDay <= 25 },
            { range: '26-30', name: 'Stabilize', active: currentDay > 25 },
          ].map((phase, idx) => (
            <div key={phase.range} className="flex-1">
              <div className={`text-xs font-semibold ${phase.active ? 'text-blue-600' : 'text-gray-400'}`}>
                {phase.name}
              </div>
              <div className={`text-[10px] mt-0.5 ${phase.active ? 'text-gray-600' : 'text-gray-400'}`}>
                Day {phase.range}
              </div>
              <div className={`mt-2 h-1 rounded-full mx-2 ${phase.active ? 'bg-blue-500' : 'bg-gray-200'}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Free Trial Banner */}
      {!isSubscribed && (
        <div className="mx-4 mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-amber-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-gray-900 text-sm font-medium">Free Trial: Days 1-{FREE_TRIAL_DAYS} Unlocked</p>
              <p className="text-gray-600 text-xs mt-0.5">Upgrade to Pro for full 30-day access</p>
            </div>
            <Button
              onClick={() => setLocation('/subscription')}
              className="bg-amber-500 hover:bg-amber-600 text-white text-xs px-3 py-1.5 h-auto rounded-lg font-medium"
              data-testid="button-upgrade-banner"
            >
              Upgrade
            </Button>
          </div>
        </div>
      )}

      {/* Days Grid */}
      <div className="px-5 py-6 pb-32">
        <div className="grid grid-cols-5 sm:grid-cols-6 md:grid-cols-10 gap-3">
          {Array.from({ length: 30 }).map((_, index) => {
            const day = index + 1;
            const status = getStatus(day);
            const isLocked = status === 'locked';
            const isPremium = status === 'premium';
            const isCompleted = status === 'completed';
            const isCurrent = status === 'current';
            const isDisabled = isLocked || isPremium;

            return (
              <button
                key={day}
                onClick={() => {
                  if (isPremium) {
                    setLocation('/subscription');
                  } else if (!isLocked) {
                    setLocation(`/exercise-list?day=${day}`);
                  }
                }}
                disabled={isLocked}
                className={`
                  relative aspect-square rounded-2xl flex flex-col items-center justify-center transition-all duration-300
                  ${isPremium
                    ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-amber-400'
                    : isLocked 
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
                  ) : isPremium ? (
                    <Sparkles className="w-3 h-3" />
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
              </button>
            );
          })}
        </div>

        {/* Progress Card */}
        <div className="mt-6 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold tracking-widest text-gray-500 uppercase">Your Progress</h3>
            <span className="text-sm font-bold text-blue-600">{completedDays.length}/30 days</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full"
              style={{ width: `${(completedDays.length / 30) * 100}%` }}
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
        </div>
      </div>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 p-4 pb-6">
        {!isSubscribed && currentDay > FREE_TRIAL_DAYS ? (
          <button
            onClick={() => setLocation('/subscription')}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-xl text-base transition-all shadow-lg flex items-center justify-center gap-2"
            data-testid="button-upgrade-cta"
          >
            <Sparkles className="w-5 h-5" />
            UPGRADE FOR FULL ACCESS
          </button>
        ) : (
          <button
            onClick={() => setLocation(`/exercise-list?day=${Math.min(currentDay, isSubscribed ? 30 : FREE_TRIAL_DAYS)}`)}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl text-base transition-all shadow-lg"
            data-testid="button-continue-workout"
          >
            CONTINUE DAY {Math.min(currentDay, isSubscribed ? 30 : FREE_TRIAL_DAYS)}
          </button>
        )}
      </div>
    </div>
  );
}
