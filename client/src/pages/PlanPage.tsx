import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PlanDisplay } from '@/components/PlanDisplay';
import { motion } from 'framer-motion';

export default function PlanPage() {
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
    
    // Refresh every 60 seconds to update day automatically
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

      {/* START WORKOUT BUTTON */}
      <div className="px-6 pt-6 pb-4">
        <motion.button
          onClick={() => setLocation('/days')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] hover:from-[#0E4B91] hover:to-[#0A1A2F] text-white font-bold py-5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-3"
          data-testid="button-start-workout-plan"
        >
          <Play size={24} fill="white" />
          <span className="text-lg">START YOUR 30-DAY WORKOUT</span>
        </motion.button>
      </div>

      {/* PLAN CONTENT */}
      <div className="px-6 pt-2">
        <PlanDisplay currentDay={currentDay} />
      </div>
    </div>
  );
}
