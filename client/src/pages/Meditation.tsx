import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Play, Pause, Volume2, RotateCcw, Wind, Zap } from 'lucide-react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface Meditation {
  id: string;
  title: string;
  duration: number;
  durationLabel: string;
  description: string;
  benefit: string;
  icon: string;
  color: string;
  focusArea: string;
  audioUrl: string;
}

const MEDITATIONS: Meditation[] = [
  {
    id: 'quick-calm',
    title: 'Quick Calm',
    duration: 300,
    durationLabel: '5 min',
    description: 'A short guided meditation perfect for moments of high stress. Immediate relief through focused breathing.',
    benefit: 'Reduces anxiety & increases focus',
    icon: '🧘‍♂️',
    color: 'from-[#F2B43B]',
    focusArea: 'Breathing & Grounding',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 'deep-relax',
    title: 'Deep Relaxation',
    duration: 900,
    durationLabel: '15 min',
    description: 'A comprehensive guided meditation combining body scan, breathing, and visualization techniques.',
    benefit: 'Complete stress relief & better sleep',
    icon: '🌙',
    color: 'from-[#1A66FF]',
    focusArea: 'Full Body Relaxation',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 'focus-energy',
    title: 'Focus & Energy',
    duration: 600,
    durationLabel: '10 min',
    description: 'Energizing meditation to boost mental clarity and prepare for important tasks or conversations.',
    benefit: 'Improves concentration & confidence',
    icon: '⚡',
    color: 'from-[#0E4B91]',
    focusArea: 'Mental Clarity',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  {
    id: 'sleep-prep',
    title: 'Sleep Preparation',
    duration: 1200,
    durationLabel: '20 min',
    description: 'Deep guided meditation designed to prepare your mind and body for a restful, deep sleep.',
    benefit: 'Improves sleep quality & duration',
    icon: '😴',
    color: 'from-violet-500',
    focusArea: 'Sleep & Rest',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  },
  {
    id: 'stress-relief',
    title: 'Stress Relief',
    duration: 800,
    durationLabel: '13 min',
    description: 'Targeted meditation to release tension, manage cortisol levels, and restore inner peace.',
    benefit: 'Lowers stress hormones',
    icon: '🕉️',
    color: 'from-emerald-500',
    focusArea: 'Tension Release',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3'
  },
  {
    id: 'confidence-boost',
    title: 'Confidence Boost',
    duration: 700,
    durationLabel: '12 min',
    description: 'Build self-confidence and emotional resilience with this empowering meditation.',
    benefit: 'Increases self-assurance',
    icon: '💪',
    color: 'from-orange-500',
    focusArea: 'Mental Strength',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3'
  },
];

interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
}

export default function Meditation() {
  const [, setLocation] = useLocation();
  const [selectedMeditation, setSelectedMeditation] = useState<Meditation | null>(null);
  const [playerState, setPlayerState] = useState<PlayerState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
  });
  const [volume, setVolume] = useState(100);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (selectedMeditation && audioRef.current) {
      setPlayerState(prev => ({
        ...prev,
        duration: selectedMeditation.duration
      }));
    }
  }, [selectedMeditation]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setPlayerState(prev => ({
        ...prev,
        currentTime: Math.floor(audio.currentTime)
      }));
    };

    const handleEnded = () => {
      setPlayerState(prev => ({
        ...prev,
        isPlaying: false,
        currentTime: 0
      }));
    };

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (playerState.isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setPlayerState(prev => ({
        ...prev,
        isPlaying: !prev.isPlaying
      }));
    }
  };

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setPlayerState(prev => ({
        ...prev,
        currentTime: 0,
        isPlaying: false
      }));
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setPlayerState(prev => ({
        ...prev,
        currentTime: time
      }));
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (selectedMeditation) {
    return (
      <div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-[#0A1A2F]/95 backdrop-blur-sm border-b border-[#F2B43B]/20 px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => setSelectedMeditation(null)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            data-testid="button-back-meditation"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          <h1 className="text-lg font-bold text-white flex-1">{selectedMeditation.title}</h1>
        </div>

        {/* Meditation Player */}
        <div className="px-6 py-8 space-y-8">
          {/* Large Icon Display */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100 }}
            className="flex justify-center"
          >
            <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${selectedMeditation.color} to-transparent flex items-center justify-center text-7xl shadow-2xl`}>
              {selectedMeditation.icon}
            </div>
          </motion.div>

          {/* Title & Description */}
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-white">{selectedMeditation.title}</h2>
            <p className="text-[#B0C4DE]">{selectedMeditation.description}</p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <Zap size={16} className="text-[#F2B43B]" />
              <p className="text-sm font-semibold text-[#F2B43B]">{selectedMeditation.benefit}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max={playerState.duration}
              value={playerState.currentTime}
              onChange={handleSliderChange}
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-[#F2B43B]"
              data-testid="slider-meditation-progress"
            />
            <div className="flex justify-between text-sm text-[#B0C4DE]">
              <span>{formatTime(playerState.currentTime)}</span>
              <span>{formatTime(playerState.duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={handleReset}
              className="p-3 hover:bg-white/10 rounded-full transition-colors"
              data-testid="button-reset-meditation"
            >
              <RotateCcw size={24} className="text-[#B0C4DE]" />
            </button>

            <button
              onClick={togglePlay}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-[#F2B43B] to-[#FFC857] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
              data-testid="button-play-meditation"
            >
              {playerState.isPlaying ? (
                <Pause size={48} className="text-[#0A1A2F]" fill="currentColor" />
              ) : (
                <Play size={48} className="text-[#0A1A2F] ml-2" fill="currentColor" />
              )}
            </button>

            <div className="p-3 hover:bg-white/10 rounded-full transition-colors cursor-pointer">
              <Volume2 size={24} className="text-[#B0C4DE]" />
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-gradient-to-br from-[#F2B43B]/20 to-transparent border border-[#F2B43B]/30 rounded-xl p-4">
              <p className="text-xs text-[#B0C4DE] mb-1">Duration</p>
              <p className="text-2xl font-bold text-white">{selectedMeditation.durationLabel}</p>
            </div>
            <div className="bg-gradient-to-br from-[#1A66FF]/20 to-transparent border border-[#1A66FF]/30 rounded-xl p-4">
              <p className="text-xs text-[#B0C4DE] mb-1">Focus</p>
              <p className="text-lg font-bold text-white">{selectedMeditation.focusArea}</p>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-gradient-to-r from-[#1A66FF]/20 to-[#0E4B91]/20 border border-[#1A66FF]/40 rounded-xl p-4">
            <h3 className="text-lg font-bold text-white mb-3">💡 Tips for Best Results</h3>
            <ul className="space-y-2 text-sm text-[#B0C4DE]">
              <li>✓ Find a quiet, comfortable space</li>
              <li>✓ Use headphones or external speakers</li>
              <li>✓ Practice daily for best results</li>
              <li>✓ Avoid distractions during meditation</li>
            </ul>
          </div>
        </div>

        {/* Hidden Audio Element */}
        <audio ref={audioRef} src={selectedMeditation.audioUrl} />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      {/* Header */}
      <div className="pt-8 px-6 pb-6">
        <button
          onClick={() => setLocation('/dashboard')}
          className="mb-4 p-2 hover:bg-white/10 rounded-lg transition-colors inline-flex items-center gap-2"
          data-testid="button-back-to-dashboard"
        >
          <ChevronLeft size={20} className="text-white" />
          <span className="text-sm text-[#B0C4DE]">Back</span>
        </button>
        <h1 className="text-4xl font-bold text-white mb-2">🧘 Guided Meditations</h1>
        <p className="text-[#B0C4DE]">Short, powerful meditations for stress relief & relaxation</p>
      </div>

      {/* Meditations Grid */}
      <div className="px-6 space-y-4">
        {MEDITATIONS.map((meditation, idx) => (
          <motion.button
            key={meditation.id}
            onClick={() => setSelectedMeditation(meditation)}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="w-full text-left group"
            data-testid={`button-meditation-${meditation.id}`}
          >
            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${meditation.color} to-transparent border border-white/10 group-hover:border-white/30 transition-all p-6`}>
              {/* Decorative gradient blob */}
              <div className={`absolute -right-20 -top-20 w-40 h-40 rounded-full blur-3xl opacity-30 ${meditation.color === 'from-[#F2B43B]' ? 'bg-[#F2B43B]' : meditation.color === 'from-[#1A66FF]' ? 'bg-[#1A66FF]' : 'bg-green-500'}`} />

              <div className="relative z-10 flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-4xl">{meditation.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{meditation.title}</h3>
                      <p className="text-sm text-white/80">{meditation.durationLabel}</p>
                    </div>
                  </div>
                  <p className="text-sm text-white/70 mb-3">{meditation.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold text-white">
                      {meditation.benefit}
                    </span>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/70">
                      {meditation.focusArea}
                    </span>
                  </div>
                </div>
                <div className="flex-shrink-0 ml-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-all">
                    <Play size={20} className="text-white ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Bottom Info */}
      <div className="px-6 mt-8 p-4 mx-6 bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/40 rounded-xl">
        <p className="text-sm text-[#B0C4DE] text-center">
          💚 Practice meditation daily for 30 days to experience lasting benefits on stress, focus, and sleep quality.
        </p>
      </div>
    </div>
  );
}
