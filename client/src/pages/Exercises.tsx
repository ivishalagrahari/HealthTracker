import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, CheckCircle, Pause, RotateCcw, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/useAuth';
import { Link } from 'wouter';

const EXERCISES = [
  { id: 1, title: "Kegel Holds", duration: 120, type: "Strength", instructions: "Contract pelvic floor muscles for 5 seconds, then relax for 5 seconds. Repeat 10 times." },
  { id: 2, title: "Reverse Kegels", duration: 180, type: "Relaxation", instructions: "Gently push down as if trying to urinate. Hold for 3 seconds, relax. Repeat 10 times." },
  { id: 3, title: "Deep Breathing", duration: 300, type: "Mindfulness", instructions: "Breathe deeply through nose for 4 counts, hold for 4, exhale for 6. Repeat." },
  { id: 4, title: "Sensate Focus", duration: 300, type: "Sensation", instructions: "Focus on sensations without goal. Explore touch mindfully." },
];

export default function Exercises() {
  const { user } = useAuth();
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const [activeExercise, setActiveExercise] = useState<number | null>(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const currentExercise = EXERCISES.find(e => e.id === activeExercise);
  const completedCount = completedExercises.length;
  const progressPercent = (completedCount / EXERCISES.length) * 100;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && currentExercise) {
      interval = setInterval(() => {
        setTimerSeconds(prev => {
          if (prev >= currentExercise.duration) {
            setIsRunning(false);
            if (!completedExercises.includes(currentExercise.id)) {
              setCompletedExercises(prev => [...prev, currentExercise.id]);
            }
            return currentExercise.duration;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, currentExercise, completedExercises]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartExercise = (id: number) => {
    const exercise = EXERCISES.find(e => e.id === id);
    if (exercise) {
      setActiveExercise(id);
      setTimerSeconds(0);
      setIsRunning(true);
    }
  };

  const handlePauseResume = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setTimerSeconds(0);
    setIsRunning(false);
  };

  const handleComplete = () => {
    if (currentExercise && !completedExercises.includes(currentExercise.id)) {
      setCompletedExercises(prev => [...prev, currentExercise.id]);
    }
    setActiveExercise(null);
    setIsRunning(false);
    setTimerSeconds(0);
  };

  // Active Exercise View
  if (activeExercise && currentExercise) {
    const progress = (timerSeconds / currentExercise.duration) * 100;
    const isComplete = timerSeconds >= currentExercise.duration;

    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="p-6 pt-12">
          <Button variant="ghost" size="icon" onClick={() => setActiveExercise(null)} className="mb-4">
            <ChevronLeft />
          </Button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-2">{currentExercise.title}</h2>
            <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
              {currentExercise.type}
            </span>
          </motion.div>

          {/* Timer Circle */}
          <div className="relative w-64 h-64 mb-8">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="128"
                cy="128"
                r="120"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={2 * Math.PI * 120}
                strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
                className="text-primary transition-all duration-300"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-bold text-white">{formatTime(timerSeconds)}</span>
              <span className="text-sm text-muted-foreground">/ {formatTime(currentExercise.duration)}</span>
            </div>
          </div>

          {/* Instructions */}
          <Card className="bg-card/50 border-border/50 p-4 mb-8 max-w-sm">
            <p className="text-sm text-muted-foreground text-center leading-relaxed">
              {currentExercise.instructions}
            </p>
          </Card>

          {/* Controls */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full"
              onClick={handleReset}
            >
              <RotateCcw size={20} />
            </Button>

            {isComplete ? (
              <Button
                size="lg"
                className="w-32 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white font-bold"
                onClick={handleComplete}
              >
                <CheckCircle size={20} className="mr-2" /> Done
              </Button>
            ) : (
              <Button
                size="lg"
                className="w-32 h-14 rounded-full bg-primary text-primary-foreground font-bold"
                onClick={handlePauseResume}
              >
                {isRunning ? <Pause size={24} /> : <Play size={24} fill="currentColor" />}
              </Button>
            )}

            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-full"
              onClick={handleComplete}
            >
              <CheckCircle size={20} />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Exercise List View
  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-6">
      <h1 className="text-2xl font-bold text-white mb-2">Day 1 Routine</h1>
      <p className="text-muted-foreground mb-6">Focus: Pelvic Control & Relaxation</p>

      <Card className="p-6 bg-gradient-to-r from-primary/20 to-primary/5 border-primary/20 mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="font-bold text-white">Daily Goal</span>
          <span className="text-primary text-sm font-semibold">{completedCount}/{EXERCISES.length} Completed</span>
        </div>
        <Progress value={progressPercent} className="h-3 bg-background/50" />
      </Card>

      <div className="space-y-4">
        {EXERCISES.map((ex, index) => {
          const isCompleted = completedExercises.includes(ex.id);
          return (
            <motion.div
              key={ex.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card 
                className={`p-4 flex items-center justify-between cursor-pointer transition-all ${
                  isCompleted ? 'bg-card/30 border-green-500/30' : 'bg-card hover:bg-card/80 border-border/50'
                }`}
                onClick={() => !isCompleted && handleStartExercise(ex.id)}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-green-500/20 text-green-500' : 'bg-secondary/20 text-secondary'
                  }`}>
                    {isCompleted ? <CheckCircle size={20} /> : <Play size={20} fill="currentColor" />}
                  </div>
                  <div>
                    <h3 className={`font-bold ${isCompleted ? 'text-muted-foreground line-through' : 'text-white'}`}>
                      {ex.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock size={12} />
                      <span>{formatTime(ex.duration)}</span>
                      <span>•</span>
                      <span>{ex.type}</span>
                    </div>
                  </div>
                </div>
                {!isCompleted && (
                  <Button size="sm" className="bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground">
                    Start
                  </Button>
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}