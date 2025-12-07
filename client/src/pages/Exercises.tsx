import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Play, Clock, CheckCircle, Pause, RotateCcw, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

import gif1 from '@assets/From_KlickPin_CF_8_Exercises_to_Target_Your_Lower_Tummy___Plan_1765138264498.gif';
import gif2 from '@assets/From_KlickPin_CF_11_ejercicios_de_peso_corporal_para_desarroll_1765138264501.gif';
import gif3 from '@assets/From_KlickPin_CF_19_Sit-Up_Variations_to_Spice_Up_Your_Core_Wo_1765138264503.gif';
import gif4 from '@assets/From_KlickPin_CF_19_Sit-Up_Variations_to_Spice_Up_Your_Core_Wo_1765138264504.gif';
import gif5 from '@assets/From_KlickPin_CF_19_Sit-Up_Variations_to_Spice_Up_Your_Core_Wo_1765138264505.gif';

interface Instructor {
  name: string;
  title: string;
  icon: string;
}

interface ExerciseData {
  id: string;
  title: string;
  duration: number;
  type: string;
  instructions: string;
  level: number;
  image: string;
  gifImage?: string;
  instructor?: Instructor;
}

const INSTRUCTORS: Record<string, Instructor> = {
  zio: { name: 'Dr. Zio', title: 'Yoga Specialist', icon: '🧘' },
  mike: { name: 'Mike Turner', title: 'Fitness Coach', icon: '💪' },
  sarah: { name: 'Sarah Chen', title: 'Wellness Expert', icon: '✨' },
};

const EXERCISES: ExerciseData[] = [
  { id: '1', title: "Side Plank Hold", duration: 180, type: "Core", instructions: "Lie on your side with elbow under shoulder. Lift hips off the ground and hold. Keep body in a straight line. Hold for 30 seconds each side.", level: 1, image: '💪', gifImage: gif1, instructor: INSTRUCTORS.mike },
  { id: '2', title: "Plank with Rotation", duration: 240, type: "Strength", instructions: "Start in plank position. Rotate body and extend one arm up to ceiling. Return and repeat on other side. 10 reps each side.", level: 2, image: '🔄', gifImage: gif2, instructor: INSTRUCTORS.mike },
  { id: '3', title: "Leg Raises", duration: 180, type: "Core", instructions: "Lie flat on back with legs straight. Lift legs up to 90 degrees keeping them straight. Lower slowly without touching floor. 15 reps.", level: 1, image: '🦵', gifImage: gif3, instructor: INSTRUCTORS.mike },
  { id: '4', title: "Vertical Leg Crunch", duration: 240, type: "Core", instructions: "Lie on back with legs straight up. Reach hands toward toes, lifting shoulders off ground. Lower and repeat. 20 reps.", level: 2, image: '⚡', gifImage: gif4, instructor: INSTRUCTORS.mike },
  { id: '5', title: "Basic Crunches", duration: 180, type: "Core", instructions: "Lie on back with knees bent. Place hands behind head. Lift shoulders off ground using abs. Lower slowly. 25 reps.", level: 1, image: '🔥', gifImage: gif5, instructor: INSTRUCTORS.mike },
  { id: '6', title: "Deep Breathing", duration: 300, type: "Mindfulness", instructions: "Breathe deeply through nose for 4 counts, hold for 4, exhale for 6. Repeat 10 times.", level: 1, image: '🫁', instructor: INSTRUCTORS.sarah },
  { id: '7', title: "Basic Kegel Holds", duration: 240, type: "Pelvic Floor", instructions: "Contract pelvic floor muscles for 3 seconds, then relax for 3 seconds. Repeat 10 times.", level: 1, image: '💪', instructor: INSTRUCTORS.zio },
  { id: '8', title: "Extended Kegel Protocol", duration: 360, type: "Pelvic Floor", instructions: "Progressively longer holds: 5s on, 5s off. Repeat 15 times.", level: 2, image: '⚡', instructor: INSTRUCTORS.mike },
];

export default function Exercises() {
  const [, setLocation] = useLocation();
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [activeExercise, setActiveExercise] = useState<ExerciseData | null>(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const completedCount = completedExercises.length;
  const progressPercent = (completedCount / EXERCISES.length) * 100;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && activeExercise) {
      interval = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev >= activeExercise.duration) {
            setIsRunning(false);
            if (!completedExercises.includes(activeExercise.id)) {
              setCompletedExercises(prev => [...prev, activeExercise.id]);
            }
            return activeExercise.duration;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, activeExercise, completedExercises]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (activeExercise) {
    return (
      <div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24 p-6">
        <Button
          variant="ghost"
          onClick={() => {
            setActiveExercise(null);
            setTimerSeconds(0);
            setIsRunning(false);
          }}
          className="mb-4 text-white hover:bg-white/10"
        >
          <ChevronLeft size={20} className="mr-2" />
          Back to Exercises
        </Button>

        <Card className="bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border border-[#F2B43B]/30 p-6 rounded-2xl">
          {activeExercise.gifImage ? (
            <div className="w-full aspect-square max-h-72 bg-white rounded-2xl flex items-center justify-center mb-6 overflow-hidden">
              <img 
                src={activeExercise.gifImage} 
                alt={activeExercise.title}
                className="w-full h-full object-contain"
              />
            </div>
          ) : (
            <div className="w-full h-48 bg-gradient-to-br from-[#1A66FF]/30 to-[#F2B43B]/30 rounded-2xl flex items-center justify-center mb-6 text-8xl border border-[#1A66FF]/20">
              {activeExercise.image}
            </div>
          )}

          <h2 className="text-2xl font-bold text-white mb-4">{activeExercise.title}</h2>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-[#B0C4DE] text-xs mb-1">Duration</p>
              <p className="text-xl font-bold text-[#F2B43B]">{Math.floor(activeExercise.duration / 60)}:00</p>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-[#B0C4DE] text-xs mb-1">Type</p>
              <p className="text-xl font-bold text-[#1A66FF]">{activeExercise.type}</p>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 mb-4">
            <p className="text-[#B0C4DE] text-sm font-semibold mb-2">Instructions</p>
            <p className="text-white">{activeExercise.instructions}</p>
          </div>

          <div className="text-center mb-4">
            <p className="text-[#B0C4DE] text-sm mb-2">Time Elapsed</p>
            <p className="text-5xl font-bold text-[#F2B43B] font-mono mb-3">{formatTime(timerSeconds)}</p>
            <Progress value={(timerSeconds / activeExercise.duration) * 100} className="h-3 mb-4" />
          </div>

          <div className="flex gap-3 justify-center flex-wrap">
            <Button
              onClick={() => setIsRunning(!isRunning)}
              className={`px-6 py-3 rounded-full font-bold flex items-center gap-2 ${
                isRunning
                  ? 'bg-red-600 hover:bg-red-700 text-white'
                  : 'bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F]'
              }`}
            >
              {isRunning ? (
                <>
                  <Pause size={20} />
                  Pause
                </>
              ) : (
                <>
                  <Play size={20} />
                  {timerSeconds === 0 ? 'Start' : 'Resume'}
                </>
              )}
            </Button>

            <Button
              onClick={() => {
                setTimerSeconds(0);
                setIsRunning(false);
              }}
              className="px-6 py-3 rounded-full font-bold bg-white/10 hover:bg-white/20 text-white flex items-center gap-2"
            >
              <RotateCcw size={20} />
              Reset
            </Button>

            <Button
              onClick={async () => {
                if (timerSeconds > 0 && !completedExercises.includes(activeExercise.id)) {
                  setCompletedExercises(prev => [...prev, activeExercise.id]);
                  try {
                    await fetch('/api/progress', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      credentials: 'include',
                      body: JSON.stringify({
                        exerciseId: activeExercise.id,
                        completed: true,
                      })
                    });
                  } catch (error) {
                    console.error("Error tracking exercise:", error);
                  }
                }
                setActiveExercise(null);
                setTimerSeconds(0);
                setIsRunning(false);
              }}
              className="px-6 py-3 rounded-full font-bold bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
            >
              <CheckCircle size={20} />
              Done
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border p-6">
        <h1 className="text-2xl font-bold text-white">Exercise Library</h1>
        <p className="text-muted-foreground text-sm">Complete your daily routines</p>
      </div>

      <div className="p-6 space-y-6">
        <Card className="bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/30 p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white font-semibold">Progress</p>
            <p className="text-[#F2B43B] font-bold">{completedCount}/{EXERCISES.length}</p>
          </div>
          <Progress value={progressPercent} className="h-3" />
        </Card>

        <div className="space-y-4">
          {EXERCISES.map((exercise) => {
            const isCompleted = completedExercises.includes(exercise.id);
            return (
              <button
                key={exercise.id}
                onClick={() => setActiveExercise(exercise)}
                className="w-full text-left"
                data-testid={`exercise-card-${exercise.id}`}
              >
                <Card className={`bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border p-4 rounded-2xl transition-all ${
                  isCompleted
                    ? 'border-green-400/50 bg-green-400/5'
                    : 'border-[#F2B43B]/30 hover:border-[#F2B43B]/60'
                }`}>
                  <div className="flex items-center gap-4">
                    {exercise.gifImage ? (
                      <div className="w-20 h-20 rounded-xl overflow-hidden bg-white flex-shrink-0">
                        <img 
                          src={exercise.gifImage} 
                          alt={exercise.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#1A66FF]/30 to-[#F2B43B]/30 flex items-center justify-center text-4xl flex-shrink-0">
                        {exercise.image}
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white truncate">{exercise.title}</h3>
                        {isCompleted && <CheckCircle size={18} className="text-green-400 flex-shrink-0" />}
                      </div>
                      <p className="text-[#B0C4DE] text-sm mb-1">{exercise.type}</p>
                      <div className="flex items-center gap-3 text-xs text-[#B0C4DE]">
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {Math.floor(exercise.duration / 60)} min
                        </span>
                        <span className="text-[#F2B43B]">Level {exercise.level}</span>
                      </div>
                    </div>
                    <Play size={24} className="text-[#F2B43B] flex-shrink-0" />
                  </div>
                </Card>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
