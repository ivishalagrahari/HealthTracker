import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Play, Pause, Volume2, RotateCcw, Zap, Loader2 } from 'lucide-react';
import { useLocation } from 'wouter';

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
    duration: 180, 
    durationLabel: '3 min', 
    description: 'A short ambient meditation session perfect for moments of high stress. Close your eyes, breathe deeply, and let the calming music restore your peace.', 
    benefit: 'Reduces anxiety & increases focus', 
    icon: '🧘‍♂️', 
    color: 'from-[#F2B43B]', 
    focusArea: 'Breathing & Grounding', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/10/08/audio_c2fcf2f5a7.mp3'
  },
  { 
    id: 'deep-relax', 
    title: 'Deep Relaxation', 
    duration: 600, 
    durationLabel: '10 min', 
    description: 'A comprehensive ambient soundscape for deep relaxation. Let the gentle tones wash away tension as you practice body awareness.', 
    benefit: 'Complete stress relief & better sleep', 
    icon: '🌙', 
    color: 'from-[#1A66FF]', 
    focusArea: 'Full Body Relaxation', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/09/10/audio_6e5d7d1912.mp3'
  },
  { 
    id: 'focus-energy', 
    title: 'Focus & Energy', 
    duration: 480, 
    durationLabel: '8 min', 
    description: 'Energizing ambient music to boost mental clarity and presence. Perfect for starting your day with intention and focus.', 
    benefit: 'Improves concentration & confidence', 
    icon: '⚡', 
    color: 'from-[#0E4B91]', 
    focusArea: 'Mental Clarity', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/11/14/audio_185c63dbe4.mp3'
  },
  { 
    id: 'sleep-prep', 
    title: 'Sleep Preparation', 
    duration: 720, 
    durationLabel: '12 min', 
    description: 'Gentle, soothing ambient music designed to prepare your mind and body for restful, restorative sleep.', 
    benefit: 'Improves sleep quality & duration', 
    icon: '😴', 
    color: 'from-violet-500', 
    focusArea: 'Sleep & Rest', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/08/08/audio_ad5bd67abb.mp3'
  },
  { 
    id: 'stress-relief', 
    title: 'Stress Relief', 
    duration: 360, 
    durationLabel: '6 min', 
    description: 'Calming ambient session for tension release. Let go of physical and mental stress as the peaceful sounds guide you to serenity.', 
    benefit: 'Lowers stress hormones', 
    icon: '🕉️', 
    color: 'from-emerald-500', 
    focusArea: 'Tension Release', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/07/30/audio_3c83fc0f21.mp3'
  },
  { 
    id: 'confidence-boost', 
    title: 'Confidence Boost', 
    duration: 540, 
    durationLabel: '9 min', 
    description: 'Uplifting ambient meditation to build self-confidence, emotional resilience and inner strength through positive energy.', 
    benefit: 'Increases self-assurance', 
    icon: '💪', 
    color: 'from-orange-500', 
    focusArea: 'Mental Strength', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/06/11/audio_4b5f3c8a47.mp3'
  },
];

export default function Meditation() {
  const [, setLocation] = useLocation();
  const [selectedMeditation, setSelectedMeditation] = useState<Meditation | null>(null);
  const [playerState, setPlayerState] = useState({ isPlaying: false, currentTime: 0, duration: 0, isLoading: false });
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (selectedMeditation) {
      setPlayerState({ isPlaying: false, currentTime: 0, duration: selectedMeditation.duration, isLoading: false });
    }
  }, [selectedMeditation]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setPlayerState(prev => ({ ...prev, currentTime: Math.floor(audio.currentTime) }));
    const handleEnded = () => setPlayerState(prev => ({ ...prev, isPlaying: false, currentTime: 0 }));
    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration)) {
        setPlayerState(prev => ({ ...prev, duration: Math.floor(audio.duration), isLoading: false }));
      }
    };
    const handleWaiting = () => setPlayerState(prev => ({ ...prev, isLoading: true }));
    const handleCanPlay = () => setPlayerState(prev => ({ ...prev, isLoading: false }));

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('canplay', handleCanPlay);
    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('canplay', handleCanPlay);
    };
  }, [selectedMeditation]);

  const togglePlay = async () => {
    if (audioRef.current) {
      if (playerState.isPlaying) {
        audioRef.current.pause();
        setPlayerState(prev => ({ ...prev, isPlaying: false }));
      } else {
        setPlayerState(prev => ({ ...prev, isLoading: true }));
        try {
          await audioRef.current.play();
          setPlayerState(prev => ({ ...prev, isPlaying: true, isLoading: false }));
        } catch (error) {
          setPlayerState(prev => ({ ...prev, isLoading: false }));
          console.error('Audio playback error:', error);
        }
      }
    }
  };

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      setPlayerState(prev => ({ ...prev, currentTime: 0, isPlaying: false }));
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      setPlayerState(prev => ({ ...prev, currentTime: time }));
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
        <div className="sticky top-0 z-20 bg-[#0A1A2F]/95 backdrop-blur-sm border-b border-[#F2B43B]/20 px-6 py-4 flex items-center gap-4">
          <button onClick={() => setSelectedMeditation(null)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <ChevronLeft size={24} className="text-white" />
          </button>
          <h1 className="text-lg font-bold text-white flex-1">{selectedMeditation.title}</h1>
        </div>

        <div className="px-6 py-8 space-y-8">
          <div className="flex justify-center">
            <div className={`w-32 h-32 rounded-full bg-gradient-to-br ${selectedMeditation.color} to-transparent flex items-center justify-center text-7xl shadow-2xl`}>
              {selectedMeditation.icon}
            </div>
          </div>

          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-white">{selectedMeditation.title}</h2>
            <p className="text-[#B0C4DE]">{selectedMeditation.description}</p>
            <div className="flex items-center justify-center gap-2 pt-2">
              <Zap size={16} className="text-[#F2B43B]" />
              <p className="text-sm font-semibold text-[#F2B43B]">{selectedMeditation.benefit}</p>
            </div>
          </div>

          <div className="space-y-3">
            <input
              type="range"
              min="0"
              max={playerState.duration}
              value={playerState.currentTime}
              onChange={handleSliderChange}
              className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-[#F2B43B]"
            />
            <div className="flex justify-between text-sm text-[#B0C4DE]">
              <span>{formatTime(playerState.currentTime)}</span>
              <span>{formatTime(playerState.duration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-6">
            <button onClick={handleReset} className="p-3 hover:bg-white/10 rounded-full transition-colors">
              <RotateCcw size={24} className="text-[#B0C4DE]" />
            </button>

            <button 
              onClick={togglePlay} 
              disabled={playerState.isLoading}
              className="w-24 h-24 rounded-full bg-gradient-to-br from-[#F2B43B] to-[#FFC857] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform disabled:opacity-70 disabled:cursor-not-allowed"
              data-testid="button-play-meditation"
            >
              {playerState.isLoading ? (
                <Loader2 size={48} className="text-[#0A1A2F] animate-spin" />
              ) : playerState.isPlaying ? (
                <Pause size={48} className="text-[#0A1A2F]" fill="currentColor" />
              ) : (
                <Play size={48} className="text-[#0A1A2F] ml-2" fill="currentColor" />
              )}
            </button>

            <div className="p-3 hover:bg-white/10 rounded-full transition-colors cursor-pointer">
              <Volume2 size={24} className="text-[#B0C4DE]" />
            </div>
          </div>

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

        <audio ref={audioRef} src={selectedMeditation.audioUrl} preload="metadata" />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      <div className="pt-8 px-6 pb-6">
        <button onClick={() => setLocation('/dashboard')} className="mb-4 p-2 hover:bg-white/10 rounded-lg transition-colors inline-flex items-center gap-2">
          <ChevronLeft size={20} className="text-white" />
          <span className="text-sm text-[#B0C4DE]">Back</span>
        </button>
        <h1 className="text-4xl font-bold text-white mb-2">🧘 Guided Meditations</h1>
        <p className="text-[#B0C4DE]">Short, powerful meditations for stress relief & relaxation</p>
      </div>

      <div className="px-6 space-y-4">
        {MEDITATIONS.map((meditation) => (
          <button
            key={meditation.id}
            onClick={() => setSelectedMeditation(meditation)}
            className="w-full text-left group"
            data-testid={`card-meditation-${meditation.id}`}
          >
            <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${meditation.color} to-transparent border border-white/10 group-hover:border-white/30 transition-all p-6`}>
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
                    <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold text-white">{meditation.benefit}</span>
                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/70">{meditation.focusArea}</span>
                  </div>
                </div>
                <div className="flex-shrink-0 ml-4">
                  <div className="w-12 h-12 rounded-full bg-white/20 group-hover:bg-white/30 flex items-center justify-center transition-all">
                    <Play size={20} className="text-white ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="px-6 mt-8 p-4 mx-6 bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/40 rounded-xl">
        <p className="text-sm text-[#B0C4DE] text-center">
          💚 Practice meditation daily for 30 days to experience lasting benefits on stress, focus, and sleep quality.
        </p>
      </div>
    </div>
  );
}
