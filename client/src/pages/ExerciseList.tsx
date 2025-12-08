import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft, Play, Sparkles } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';

const FREE_TRIAL_DAYS = 3;

interface Exercise {
  id: string;
  name: string;
  duration: string;
  type: 'kegel' | 'breathing' | 'yoga';
  icon: string;
}

const allYogaExercises = [
  { name: "Celebate's Pose", duration: '00:30', icon: '🧘' },
  { name: 'Head-to-Knee Forward Bend', duration: '00:30', icon: '🧘' },
  { name: 'Thunderbolt Pose', duration: '00:40', icon: '🧘' },
  { name: 'Hero Pose', duration: '00:40', icon: '🧘' },
  { name: "Child's Pose", duration: '00:45', icon: '🧘' },
  { name: 'Downward Dog', duration: '00:45', icon: '🧘' },
  { name: 'Mountain Pose', duration: '00:20', icon: '🧘' },
  { name: 'Warrior Pose I', duration: '00:45', icon: '⚔️' },
  { name: 'Warrior Pose II', duration: '00:40', icon: '⚔️' },
  { name: 'Cat-Cow Pose', duration: '00:40', icon: '🐱' },
  { name: 'Bridge Pose', duration: '00:40', icon: '🌉' },
  { name: 'Legs Up The Wall', duration: '01:00', icon: '🦵' },
  { name: 'Shoulder Stand', duration: '00:45', icon: '🧘' },
  { name: 'Bound Angle Pose', duration: '00:45', icon: '🦋' },
  { name: 'Garland Pose', duration: '00:35', icon: '🧘' },
  { name: 'Corpse Pose', duration: '01:30', icon: '😌' },
  { name: 'Forward Fold', duration: '00:30', icon: '🙏' },
  { name: 'Plank Pose', duration: '00:30', icon: '💪' },
  { name: 'Boat Pose', duration: '00:25', icon: '⛵' },
  { name: 'Chair Pose', duration: '00:30', icon: '🪑' },
  { name: 'Pigeon Pose', duration: '00:45', icon: '🐦' },
  { name: 'Seated Forward Bend', duration: '00:40', icon: '🧘' },
  { name: 'Supine Twist', duration: '00:35', icon: '🔄' },
  { name: 'Sun Salutation A', duration: '01:30', icon: '☀️' },
  { name: 'Triangle Pose', duration: '00:35', icon: '📐' },
];

const allKegelExercises = [
  { name: 'Pelvic Floor Awareness', duration: '00:20', icon: '🎯' },
  { name: 'Pelvic Floor Clench', duration: '00:30', icon: '💜' },
  { name: 'Gentle Floor Clench', duration: '00:25', icon: '💜' },
  { name: 'Light Quick Pulses', duration: '00:20', icon: '⚡' },
  { name: 'Quick Pulses', duration: '00:30', icon: '⚡' },
  { name: 'Hold & Release', duration: '00:45', icon: '💪' },
  { name: 'Elevator Kegels', duration: '00:40', icon: '🛗' },
  { name: 'Progressive Holds', duration: '01:00', icon: '📈' },
  { name: 'Power Kegels', duration: '00:45', icon: '🔥' },
  { name: 'Sustained Contraction', duration: '01:15', icon: '⏱️' },
  { name: 'Rapid Fire Protocol', duration: '00:50', icon: '💥' },
  { name: 'Reverse Kegel Basics', duration: '00:30', icon: '🔄' },
  { name: 'Pelvic Floor Relaxation', duration: '00:35', icon: '😌' },
  { name: 'Deep Relaxation Hold', duration: '00:45', icon: '🧘' },
];

const allBreathingExercises = [
  { name: 'Box Breathing', duration: '00:20', icon: '📦' },
  { name: '4-7-8 Breathing', duration: '00:25', icon: '🌬️' },
  { name: 'Diaphragm Breathing', duration: '00:30', icon: '🫁' },
  { name: 'Rhythmic Breathing', duration: '00:25', icon: '🎵' },
  { name: 'Deep Ocean Breath', duration: '00:30', icon: '🌊' },
  { name: 'Alternate Nostril Breathing', duration: '00:30', icon: '👃' },
  { name: 'Kapalbhati Pranayama', duration: '00:30', icon: '✨' },
  { name: 'Bhastrika Breathing', duration: '00:25', icon: '💨' },
  { name: 'Breath of Fire', duration: '00:20', icon: '🔥' },
  { name: 'Grounding Breath', duration: '00:25', icon: '🌍' },
  { name: 'Progressive Relaxation Breath', duration: '00:40', icon: '😮‍💨' },
  { name: 'Calming Wave Breath', duration: '00:30', icon: '🌊' },
  { name: 'Arousal Control Breath', duration: '00:35', icon: '🎮' },
];

function getExerciseId(name: string, type: 'kegel' | 'breathing' | 'yoga'): string {
  if (type === 'kegel') {
    const idx = allKegelExercises.findIndex(e => e.name === name);
    return `kegel-${idx >= 0 ? idx : 0}`;
  } else if (type === 'breathing') {
    const idx = allBreathingExercises.findIndex(e => e.name === name);
    return `breathing-${idx >= 0 ? idx : 0}`;
  } else {
    const idx = allYogaExercises.findIndex(e => e.name === name);
    return `yoga-${idx >= 0 ? idx : 0}`;
  }
}

const categoryColors = {
  kegel: { dot: 'bg-purple-500', text: 'text-purple-600' },
  breathing: { dot: 'bg-sky-500', text: 'text-sky-600' },
  yoga: { dot: 'bg-emerald-500', text: 'text-emerald-600' },
};

const categoryLabels = {
  kegel: 'Kegel',
  breathing: 'Breathing',
  yoga: 'Yoga',
};

// Copyright-free exercise GIFs from Giphy
const kegelGifs = [
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcDR6Y2R3OWVhNm1jcWJyMXV0ZzBqaW1iY2p3NHRxMnF5ZHp4cTBqeCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0HlNQ03J5JxX6lva/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjVtN3B0NnE4NWRxbGJxNXJ6eWt5cjl5cGN0dHRiOGNyZ2RnbmxqbSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3oriNPdeu2W1aelciY/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExd2p5Z3A2cHJ3OHNxNHFjMnRoMjRqNWJxN2FtcW5mNGc1eGZyNnRxdyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xT9DPpf0zTqRASyzTi/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNjNyZWN3Y3A4ZWRhMnNqbWxqNXFtcjNsYjNhNmFnYnJjMHB0N3l1YyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0Iy8OYsLjbFfEMVi/giphy.gif',
];

const breathingGifs = [
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaXV6OWNzZjlxNHk5dWMyaW1qbjVmMGRjcWNlNWQ4cWJnOHdrZmlkayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/krP2NRkLqnKPS/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYjM0cGZ1M2xiZTlhanV0OW9mbWN1N2FrMnBqMDd3YWlxZzF1a3ZjZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/lS7GfvzSVhWOhJKlCb/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcTRxaGdjM2ljMmU4MnZzOWUxcDF5cDlsMHhzOGpjdnFqNjJpYmx6eSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xUPGcdeU3wSdyMPnaQ/giphy.gif',
];

const yogaGifs = [
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaThzNzVvdTNjY2RxY2hxNjM1a3V2Z2N5eGFqOHRhNW5sdjVhcHlvbyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xT9DPlAUKTl1GeZjC8/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdXphenl1dWh4cXI1YXBiMXJ3NHBqcWZ2dDFnMXJhd3RpZXJrNWJyNSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/d7nd6bdypnYQpGepwL/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdWpmbHU5aXZ6aWZ5aTVmcnVqcTVtdGZiOXV1bXZoZnBmcHdxcWk1eSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0MYDpc4QeyN2Dmqk/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmNqN3ZnbjRrc2xyMmhhdGR2NHkzNHNtbzh1cXN2cXYxNnNhOW9hbyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7bugWc0q7mfvTLqM/giphy.gif',
  'https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbDlpYm90NWZtdGN6YnRxYXRrMm04OTV2ZXFub2ZpMHp4cGd1Yng1NyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0HlPwMAzh13pcZ20/giphy.gif',
];

const getExerciseImage = (type: 'kegel' | 'breathing' | 'yoga', name?: string, index?: number): string => {
  const idx = index || 0;
  if (type === 'kegel') {
    return kegelGifs[idx % kegelGifs.length];
  } else if (type === 'breathing') {
    return breathingGifs[idx % breathingGifs.length];
  } else {
    return yogaGifs[idx % yogaGifs.length];
  }
};

export default function ExerciseList() {
  const { isSubscribed } = useApp();
  const [, setLocation] = useLocation();
  const dayNumber = parseInt(new URLSearchParams(window.location.search).get('day') || '1');
  const [exercises, setExercises] = useState<Exercise[]>([]);
  
  const isPremiumDay = !isSubscribed && dayNumber > FREE_TRIAL_DAYS;

  useEffect(() => {
    const getExercisesForDay = (day: number) => {
      let kegelCount: number, breathingCount: number, yogaCount: number;
      let kegelStartIdx: number, breathingStartIdx: number, yogaStartIdx: number;
      
      if (day <= 7) {
        kegelCount = 2; breathingCount = 2; yogaCount = 3;
        kegelStartIdx = 0; breathingStartIdx = 0; yogaStartIdx = 0;
      } else if (day <= 15) {
        kegelCount = 3; breathingCount = 2; yogaCount = 3;
        kegelStartIdx = 2; breathingStartIdx = 1; yogaStartIdx = 4;
      } else if (day <= 25) {
        kegelCount = 4; breathingCount = 2; yogaCount = 4;
        kegelStartIdx = 5; breathingStartIdx = 3; yogaStartIdx = 8;
      } else {
        kegelCount = 3; breathingCount = 2; yogaCount = 3;
        kegelStartIdx = 3; breathingStartIdx = 0; yogaStartIdx = 12;
      }

      const exerciseList: Exercise[] = [];
      
      for (let i = 0; i < kegelCount; i++) {
        const idx = (kegelStartIdx + i + (day % 3)) % allKegelExercises.length;
        const ex = allKegelExercises[idx];
        exerciseList.push({ ...ex, id: getExerciseId(ex.name, 'kegel'), type: 'kegel' });
      }

      for (let i = 0; i < breathingCount; i++) {
        const idx = (breathingStartIdx + i + (day % 4)) % allBreathingExercises.length;
        const ex = allBreathingExercises[idx];
        exerciseList.push({ ...ex, id: getExerciseId(ex.name, 'breathing'), type: 'breathing' });
      }

      for (let i = 0; i < yogaCount; i++) {
        const idx = (yogaStartIdx + i + (day % 5)) % allYogaExercises.length;
        const ex = allYogaExercises[idx];
        exerciseList.push({ ...ex, id: getExerciseId(ex.name, 'yoga'), type: 'yoga' });
      }

      return exerciseList;
    };

    setExercises(getExercisesForDay(dayNumber));
  }, [dayNumber]);

  const rounds = [
    exercises.filter((_, i) => i < Math.ceil(exercises.length / 2)),
    exercises.filter((_, i) => i >= Math.ceil(exercises.length / 2))
  ];

  const formatDuration = (duration: string) => `${duration} mins`;

  if (isPremiumDay) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] flex flex-col items-center justify-center px-6 py-12">
        <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mb-6">
          <Sparkles size={40} className="text-amber-400" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-3 text-center">Day {dayNumber} is Premium</h1>
        <p className="text-[#B0C4DE] text-center mb-8 max-w-sm">
          Your free trial includes Days 1-{FREE_TRIAL_DAYS}. Upgrade to unlock all 30 days.
        </p>
        <Button
          onClick={() => setLocation('/subscription')}
          className="w-full max-w-sm bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold py-4 rounded-xl mb-4"
        >
          Upgrade to Pro
        </Button>
        <Button
          onClick={() => setLocation('/days')}
          className="w-full max-w-sm bg-white/10 border border-white/20 text-white font-bold py-4 rounded-xl hover:bg-white/20"
        >
          Back to Days
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setLocation('/days')}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            data-testid="button-back-days"
          >
            <ChevronLeft className="w-6 h-6 text-gray-800" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">Day{dayNumber}</h1>
        </div>
      </div>

      <div className="px-4 py-4 pb-32 space-y-6">
        {rounds.map((round, roundIdx) => (
          round.length > 0 && (
            <section key={roundIdx} className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-1 h-5 bg-blue-500 rounded-full" />
                <h2 className="text-base font-bold text-blue-600">
                  Round {roundIdx + 1}
                </h2>
              </div>

              <div className="space-y-2">
                {round.map((exercise, idx) => (
                  <button
                    key={exercise.id + idx}
                    onClick={() => setLocation(`/exercise-player?day=${dayNumber}&exercise=${exercise.id}&name=${encodeURIComponent(exercise.name)}&type=${exercise.type}&idx=${idx}`)}
                    className="w-full bg-white rounded-xl p-3 flex items-center gap-3 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-100"
                    data-testid={`card-exercise-${exercise.id}`}
                  >
                    <div className="flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden bg-blue-50">
                      <img 
                        src={getExerciseImage(exercise.type, exercise.name, idx)}
                        alt={exercise.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0 text-center">
                      <p className="text-sm font-bold text-gray-900 uppercase leading-tight">
                        {exercise.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        ({categoryLabels[exercise.type]})
                      </p>
                      <p className="text-base font-bold text-blue-500 mt-1">
                        {exercise.duration}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          )
        ))}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 p-4 pb-6">
        <button
          onClick={() => {
            const first = exercises[0];
            if (first) {
              setLocation(`/exercise-player?day=${dayNumber}&exercise=${first.id}&name=${encodeURIComponent(first.name)}&type=${first.type}`);
            }
          }}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl text-lg tracking-wide transition-all shadow-lg"
          data-testid="button-start-workout"
        >
          START
        </button>
      </div>
    </div>
  );
}
