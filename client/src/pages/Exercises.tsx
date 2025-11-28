import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, CheckCircle, Pause, RotateCcw, ChevronLeft, Volume2, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/useAuth';

type DifficultyLevel = 1 | 2 | 3;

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
  instructor?: Instructor;
  day?: number;
}

const INSTRUCTORS: Record<string, Instructor> = {
  zio: { name: 'Dr. Zio', title: 'Yoga Specialist', icon: '🧘' },
  mike: { name: 'Mike Turner', title: 'Fitness Coach', icon: '💪' },
  sarah: { name: 'Sarah Chen', title: 'Wellness Expert', icon: '✨' },
};

const EXERCISES_BY_LEVEL: Record<DifficultyLevel, ExerciseData[]> = {
  1: [
    { id: '1', title: "Deep Breathing", duration: 300, type: "Mindfulness", instructions: "Breathe deeply through nose for 4 counts, hold for 4, exhale for 6. Repeat 10 times.", level: 1, instructor: INSTRUCTORS.sarah, day: 1 },
    { id: '2', title: "Basic Kegel Holds", duration: 240, type: "Strength", instructions: "Contract pelvic floor muscles for 3 seconds, then relax for 3 seconds. Repeat 10 times.", level: 1, instructor: INSTRUCTORS.zio, day: 2 },
    { id: '3', title: "Low Lunge Pose", duration: 180, type: "Flexibility", instructions: "Step forward into a lunge position. Hold for 30 seconds each side.", level: 1, instructor: INSTRUCTORS.zio, day: 3 },
  ],
  2: [
    { id: '4', title: "Triangle Pose (Trikonasana)", duration: 240, type: "Yoga", instructions: "Perform triangle pose. Breathe deeply, hold for 1 minute each side. Voice guide included.", level: 2, instructor: INSTRUCTORS.zio, day: 1 },
    { id: '5', title: "Extended Kegel Protocol", duration: 360, type: "Strength", instructions: "Progressively longer holds: 5s on, 5s off. Repeat 15 times.", level: 2, instructor: INSTRUCTORS.mike, day: 4 },
    { id: '6', title: "Wind-Relieving Pose", duration: 300, type: "Flexibility", instructions: "Lie on back, hug knees to chest. Hold for 1 minute. Breathe steadily.", level: 2, instructor: INSTRUCTORS.zio, day: 5 },
  ],
  3: [
    { id: '7', title: "Headstand with Breathing", duration: 420, type: "Advanced Yoga", instructions: "Hold headstand for 2-3 minutes. Focus on controlled breathing.", level: 3, instructor: INSTRUCTORS.zio, day: 1 },
    { id: '8', title: "Marathon Kegel Training", duration: 480, type: "Strength", instructions: "30 second holds, 10 second rest. Complete 10 sets.", level: 3, instructor: INSTRUCTORS.mike, day: 6 },
    { id: '9', title: "Advanced Breathing + Movement", duration: 600, type: "Integration", instructions: "Combine breathing techniques with dynamic movements. Full body engagement.", level: 3, instructor: INSTRUCTORS.sarah, day: 7 },
  ],
};

export default function Exercises() {
  const { user } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState<DifficultyLevel>(1);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [activeExercise, setActiveExercise] = useState<ExerciseData | null>(null);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const exercises = EXERCISES_BY_LEVEL[selectedLevel];
  const completedCount = completedExercises.length;
  const progressPercent = (completedCount / exercises.length) * 100;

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
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartExercise = (exercise: ExerciseData) => {
    setActiveExercise(exercise);
    setTimerSeconds(0);
    setIsRunning(true);
  };

  const handlePauseResume = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setTimerSeconds(0);
    setIsRunning(false);
  };

  const handleComplete = () => {
    if (activeExercise && !completedExercises.includes(activeExercise.id)) {
      setCompletedExercises(prev => [...prev, activeExercise.id]);
    }
    setActiveExercise(null);
    setIsRunning(false);
    setTimerSeconds(0);
  };

  // Active Exercise View with Voice & Video Guide
  if (activeExercise) {
    const progress = (timerSeconds / activeExercise.duration) * 100;
    const isComplete = timerSeconds >= activeExercise.duration;

    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="p-6 pt-12 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => setActiveExercise(null)} className="text-muted-foreground">
            <ChevronLeft />
          </Button>
          <span className="text-sm font-medium text-primary">Level {selectedLevel}</span>
          <div className="w-10" />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 pb-24">
          {/* Instructor Card */}
          {activeExercise.instructor && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mb-8 text-center"
            >
              <div className="text-5xl mb-3">{activeExercise.instructor.icon}</div>
              <h3 className="text-white font-bold">{activeExercise.instructor.name}</h3>
              <p className="text-muted-foreground text-sm">{activeExercise.instructor.title}</p>
            </motion.div>
          )}

          {/* Exercise Title */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl font-bold text-white mb-3">{activeExercise.title}</h2>
            <div className="flex gap-2 items-center justify-center flex-wrap">
              <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                {activeExercise.type}
              </span>
              {activeExercise.voiceGuide && (
                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-medium flex items-center gap-1">
                  <Volume2 size={12} /> Voice Guide
                </span>
              )}
            </div>
          </motion.div>

          {/* Timer Circle */}
          <div className="relative w-64 h-64 mb-8">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="8" fill="none" className="text-muted" />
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
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-5xl font-bold text-white">{formatTime(timerSeconds)}</span>
              <span className="text-muted-foreground text-sm">/ {formatTime(activeExercise.duration)}</span>
            </div>
          </div>

          {/* Instructions */}
          <Card className="bg-card/50 border-border p-4 mb-8 max-w-sm">
            <p className="text-muted-foreground text-sm text-center">{activeExercise.instructions}</p>
          </Card>

          {/* Controls */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={handleReset}
              className="border-border hover:border-primary"
            >
              <RotateCcw size={20} />
            </Button>
            <Button
              size="lg"
              onClick={handlePauseResume}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              {isRunning ? <Pause size={20} /> : <Play size={20} />}
            </Button>
            <Button
              size="lg"
              onClick={handleComplete}
              disabled={!isComplete}
              className="bg-green-600 hover:bg-green-700 text-white disabled:opacity-50"
            >
              <CheckCircle size={20} />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Difficulty Level Selection & Exercise List
  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border p-6 pt-12">
        <h1 className="text-2xl font-bold text-white mb-4">Training Programs</h1>
        <div className="flex gap-3 overflow-x-auto no-scrollbar">
          {([
            { level: 1, label: 'BEGINNER' },
            { level: 2, label: 'INTERMEDIATE' },
            { level: 3, label: 'ADVANCED' }
          ] as const).map(({ level, label }) => (
            <Button
              key={level}
              onClick={() => setSelectedLevel(level)}
              variant={selectedLevel === level ? 'default' : 'outline'}
              className={selectedLevel === level ? 'bg-primary text-primary-foreground' : 'border-border'}
            >
              {label}
            </Button>
          ))}
        </div>
      </div>

      <div className="p-6 pb-24">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-muted-foreground">Progress</span>
            <span className="text-sm font-bold text-primary">{completedCount}/{exercises.length}</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>

        {/* Exercises */}
        <div className="space-y-4">
          {exercises.map((exercise, index) => {
            const isCompleted = completedExercises.includes(exercise.id);
            return (
              <motion.div
                key={exercise.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  onClick={() => handleStartExercise(exercise)}
                  className="bg-card border-border hover:border-primary/50 cursor-pointer transition-all overflow-hidden hover:shadow-lg hover:shadow-primary/10"
                >
                  <div className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {exercise.instructor && <span className="text-2xl">{exercise.instructor.icon}</span>}
                          <h3 className="text-white font-bold">{exercise.title}</h3>
                          {isCompleted && <CheckCircle size={18} className="text-green-400" />}
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{exercise.instructor?.name} • {exercise.type}</p>
                        <p className="text-sm text-muted-foreground">{exercise.instructions.substring(0, 60)}...</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border/50">
                      <div className="flex items-center gap-1 text-muted-foreground text-xs">
                        <Clock size={14} />
                        {formatTime(exercise.duration)}
                      </div>
                      {exercise.instructor && (
                        <div className="flex items-center gap-1 text-blue-400 text-xs">
                          <Volume2 size={14} />
                          Voice Guide
                        </div>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-auto text-primary hover:bg-primary/10"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStartExercise(exercise);
                        }}
                      >
                        <Play size={16} />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}