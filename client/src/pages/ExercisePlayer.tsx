import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const exerciseDatabase: any = {
  'kegel-0': { name: 'Pelvic Floor Clench', duration: '00:30', benefits: ['Strengthens pelvic floor', 'Improves control', 'Increases endurance'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'kegel-1': { name: 'Quick Pulses', duration: '00:30', benefits: ['Rapid muscle engagement', 'Builds responsiveness', 'Enhances sensitivity'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'kegel-2': { name: 'Hold & Release', duration: '00:45', benefits: ['Develops strength', 'Improves stamina', 'Builds confidence'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'kegel-3': { name: 'Progressive Holds', duration: '01:00', benefits: ['Advanced training', 'Maximum endurance', 'Peak performance'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'breathing-0': { name: 'Box Breathing', duration: '00:20', benefits: ['Reduces anxiety', 'Improves focus', 'Calms nervous system'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'breathing-1': { name: '4-7-8 Breathing', duration: '00:20', benefits: ['Deep relaxation', 'Stress relief', 'Mental clarity'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'breathing-2': { name: 'Diaphragm Breathing', duration: '00:30', benefits: ['Oxygen flow', 'Core engagement', 'Better control'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'yoga-0': { name: "Celebate's Pose", duration: '00:30', benefits: ['Pelvic alignment', 'Core stability', 'Mindfulness'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'yoga-1': { name: 'Head-to-Knee Forward Bend', duration: '00:30', benefits: ['Flexibility', 'Blood circulation', 'Tension relief'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'yoga-2': { name: 'Kapalbhati Pranayama', duration: '00:30', benefits: ['Energy boost', 'Mental clarity', 'Detoxification'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'yoga-3': { name: 'Thunderbolt Pose', duration: '00:40', benefits: ['Digestion aid', 'Flexibility', 'Grounding'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
  'yoga-4': { name: 'Hero Pose', duration: '00:40', benefits: ['Quad strength', 'Hip flexibility', 'Mental focus'], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' }
};

export default function ExercisePlayer() {
  const [, setLocation] = useLocation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const dayNumber = parseInt(new URLSearchParams(window.location.search).get('day') || '1');
  const exerciseId = new URLSearchParams(window.location.search).get('exercise') || 'kegel-0';
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);

  const exercise = exerciseDatabase[exerciseId] || { name: 'Exercise', duration: '00:30', benefits: [], videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' };
  const totalSeconds = parseInt(exercise.duration.split(':')[0]) * 60 + parseInt(exercise.duration.split(':')[1]);

  useEffect(() => {
    if (videoRef.current && isPlaying && !isCompleted) {
      videoRef.current.play().catch(() => {
        console.log('Auto-play failed, may need user interaction');
      });
    }
  }, [isPlaying, isCompleted]);

  useEffect(() => {
    if (!isPlaying || isCompleted) return;

    const timer = setTimeout(() => {
      if (timeLeft > 1) {
        setTimeLeft(timeLeft - 1);
      } else {
        setIsCompleted(true);
        setIsPlaying(false);
        if (videoRef.current) {
          videoRef.current.pause();
        }
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft, isPlaying, isCompleted]);

  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full bg-white min-h-screen pb-20">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setLocation(`/exercise-list?day=${dayNumber}`)}
          className="p-2 hover:bg-gray-100 rounded-lg"
          data-testid="button-back"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-gray-800">{exercise.name}</h1>
          <p className="text-xs text-gray-600">Day {dayNumber}</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* VIDEO PLAYER */}
        <video
          ref={videoRef}
          src={exercise.videoUrl}
          className="w-full rounded-xl aspect-video bg-gray-900 object-cover"
          loop
          playsInline
          data-testid="video-player"
        />

        {/* TIMER */}
        <div className="flex flex-col items-center gap-4">
          {/* PROGRESS BAR */}
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-blue-600"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* COUNTDOWN */}
          <motion.div
            className="text-6xl font-bold text-blue-600"
            animate={isCompleted ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: isCompleted ? 1 : 0 }}
          >
            {formatTime(timeLeft)}
          </motion.div>

          {/* STATUS */}
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="text-5xl">✅</div>
              <p className="text-lg font-bold text-green-600">Exercise Completed!</p>
            </motion.div>
          )}
        </div>

        {/* PLAY/PAUSE */}
        {!isCompleted && (
          <div className="flex gap-3">
            <button
              onClick={() => {
                setIsPlaying(!isPlaying);
                if (videoRef.current) {
                  if (!isPlaying) {
                    videoRef.current.play();
                  } else {
                    videoRef.current.pause();
                  }
                }
              }}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors"
              data-testid="button-play-pause"
            >
              {isPlaying ? '⏸ PAUSE' : '▶ PLAY'}
            </button>
          </div>
        )}

        {/* BENEFITS */}
        <div>
          <h3 className="text-sm font-bold text-gray-800 mb-3">Benefits:</h3>
          <div className="space-y-2">
            {exercise.benefits.map((benefit: string, idx: number) => (
              <div key={idx} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                <span className="text-lg">✨</span>
                <span className="text-sm text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* INSTRUCTIONS */}
        <div>
          <h3 className="text-sm font-bold text-gray-800 mb-3">Instructions:</h3>
          <div className="p-3 bg-blue-50 rounded-lg text-sm text-gray-700 space-y-2">
            <p>• Focus on proper form</p>
            <p>• Breathe naturally throughout</p>
            <p>• Listen to your body</p>
            <p>• Rest as needed between reps</p>
          </div>
        </div>

        {/* NEXT BUTTON */}
        {isCompleted && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setLocation(`/exercise-list?day=${dayNumber}`)}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-lg text-lg transition-colors"
            data-testid="button-next-exercise"
          >
            NEXT EXERCISE
          </motion.button>
        )}
      </div>
    </div>
  );
}
