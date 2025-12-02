import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft, Play, Lock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlanDisplay } from '@/components/PlanDisplay';
import { useApp } from '@/lib/app-context';

const FREE_TRIAL_DAYS = 3;

export default function PlanPage() {
  const { isSubscribed } = useApp();
  const [, setLocation] = useLocation();
  const [currentDay, setCurrentDay] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dayRes = await fetch('/api/user/current-day', { credentials: 'include' });
        if (dayRes.ok) {
          const data = await dayRes.json();
          setCurrentDay(Math.min(30, Math.max(1, data?.currentDay || 1)));
        }
      } catch (error) {
        console.error("Error fetching current day:", error);
      }
    };
    
    fetchData();
    
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] min-h-screen pb-24">
      {/* HEADER */}
      <div className="sticky top-0 z-20 bg-gradient-to-b from-[#0A1A2F] to-transparent backdrop-blur-sm border-b border-white/10 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setLocation('/dashboard')}
              className="text-[#B0C4DE] hover:text-white hover:bg-white/10"
            >
              <ChevronLeft size={24} />
            </Button>
            <div className="flex items-center gap-2">
              <div className="text-2xl">🍌</div>
              <div>
                <h1 className="text-xl font-bold text-white">Your 30-Day Plan</h1>
                <p className="text-xs text-[#F2B43B] font-semibold">Personalized routine</p>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-[#F2B43B]">{30 - currentDay + 1} days</p>
            <p className="text-xs text-[#88A0BB]">remaining</p>
          </div>
        </div>
      </div>

      {/* FREE TRIAL BANNER */}
      {!isSubscribed && (
        <div className="mx-6 mt-6 p-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30">
          <div className="flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-amber-400 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="font-bold text-white text-sm">Free Trial Active</h3>
              <p className="text-amber-200/80 text-xs mt-0.5">
                Days 1-{FREE_TRIAL_DAYS} unlocked • Upgrade for full access
              </p>
            </div>
            <Button
              onClick={() => setLocation('/subscription')}
              className="bg-amber-500 hover:bg-amber-600 text-white text-xs px-3 py-1.5 h-auto rounded-lg font-medium"
              data-testid="button-upgrade-plan"
            >
              Upgrade
            </Button>
          </div>
        </div>
      )}

      {/* START WORKOUT BUTTON - Visible for all users */}
      <div className="px-6 pt-6 pb-4">
        <button
          onClick={() => setLocation('/days')}
          className="w-full bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] hover:from-[#0E4B91] hover:to-[#0A1A2F] text-white font-bold py-5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-3"
          data-testid="button-start-workout-plan"
        >
          <Play size={24} fill="white" />
          <span className="text-lg">{isSubscribed ? 'START YOUR 30-DAY WORKOUT' : 'TRY FREE EXERCISES'}</span>
        </button>
      </div>

      {/* PLAN CONTENT - Only visible for subscribers */}
      {isSubscribed && (
        <div className="px-6 pt-2">
          <PlanDisplay currentDay={currentDay} />
        </div>
      )}
      
      {/* Limited Preview for Free Users */}
      {!isSubscribed && (
        <div className="px-6 pt-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-5">
            <h3 className="text-white font-bold text-lg mb-3">What You'll Get</h3>
            <div className="space-y-3">
              {[
                { phase: 'Foundation', days: '1-7', desc: 'Build awareness & basic strength' },
                { phase: 'Strengthen', days: '8-15', desc: 'Progressive training routines' },
                { phase: 'Performance', days: '16-25', desc: 'Advanced techniques & endurance' },
                { phase: 'Stabilize', days: '26-30', desc: 'Maintain & optimize results' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${i === 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white/10 text-white/50'}`}>
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">{item.phase} <span className="text-white/50 text-xs ml-1">(Day {item.days})</span></p>
                    <p className="text-white/60 text-xs">{item.desc}</p>
                  </div>
                  {i > 0 && <Sparkles className="w-4 h-4 text-amber-400" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
