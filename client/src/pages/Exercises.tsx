import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Play, Clock, CheckCircle, Pause, RotateCcw, ChevronLeft, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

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
  instructor?: Instructor;
}

const INSTRUCTORS: Record<string, Instructor> = {
  zio: { name: 'Dr. Zio', title: 'Yoga Specialist', icon: '🧘' },
  mike: { name: 'Mike Turner', title: 'Fitness Coach', icon: '💪' },
  sarah: { name: 'Sarah Chen', title: 'Wellness Expert', icon: '✨' },
};

const EXERCISES: ExerciseData[] = [
  { id: '1', title: "Deep Breathing", duration: 300, type: "Mindfulness", instructions: "Breathe deeply through nose for 4 counts, hold for 4, exhale for 6. Repeat 10 times.", level: 1, image: '🫁', instructor: INSTRUCTORS.sarah },
  { id: '2', title: "Basic Kegel Holds", duration: 240, type: "Strength", instructions: "Contract pelvic floor muscles for 3 seconds, then relax for 3 seconds. Repeat 10 times.", level: 1, image: '💪', instructor: INSTRUCTORS.zio },
  { id: '3', title: "Low Lunge Pose", duration: 180, type: "Flexibility", instructions: "Step forward into a lunge position. Hold for 30 seconds each side.", level: 1, image: '🧘', instructor: INSTRUCTORS.zio },
  { id: '4', title: "Triangle Pose", duration: 240, type: "Yoga", instructions: "Perform triangle pose. Breathe deeply, hold for 1 minute each side.", level: 2, image: '🔺', instructor: INSTRUCTORS.zio },
  { id: '5', title: "Extended Kegel Protocol", duration: 360, type: "Strength", instructions: "Progressively longer holds: 5s on, 5s off. Repeat 15 times.", level: 2, image: '⚡', instructor: INSTRUCTORS.mike },
  { id: '6', title: "Wind-Relieving Pose", duration: 300, type: "Flexibility", instructions: "Lie on back, hug knees to chest. Hold for 1 minute. Breathe steadily.", level: 2, image: '💨', instructor: INSTRUCTORS.zio },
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
      <motion.div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24 p-6">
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

        <Card className="bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border border-[#F2B43B]/30 p-8 rounded-2xl">
          {/* Large Exercise Image */}
          <motion.div
            className="w-full h-48 bg-gradient-to-br from-[#1A66FF]/30 to-[#F2B43B]/30 rounded-2xl flex items-center justify-center mb-8 text-8xl border border-[#1A66FF]/20"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            {activeExercise.image}
          </motion.div>

          <h2 className="text-3xl font-bold text-white mb-4">{activeExercise.title}</h2>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-[#B0C4DE] text-sm mb-2">Duration</p>
              <p className="text-2xl font-bold text-[#F2B43B]">{Math.floor(activeExercise.duration / 60)}:00</p>
            </div>
            <div className="bg-white/5 rounded-lg p-4">
              <p className="text-[#B0C4DE] text-sm mb-2">Type</p>
              <p className="text-2xl font-bold text-[#1A66FF]">{activeExercise.type}</p>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-4 mb-6">
            <p className="text-[#B0C4DE] text-sm font-semibold mb-2">Instructions</p>
            <p className="text-white text-lg">{activeExercise.instructions}</p>
          </div>

          {activeExercise.instructor && (
            <div className="bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 rounded-lg p-4 mb-6 border border-[#F2B43B]/20">
              <p className="text-[#B0C4DE] text-sm mb-2">Instructor</p>
              <p className="text-2xl mb-2">{activeExercise.instructor.icon}</p>
              <p className="text-white font-bold">{activeExercise.instructor.name}</p>
              <p className="text-[#B0C4DE] text-sm">{activeExercise.instructor.title}</p>
            </div>
          )}

          {/* Timer */}
          <div className="text-center mb-6">
            <p className="text-[#B0C4DE] text-sm mb-4">Time Elapsed</p>
            <p className="text-6xl font-bold text-[#F2B43B] font-mono mb-4">{formatTime(timerSeconds)}</p>
            <Progress value={(timerSeconds / activeExercise.duration) * 100} className="h-3 mb-6" />
          </div>

          {/* Controls */}
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => setIsRunning(!isRunning)}
              className={`px-8 py-3 rounded-full font-bold flex items-center gap-2 ${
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
              className="px-8 py-3 rounded-full font-bold bg-white/10 hover:bg-white/20 text-white flex items-center gap-2"
            >
              <RotateCcw size={20} />
              Reset
            </Button>

            <Button
              onClick={async () => {
                if (timerSeconds > 0 && !completedExercises.includes(activeExercise.id)) {
                  setCompletedExercises(prev => [...prev, activeExercise.id]);
                  // Track exercise completion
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
              className="px-8 py-3 rounded-full font-bold bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
            >
              <CheckCircle size={20} />
              Complete
            </Button>
          </div>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border p-6">
        <h1 className="text-2xl font-bold text-white">Exercise Library</h1>
        <p className="text-muted-foreground text-sm">Complete your daily routines</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Progress */}
        <Card className="bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/30 p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white font-semibold">Progress</p>
            <p className="text-[#F2B43B] font-bold">{completedCount}/{EXERCISES.length}</p>
          </div>
          <Progress value={progressPercent} className="h-3" />
        </Card>

        {/* Exercises Grid */}
        <div className="space-y-4">
          {EXERCISES.map((exercise) => {
            const isCompleted = completedExercises.includes(exercise.id);
            return (
              <motion.button
                key={exercise.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setActiveExercise(exercise)}
                className="w-full text-left"
              >
                <Card className={`bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border p-4 rounded-2xl transition-all ${
                  isCompleted
                    ? 'border-green-400/50 bg-green-400/5'
                    : 'border-[#F2B43B]/30 hover:border-[#F2B43B]/60'
                }`}>
                  <div className="flex items-center gap-4">
                    <div className="text-5xl">{exercise.image}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white">{exercise.title}</h3>
                        {isCompleted && <CheckCircle size={20} className="text-green-400" />}
                      </div>
                      <p className="text-[#B0C4DE] text-sm mb-2">{exercise.type}</p>
                      <div className="flex items-center gap-4 text-sm text-[#B0C4DE]">
                        <span className="flex items-center gap-1">
                          <Clock size={16} />
                          {Math.floor(exercise.duration / 60)} min
                        </span>
                        {exercise.instructor && (
                          <span>{exercise.instructor.icon} {exercise.instructor.name}</span>
                        )}
                      </div>
                    </div>
                    <Play size={24} className="text-[#F2B43B]" />
                  </div>
                </Card>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
