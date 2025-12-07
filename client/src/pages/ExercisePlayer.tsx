import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { ChevronLeft, Sparkles, Play, Pause } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';

import kegelGif1 from '@assets/From_KlickPin_CF_Butterfly_Hip_Thrust___Ejercicio_para_crecer__1765138831045.gif';
import kegelGif2 from '@assets/396eb8e10ae03320e718152d6a743206_1765138890455.gif';
import kegelGif3 from '@assets/From_KlickPin_CF_Sumo_Squat_vs_Regular_Squat___Best_body_weigh_1765138831050.gif';
import kegelGif4 from '@assets/From_KlickPin_CF_Bear_Crawl_Squat_in_2025___Hiit_workout_Fat_b_1765138831043.gif';

import breathingGif1 from '@assets/From_KlickPin_CF_exercise___Abs_workout_Workout_Core_workout_1765138831046.gif';
import breathingGif2 from '@assets/From_KlickPin_CF_GQs_Ultimate_Guide_to_Getting_Shredded_Abs____1765138831048.gif';
import breathingGif3 from '@assets/From_KlickPin_CF_8_Exercises_to_Target_Your_Lower_Tummy___Plan_1765138264498.gif';

import yogaGif1 from '@assets/From_KlickPin_CF_11_ejercicios_de_peso_corporal_para_desarroll_1765138264501.gif';
import yogaGif2 from '@assets/From_KlickPin_CF_19_Sit-Up_Variations_to_Spice_Up_Your_Core_Wo_1765138264503.gif';
import yogaGif3 from '@assets/From_KlickPin_CF_19_Sit-Up_Variations_to_Spice_Up_Your_Core_Wo_1765138264504.gif';
import yogaGif4 from '@assets/From_KlickPin_CF_19_Sit-Up_Variations_to_Spice_Up_Your_Core_Wo_1765138264505.gif';
import yogaGif5 from '@assets/From_KlickPin_CF_Jumping_jacks___Rutinas_de_entrenamiento_Ejer_1765138831050.gif';

const kegelGifs = [kegelGif1, kegelGif2, kegelGif3, kegelGif4];
const breathingGifs = [breathingGif1, breathingGif2, breathingGif3];
const yogaGifs = [yogaGif1, yogaGif2, yogaGif3, yogaGif4, yogaGif5];

const FREE_TRIAL_DAYS = 3;

const getExerciseGif = (type: string, index: number): string => {
  if (type === 'kegel') {
    return kegelGifs[index % kegelGifs.length];
  } else if (type === 'breathing') {
    return breathingGifs[index % breathingGifs.length];
  } else {
    return yogaGifs[index % yogaGifs.length];
  }
};

const exerciseDatabase: any = {
  'kegel-0': { name: 'Pelvic Floor Awareness', type: 'kegel', duration: '00:20', benefits: ['Muscle identification', 'Body awareness', 'Foundation building'] },
  'kegel-1': { name: 'Pelvic Floor Clench', type: 'kegel', duration: '00:30', benefits: ['Strengthens pelvic floor', 'Improves control', 'Increases endurance'] },
  'kegel-2': { name: 'Gentle Floor Clench', type: 'kegel', duration: '00:25', benefits: ['Basic activation', 'Gentle strengthening', 'Building awareness'] },
  'kegel-3': { name: 'Light Quick Pulses', type: 'kegel', duration: '00:20', benefits: ['Muscle awareness', 'Quick engagement', 'Responsiveness'] },
  'kegel-4': { name: 'Quick Pulses', type: 'kegel', duration: '00:30', benefits: ['Rapid muscle engagement', 'Builds responsiveness', 'Enhances sensitivity'] },
  'kegel-5': { name: 'Hold & Release', type: 'kegel', duration: '00:45', benefits: ['Develops strength', 'Improves stamina', 'Builds confidence'] },
  'kegel-6': { name: 'Elevator Kegels', type: 'kegel', duration: '00:40', benefits: ['Progressive contraction', 'Control mastery', 'Advanced technique'] },
  'kegel-7': { name: 'Progressive Holds', type: 'kegel', duration: '01:00', benefits: ['Maximum strength', 'Ultimate endurance', 'Peak performance'] },
  'kegel-8': { name: 'Power Kegels', type: 'kegel', duration: '00:45', benefits: ['Peak performance', 'Maximum power', 'Elite control'] },
  'kegel-9': { name: 'Sustained Contraction', type: 'kegel', duration: '01:15', benefits: ['Ultimate endurance', 'Long-term strength', 'Mastery level'] },
  'kegel-10': { name: 'Rapid Fire Protocol', type: 'kegel', duration: '00:50', benefits: ['Speed and control', 'Quick response', 'Advanced training'] },
  'kegel-11': { name: 'Reverse Kegel Basics', type: 'kegel', duration: '00:30', benefits: ['Muscle relaxation', 'Tension release', 'Balance training'] },
  'kegel-12': { name: 'Pelvic Floor Relaxation', type: 'kegel', duration: '00:35', benefits: ['Tension release', 'Relaxation mastery', 'Control balance'] },
  'kegel-13': { name: 'Deep Relaxation Hold', type: 'kegel', duration: '00:45', benefits: ['Complete relaxation', 'Deep release', 'Mind-body connection'] },
  'breathing-0': { name: 'Box Breathing', type: 'breathing', duration: '00:20', benefits: ['Reduces anxiety', 'Improves focus', 'Calms nervous system'] },
  'breathing-1': { name: '4-7-8 Breathing', type: 'breathing', duration: '00:25', benefits: ['Deep relaxation', 'Stress relief', 'Mental clarity'] },
  'breathing-2': { name: 'Diaphragm Breathing', type: 'breathing', duration: '00:30', benefits: ['Oxygen flow', 'Core engagement', 'Better control'] },
  'breathing-3': { name: 'Rhythmic Breathing', type: 'breathing', duration: '00:25', benefits: ['Arousal awareness', 'Timing control', 'Body rhythm'] },
  'breathing-4': { name: 'Deep Ocean Breath', type: 'breathing', duration: '00:30', benefits: ['Control practice', 'Calm focus', 'Stress release'] },
  'breathing-5': { name: 'Alternate Nostril Breathing', type: 'breathing', duration: '00:30', benefits: ['Balance', 'Mental clarity', 'Energy alignment'] },
  'breathing-6': { name: 'Kapalbhati Pranayama', type: 'breathing', duration: '00:30', benefits: ['Energy boost', 'Vitality', 'Detoxification'] },
  'breathing-7': { name: 'Bhastrika Breathing', type: 'breathing', duration: '00:25', benefits: ['Vitality boost', 'Energy surge', 'Awakening'] },
  'breathing-8': { name: 'Breath of Fire', type: 'breathing', duration: '00:20', benefits: ['Activation', 'Energy boost', 'Core engagement'] },
  'breathing-9': { name: 'Grounding Breath', type: 'breathing', duration: '00:25', benefits: ['Anxiety relief', 'Grounding', 'Presence'] },
  'breathing-10': { name: 'Progressive Relaxation Breath', type: 'breathing', duration: '00:40', benefits: ['Tension release', 'Deep calm', 'Body awareness'] },
  'breathing-11': { name: 'Calming Wave Breath', type: 'breathing', duration: '00:30', benefits: ['Peace', 'Serenity', 'Stress relief'] },
  'breathing-12': { name: 'Arousal Control Breath', type: 'breathing', duration: '00:35', benefits: ['Timing control', 'Arousal awareness', 'Mastery'] },
  'yoga-0': { name: "Celebate's Pose", type: 'yoga', duration: '00:30', benefits: ['Pelvic alignment', 'Core stability', 'Mindfulness'] },
  'yoga-1': { name: 'Head-to-Knee Forward Bend', type: 'yoga', duration: '00:30', benefits: ['Hamstring stretch', 'Blood circulation', 'Tension relief'] },
  'yoga-2': { name: 'Kapalbhati Pranayama', type: 'yoga', duration: '00:30', benefits: ['Energy boost', 'Mental clarity', 'Detoxification'] },
  'yoga-3': { name: 'Thunderbolt Pose', type: 'yoga', duration: '00:40', benefits: ['Pelvic stability', 'Digestion aid', 'Grounding'] },
  'yoga-4': { name: 'Hero Pose', type: 'yoga', duration: '00:40', benefits: ['Hip flexibility', 'Quad strength', 'Mental focus'] },
  'yoga-5': { name: "Child's Pose", type: 'yoga', duration: '00:45', benefits: ['Deep relaxation', 'Stress relief', 'Back stretch'] },
  'yoga-6': { name: 'Downward Dog', type: 'yoga', duration: '00:45', benefits: ['Blood circulation', 'Full body stretch', 'Energy boost'] },
  'yoga-7': { name: 'Mountain Pose', type: 'yoga', duration: '00:20', benefits: ['Grounding', 'Posture alignment', 'Body awareness'] },
  'yoga-8': { name: 'Warrior Pose I', type: 'yoga', duration: '00:45', benefits: ['Strength building', 'Focus', 'Power stance'] },
  'yoga-9': { name: 'Warrior Pose II', type: 'yoga', duration: '00:40', benefits: ['Power stance', 'Hip opening', 'Confidence'] },
  'yoga-10': { name: 'Cat-Cow Pose', type: 'yoga', duration: '00:40', benefits: ['Spine relaxation', 'Flexibility', 'Breath sync'] },
  'yoga-11': { name: 'Bridge Pose', type: 'yoga', duration: '00:40', benefits: ['Pelvic blood flow', 'Core strength', 'Back health'] },
  'yoga-12': { name: 'Legs Up The Wall', type: 'yoga', duration: '01:00', benefits: ['Venous return', 'Relaxation', 'Circulation boost'] },
  'yoga-13': { name: 'Shoulder Stand', type: 'yoga', duration: '00:45', benefits: ['Circulation boost', 'Thyroid stimulation', 'Inversion benefits'] },
  'yoga-14': { name: 'Bound Angle Pose', type: 'yoga', duration: '00:45', benefits: ['Groin opening', 'Hip flexibility', 'Inner peace'] },
  'yoga-15': { name: 'Garland Pose', type: 'yoga', duration: '00:35', benefits: ['Pelvic floor stretch', 'Hip opening', 'Grounding'] },
  'yoga-16': { name: 'Corpse Pose', type: 'yoga', duration: '01:30', benefits: ['Complete relaxation', 'Stress release', 'Integration'] },
  'yoga-17': { name: 'Forward Fold', type: 'yoga', duration: '00:30', benefits: ['Tension release', 'Hamstring stretch', 'Calm mind'] },
  'yoga-18': { name: 'Plank Pose', type: 'yoga', duration: '00:30', benefits: ['Core activation', 'Full body strength', 'Stability'] },
  'yoga-19': { name: 'Boat Pose', type: 'yoga', duration: '00:25', benefits: ['Core power', 'Balance', 'Abdominal strength'] },
  'yoga-20': { name: 'Chair Pose', type: 'yoga', duration: '00:30', benefits: ['Lower body strength', 'Endurance', 'Focus'] },
  'yoga-21': { name: 'Pigeon Pose', type: 'yoga', duration: '00:45', benefits: ['Hip opening', 'Flexibility', 'Tension release'] },
  'yoga-22': { name: 'Seated Forward Bend', type: 'yoga', duration: '00:40', benefits: ['Back stretch', 'Hamstring flexibility', 'Calm'] },
  'yoga-23': { name: 'Supine Twist', type: 'yoga', duration: '00:35', benefits: ['Spine mobility', 'Detox', 'Relaxation'] },
  'yoga-24': { name: 'Sun Salutation A', type: 'yoga', duration: '01:30', benefits: ['Full body activation', 'Energy flow', 'Warm up'] },
  'yoga-25': { name: 'Triangle Pose', type: 'yoga', duration: '00:35', benefits: ['Energy flow', 'Side stretch', 'Balance'] },
};

export default function ExercisePlayer() {
  const { isSubscribed } = useApp();
  const [, setLocation] = useLocation();
  
  const params = new URLSearchParams(window.location.search);
  const dayNumber = parseInt(params.get('day') || '1');
  const exerciseId = params.get('exercise') || 'kegel-0';
  const urlExerciseName = params.get('name') || '';
  const urlExerciseType = (params.get('type') || 'kegel') as 'kegel' | 'breathing' | 'yoga';
  const exerciseIdx = parseInt(params.get('idx') || '0');
  
  const exerciseData = exerciseDatabase[exerciseId] || { 
    name: decodeURIComponent(urlExerciseName) || 'Exercise', 
    type: urlExerciseType, 
    duration: '00:30', 
    benefits: ['Follow along with the animation', 'Focus on proper form', 'Breathe naturally'] 
  };
  
  const exercise = {
    ...exerciseData,
    gifUrl: getExerciseGif(exerciseData.type, exerciseIdx)
  };
  
  const totalSeconds = parseInt(exercise.duration.split(':')[0]) * 60 + parseInt(exercise.duration.split(':')[1]);
  
  const [timeLeft, setTimeLeft] = useState(totalSeconds);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    setTimeLeft(totalSeconds);
    setIsCompleted(false);
    setIsPlaying(false);
  }, [exerciseId, totalSeconds]);

  useEffect(() => {
    if (!isPlaying || isCompleted) return;

    const timer = setTimeout(() => {
      if (timeLeft > 1) {
        setTimeLeft(timeLeft - 1);
      } else {
        setIsCompleted(true);
        setIsPlaying(false);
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
    <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] min-h-screen pb-28">
      <div className="sticky top-0 z-40 bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] border-b border-white/10 px-4 py-3 flex items-center gap-3 shadow-sm">
        <button
          onClick={() => setLocation(`/exercise-list?day=${dayNumber}`)}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          data-testid="button-back-exercises"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <div>
          <h1 className="text-xl font-bold text-white">{exercise.name}</h1>
          <p className="text-xs text-white/80">Day {dayNumber}</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {!isSubscribed && dayNumber <= FREE_TRIAL_DAYS && (
          <div className="mb-4 p-3 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span className="text-amber-200 text-sm">Free Trial Day {dayNumber}</span>
              <Button
                onClick={() => setLocation('/subscription')}
                className="ml-auto bg-amber-500 hover:bg-amber-600 text-white text-xs px-2 py-1 h-auto rounded-lg"
              >
                Upgrade
              </Button>
            </div>
          </div>
        )}

        <div className="relative w-full rounded-2xl aspect-square bg-white shadow-lg overflow-hidden">
          {!isSubscribed && dayNumber > FREE_TRIAL_DAYS ? (
            <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-amber-900/50 to-gray-900">
              <div className="w-16 h-16 bg-amber-500/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-amber-400" />
              </div>
              <div className="text-center px-6">
                <p className="text-white font-bold text-lg mb-2">Premium Content</p>
                <p className="text-gray-300 text-sm mb-6">Day {dayNumber} exercises require PrimeMen Pro</p>
              </div>
              <Button
                onClick={() => setLocation('/subscription')}
                className="px-8 py-3 bg-amber-500 text-white font-bold rounded-lg hover:bg-amber-600 transition-colors"
              >
                Upgrade to Pro
              </Button>
            </div>
          ) : (
            <img 
              src={exercise.gifUrl} 
              alt={exercise.name}
              className="w-full h-full object-contain"
              data-testid="exercise-gif"
            />
          )}
        </div>

        <div className="flex flex-col items-center gap-4 bg-gradient-to-b from-[#0D2847] to-[#0A1A2F] p-6 rounded-2xl border border-white/10">
          <div className="w-full space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-white/80">Progress</span>
              <span className="text-white/80">{Math.round(progress)}%</span>
            </div>
            <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 shadow-md transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="text-7xl font-bold text-blue-400 font-mono">
            {formatTime(timeLeft)}
          </div>

          {isCompleted && (
            <div className="flex flex-col items-center gap-3 pt-4">
              <div className="text-6xl animate-bounce">✅</div>
              <p className="text-xl font-bold text-green-400">Excellent Work!</p>
              <p className="text-sm text-white/80">Exercise completed</p>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-green-900/30 to-green-900/10 p-4 rounded-xl border border-green-500/20">
          <h3 className="text-sm font-bold text-green-300 mb-3 flex items-center gap-2">
            <span>✨</span> Benefits
          </h3>
          <div className="space-y-2">
            {exercise.benefits.map((benefit: string, idx: number) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-green-400 font-bold">•</span>
                <span className="text-sm text-white/90">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-900/30 to-blue-900/10 p-4 rounded-xl border border-blue-500/20">
          <h3 className="text-sm font-bold text-blue-300 mb-3 flex items-center gap-2">
            <span>📝</span> Instructions
          </h3>
          <div className="text-sm text-white/90 space-y-2">
            <p className="flex items-start gap-2"><span>✓</span> <span>Follow along with the animation</span></p>
            <p className="flex items-start gap-2"><span>✓</span> <span>Focus on proper form</span></p>
            <p className="flex items-start gap-2"><span>✓</span> <span>Breathe naturally throughout</span></p>
            <p className="flex items-start gap-2"><span>✓</span> <span>Stop if you feel any discomfort</span></p>
          </div>
        </div>

        {!isCompleted && (
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-full py-4 rounded-full font-bold text-lg bg-[#2962ff] hover:bg-[#1e4bd8] text-white transition-colors shadow-xl shadow-blue-500/25 flex items-center justify-center gap-2"
            data-testid="button-toggle-play"
          >
            {isPlaying ? (
              <>
                <Pause className="w-6 h-6" />
                PAUSE
              </>
            ) : (
              <>
                <Play className="w-6 h-6" />
                {timeLeft === totalSeconds ? 'START EXERCISE' : 'RESUME'}
              </>
            )}
          </button>
        )}

        {isCompleted && (
          <button
            onClick={() => setLocation(`/exercise-list?day=${dayNumber}`)}
            className="w-full py-4 rounded-full font-bold text-lg bg-green-600 hover:bg-green-700 text-white transition-colors"
            data-testid="button-back-to-list"
          >
            BACK TO EXERCISES
          </button>
        )}
      </div>
    </div>
  );
}
