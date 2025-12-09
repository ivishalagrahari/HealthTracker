import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Play, Pause, RotateCcw, Loader2, Clock, Star, Sparkles } from 'lucide-react';
import { useLocation } from 'wouter';

interface Meditation {
  id: string;
  title: string;
  duration: number;
  durationLabel: string;
  description: string;
  benefit: string;
  icon: string;
  focusArea: string;
  audioUrl: string;
}

const MEDITATIONS: Meditation[] = [
  { 
    id: 'quick-calm', 
    title: 'Quick Calm', 
    duration: 180, 
    durationLabel: '3 min', 
    description: 'A short meditation perfect for moments of high stress. Close your eyes and breathe deeply.', 
    benefit: 'Reduces anxiety & increases focus', 
    icon: '🧘‍♂️', 
    focusArea: 'Breathing & Grounding', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/10/08/audio_c2fcf2f5a7.mp3'
  },
  { 
    id: 'deep-relax', 
    title: 'Deep Relaxation', 
    duration: 600, 
    durationLabel: '10 min', 
    description: 'Complete relaxation session with soothing sounds. Let tension melt away.', 
    benefit: 'Complete stress relief & better sleep', 
    icon: '🌙', 
    focusArea: 'Full Body Relaxation', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/09/10/audio_6e5d7d1912.mp3'
  },
  { 
    id: 'focus-energy', 
    title: 'Focus & Energy', 
    duration: 480, 
    durationLabel: '8 min', 
    description: 'Energizing music to boost mental clarity. Perfect for starting your day.', 
    benefit: 'Improves concentration & confidence', 
    icon: '⚡', 
    focusArea: 'Mental Clarity', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/11/14/audio_185c63dbe4.mp3'
  },
  { 
    id: 'sleep-prep', 
    title: 'Sleep Preparation', 
    duration: 720, 
    durationLabel: '12 min', 
    description: 'Gentle sounds to prepare your mind for restful, restorative sleep.', 
    benefit: 'Improves sleep quality & duration', 
    icon: '😴', 
    focusArea: 'Sleep & Rest', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/08/08/audio_ad5bd67abb.mp3'
  },
  { 
    id: 'stress-relief', 
    title: 'Stress Relief', 
    duration: 360, 
    durationLabel: '6 min', 
    description: 'Release physical and mental tension. Find your inner peace.', 
    benefit: 'Lowers stress hormones', 
    icon: '🕉️', 
    focusArea: 'Tension Release', 
    audioUrl: 'https://cdn.pixabay.com/audio/2024/07/30/audio_3c83fc0f21.mp3'
  },
  { 
    id: 'confidence-boost', 
    title: 'Confidence Boost', 
    duration: 540, 
    durationLabel: '9 min', 
    description: 'Build self-confidence and inner strength through positive energy.', 
    benefit: 'Increases self-assurance', 
    icon: '💪', 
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
      <div className="min-h-screen bg-background pb-24">
        <div className="sticky top-0 z-20 bg-card border-b border-border px-4 py-4 flex items-center gap-3">
          <button onClick={() => setSelectedMeditation(null)} className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ChevronLeft size={24} className="text-foreground" />
          </button>
          <h1 className="text-lg font-bold text-foreground">{selectedMeditation.title}</h1>
        </div>

        <div className="px-5 py-6 space-y-6">
          <div className="flex justify-center">
            <div className="w-28 h-28 rounded-full bg-primary/10 flex items-center justify-center text-6xl">
              {selectedMeditation.icon}
            </div>
          </div>

          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold text-foreground">{selectedMeditation.title}</h2>
            <p className="text-muted-foreground text-sm">{selectedMeditation.description}</p>
            <div className="flex items-center justify-center gap-2 pt-1">
              <Sparkles size={14} className="text-primary" />
              <p className="text-sm font-medium text-primary">{selectedMeditation.benefit}</p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
            <input
              type="range"
              min="0"
              max={playerState.duration}
              value={playerState.currentTime}
              onChange={handleSliderChange}
              className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{formatTime(playerState.currentTime)}</span>
              <span>{formatTime(playerState.duration)}</span>
            </div>

            <div className="flex items-center justify-center gap-6 pt-2">
              <button onClick={handleReset} className="p-3 hover:bg-muted rounded-full transition-colors">
                <RotateCcw size={22} className="text-muted-foreground" />
              </button>

              <button 
                onClick={togglePlay} 
                disabled={playerState.isLoading}
                className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-lg hover:bg-primary/90 transition-all disabled:opacity-70"
                data-testid="button-play-meditation"
              >
                {playerState.isLoading ? (
                  <Loader2 size={36} className="text-white animate-spin" />
                ) : playerState.isPlaying ? (
                  <Pause size={36} className="text-white" fill="currentColor" />
                ) : (
                  <Play size={36} className="text-white ml-1" fill="currentColor" />
                )}
              </button>

              <div className="p-3 w-12" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Clock size={14} className="text-primary" />
                <p className="text-xs text-muted-foreground">Duration</p>
              </div>
              <p className="text-xl font-bold text-foreground">{selectedMeditation.durationLabel}</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Star size={14} className="text-primary" />
                <p className="text-xs text-muted-foreground">Focus</p>
              </div>
              <p className="text-sm font-bold text-foreground">{selectedMeditation.focusArea}</p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h3 className="font-semibold text-blue-800 mb-2">Tips for Best Results</h3>
            <ul className="space-y-1 text-sm text-blue-700">
              <li>• Find a quiet, comfortable space</li>
              <li>• Use headphones for best experience</li>
              <li>• Practice daily for lasting benefits</li>
            </ul>
          </div>
        </div>

        <audio ref={audioRef} src={selectedMeditation.audioUrl} preload="metadata" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border px-5 py-4">
        <button onClick={() => setLocation('/dashboard')} className="flex items-center gap-1 text-sm text-muted-foreground mb-2 hover:text-foreground">
          <ChevronLeft size={16} />
          <span>Back to Dashboard</span>
        </button>
        <h1 className="text-xl font-bold text-foreground">Guided Meditations</h1>
        <p className="text-sm text-muted-foreground">Short, powerful sessions for stress relief & relaxation</p>
      </div>

      <div className="px-4 py-4 space-y-3">
        {MEDITATIONS.map((meditation) => (
          <button
            key={meditation.id}
            onClick={() => setSelectedMeditation(meditation)}
            className="w-full text-left"
            data-testid={`card-meditation-${meditation.id}`}
          >
            <div className="bg-card border border-border rounded-xl p-4 hover:border-primary/50 hover:shadow-sm transition-all">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-3xl flex-shrink-0">
                  {meditation.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-foreground">{meditation.title}</h3>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">{meditation.durationLabel}</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-1">{meditation.description}</p>
                  <p className="text-xs text-primary mt-1">{meditation.benefit}</p>
                </div>
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Play size={16} className="text-primary ml-0.5" fill="currentColor" />
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="px-4 mt-2">
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <p className="text-sm text-green-700 text-center">
            Practice meditation daily for 30 days to experience lasting benefits on stress, focus, and sleep quality.
          </p>
        </div>
      </div>
    </div>
  );
}
