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
    if (day === currentDay) return 'available';
    return 'locked';
  };

  const getStatusIcon = (status: string) => {
    if (status === 'completed') return '✅';
    if (status === 'available') return '🔓';
    return '🔒';
  };

  return (
    <div className="w-full bg-white min-h-screen pb-20">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          <button
            onClick={() => setLocation('/plan')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            data-testid="button-back-home"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <button
            onClick={() => setLocation('/dashboard')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            data-testid="button-home"
          >
            <Home className="w-6 h-6 text-blue-600" />
          </button>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <div className="text-3xl">🍌</div>
          <h1 className="text-2xl font-bold text-gray-800">Your 30-Day Program</h1>
        </div>
        <p className="text-sm text-gray-600">Day {currentDay} of 30 • {30 - currentDay + 1} days remaining</p>
      </div>

      {/* DAYS GRID */}
      <div className="p-4 grid grid-cols-2 gap-3">
        {Array.from({ length: 30 }).map((_, index) => {
          const day = index + 1;
          const status = getStatus(day);
          const isLocked = status === 'locked';

          return (
            <motion.button
              key={day}
              onClick={() => !isLocked && setLocation(`/exercise-list?day=${day}`)}
              disabled={isLocked}
              whileHover={{ scale: isLocked ? 1 : 1.05 }}
              whileTap={{ scale: isLocked ? 1 : 0.95 }}
              className={`p-4 rounded-xl border-2 transition-all ${
                isLocked
                  ? 'bg-gray-100 border-gray-300 opacity-50 cursor-not-allowed'
                  : status === 'completed'
                  ? 'bg-green-50 border-green-400 hover:bg-green-100'
                  : 'bg-blue-50 border-blue-400 hover:bg-blue-100'
              }`}
              data-testid={`button-day-${day}`}
            >
              <div className="flex flex-col items-center gap-2">
                <div className="text-2xl">{getStatusIcon(status)}</div>
                <div>
                  <p className="text-sm font-bold text-gray-800">Day {day}</p>
                  <p className="text-xs text-gray-600">
                    {status === 'completed' ? 'Done' : status === 'available' ? 'Ready' : 'Locked'}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
