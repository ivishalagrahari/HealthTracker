import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, Home } from 'lucide-react';

export default function DaysScreen() {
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

  return (
    <div className="w-full bg-white min-h-screen pb-24">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setLocation('/plan')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            data-testid="button-back-plan"
            title="Back to Plan"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <div className="text-center flex-1">
            <h1 className="text-2xl font-bold text-gray-900">30-Day Program</h1>
            <p className="text-sm text-gray-600 mt-1">Day {currentDay} of 30</p>
          </div>
          <button
            onClick={() => setLocation('/dashboard')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            data-testid="button-home-nav"
            title="Go to Home"
          >
            <Home className="w-6 h-6 text-blue-600" />
          </button>
        </div>
      </div>

      {/* DAYS GRID - 6 columns for better desktop viewing, 3 for mobile */}
      <div className="p-5 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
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
              whileHover={{ scale: isLocked ? 1 : 1.08 }}
              whileTap={{ scale: isLocked ? 1 : 0.92 }}
              className={`
                relative p-4 rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center
                ${isLocked 
                  ? 'bg-gray-50 border-gray-300 opacity-50 cursor-not-allowed' 
                  : isCompleted
                  ? 'bg-green-50 border-green-400 hover:bg-green-100 shadow-sm hover:shadow-md'
                  : isCurrent
                  ? 'bg-blue-100 border-blue-500 shadow-md ring-2 ring-blue-300/50'
                  : 'bg-white border-gray-300 hover:border-blue-400 hover:bg-blue-50 shadow-sm hover:shadow-md'
                }
              `}
              data-testid={`button-day-${day}`}
            >
              {/* Status Icon - Top */}
              <div className="text-lg mb-1">
                {isCompleted ? '✅' : isCurrent ? '🎯' : isLocked ? '🔒' : '✓'}
              </div>
              
              {/* Day Number */}
              <div className={`text-sm font-bold ${
                isCurrent ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-800'
              }`}>
                Day {day}
              </div>

              {/* Status Badge */}
              {isCurrent && (
                <div className="text-xs font-semibold text-blue-600 mt-0.5">NOW</div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* PROGRESS INDICATOR */}
      <div className="px-5 py-4 border-t border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700">Overall Progress</span>
          <span className="text-sm font-bold text-blue-600">{completedDays.length}/30</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-blue-500 to-blue-600"
            initial={{ width: 0 }}
            animate={{ width: `${(completedDays.length / 30) * 100}%` }}
            transition={{ duration: 0.8 }}
          />
        </div>
      </div>
    </div>
  );
}
