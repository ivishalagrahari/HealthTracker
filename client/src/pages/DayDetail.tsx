import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const yogaExercises = [
  { name: "Celebate's Pose", sanskritName: 'BRAHMA CHARYASANA', duration: '00:30' },
  { name: 'Head-to-Knee Forward Bend', sanskritName: 'JANU SIRSASANA', duration: '00:30' },
  { name: 'Kapalbhati Pranayama', sanskritName: 'KAPALBHATI PRANAYAMA', duration: '00:30' },
  { name: 'Thunderbolt Pose', sanskritName: 'VAJRASANA', duration: '00:40' },
  { name: 'Hero Pose', sanskritName: 'VIRASANA', duration: '00:40' }
];

const kegelExercises = [
  { name: 'Pelvic Floor Clench', duration: '00:30' },
  { name: 'Quick Pulses', duration: '00:30' },
  { name: 'Hold & Release', duration: '00:45' },
  { name: 'Progressive Holds', duration: '01:00' }
];

const breathingExercises = [
  { name: 'Box Breathing', duration: '00:20' },
  { name: '4-7-8 Breathing', duration: '00:20' },
  { name: 'Diaphragm Breathing', duration: '00:30' }
];

const foodDatabase = {
  'foundation': [
    { name: 'Beets', emoji: '🍓', imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=150', benefit: 'Improves blood flow' },
    { name: 'Spinach', emoji: '🥬', imageUrl: 'https://images.unsplash.com/photo-1511621776486-a01980e01a18?w=150', benefit: 'Rich in nitric oxide' },
    { name: 'Pomegranate', emoji: '🍎', imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd5a0d7?w=150', benefit: 'Boosts circulation' }
  ],
  'strengthening': [
    { name: 'Oysters', emoji: '🦪', imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=150', benefit: 'High in zinc' },
    { name: 'Pumpkin Seeds', emoji: '🎃', imageUrl: 'https://images.unsplash.com/photo-1585644156929-51fa2e7b2d25?w=150', benefit: 'Testosterone boost' },
    { name: 'Beef', emoji: '🥩', imageUrl: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150', benefit: 'Protein & zinc' }
  ],
  'performance': [
    { name: 'Nuts', emoji: '🥜', imageUrl: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=150', benefit: 'Blood flow' },
    { name: 'Seeds', emoji: '🌾', imageUrl: 'https://images.unsplash.com/photo-1599599810620-f5e5b5e9d4f0?w=150', benefit: 'Energy' },
    { name: 'Chicken', emoji: '🍗', imageUrl: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=150', benefit: 'Lean protein' }
  ],
  'stabilization': [
    { name: 'Dark Leafy Greens', emoji: '🥗', imageUrl: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=150', benefit: 'Relaxation' },
    { name: 'Almonds', emoji: '🌰', imageUrl: 'https://images.unsplash.com/photo-1585518419759-ce22f2ac9ca9?w=150', benefit: 'Stress relief' },
    { name: 'Pomegranate', emoji: '🍎', imageUrl: 'https://images.unsplash.com/photo-1599599810694-b5ac4dd5a0d7?w=150', benefit: 'Boosts circulation' }
  ]
};

export default function DayDetail() {
  const [, setLocation] = useLocation();
  const dayNumber = parseInt(new URLSearchParams(window.location.search).get('day') || '1');
  const [completing, setCompleting] = useState(false);

  const getPhase = (day: number) => {
    if (day <= 7) return 'foundation';
    if (day <= 15) return 'strengthening';
    if (day <= 25) return 'performance';
    return 'stabilization';
  };

  const getExerciseCounts = (day: number) => {
    if (day <= 7) return { kegel: 2, breathing: 2, yoga: 3 };
    if (day <= 15) return { kegel: 3, breathing: 2, yoga: 3 };
    if (day <= 25) return { kegel: 4, breathing: 2, yoga: 4 };
    return { kegel: 3, breathing: 2, yoga: 3 };
  };

  const phase = getPhase(dayNumber);
  const counts = getExerciseCounts(dayNumber);
  const foods = (foodDatabase as any)[phase] || foodDatabase.foundation;

  // Build exercise list
  const exercises = [];
  for (let i = 0; i < counts.kegel; i++) {
    exercises.push({
      ...kegelExercises[(dayNumber + i) % kegelExercises.length],
      type: 'kegel'
    });
  }
  for (let i = 0; i < counts.breathing; i++) {
    exercises.push({
      ...breathingExercises[(dayNumber + i) % breathingExercises.length],
      type: 'breathing'
    });
  }
  for (let i = 0; i < counts.yoga; i++) {
    exercises.push({
      ...yogaExercises[(dayNumber + i) % yogaExercises.length],
      type: 'yoga'
    });
  }

  // Split into rounds
  const round1 = exercises.filter((_, i) => i % 2 === 0);
  const round2 = exercises.filter((_, i) => i % 2 === 1);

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

  return (
    <div className="w-full bg-white min-h-screen pb-24">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-gray-100 border-b border-gray-300 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setLocation('/plan')}
          className="p-2 hover:bg-gray-200 rounded-lg"
          data-testid="button-back"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="text-xl font-bold text-gray-800">Day {dayNumber}</h1>
      </div>

      <div className="p-4 space-y-4">
        {/* ROUND 1 */}
        {round1.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-blue-600 border-l-4 border-blue-600 pl-2">Round 1</h2>
            {round1.map((ex, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex gap-3"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                  {ex.type === 'kegel' ? '💜' : ex.type === 'breathing' ? '🌬️' : '🧘'}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gray-800 uppercase">
                    {ex.name}
                    {ex.sanskritName && (
                      <div className="text-xs font-normal text-gray-600">({ex.sanskritName})</div>
                    )}
                  </h3>
                  <p className="text-sm font-bold text-blue-600 mt-1">{ex.duration}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* ROUND 2 */}
        {round2.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-blue-600 border-l-4 border-blue-600 pl-2">Round 2</h2>
            {round2.map((ex, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex gap-3"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                  {ex.type === 'kegel' ? '💜' : ex.type === 'breathing' ? '🌬️' : '🧘'}
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-bold text-gray-800 uppercase">
                    {ex.name}
                    {ex.sanskritName && (
                      <div className="text-xs font-normal text-gray-600">({ex.sanskritName})</div>
                    )}
                  </h3>
                  <p className="text-sm font-bold text-blue-600 mt-1">{ex.duration}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* FOOD SECTION */}
        <div className="mt-6 space-y-3">
          <h2 className="text-sm font-bold text-gray-800">Food to eat today:</h2>
          {foods.map((food: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex gap-3"
            >
              <img
                src={food.imageUrl}
                alt={food.name}
                className="w-16 h-16 object-cover rounded-lg bg-gray-200"
                onError={(e) => {
                  e.currentTarget.style.fontSize = '40px';
                  e.currentTarget.style.width = '64px';
                  e.currentTarget.style.height = '64px';
                  e.currentTarget.textContent = food.emoji;
                }}
              />
              <div className="flex-1">
                <h3 className="text-sm font-bold text-gray-800">{food.name}</h3>
                <p className="text-xs text-gray-600">{food.benefit}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* START BUTTON */}
        <button
          onClick={handleCompleteDay}
          disabled={completing}
          className="w-full mt-6 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white font-bold py-4 rounded-lg text-lg"
          data-testid="button-complete-day"
        >
          {completing ? 'Completing...' : 'START'}
        </button>
      </div>
    </div>
  );
}
