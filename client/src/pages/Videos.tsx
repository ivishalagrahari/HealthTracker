import { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, Volume2, Maximize, ChevronLeft, X } from 'lucide-react';
import { motion } from 'framer-motion';

const VIDEO_SECTIONS = {
  yoga: {
    title: '🧘 Yoga for Flexibility',
    description: 'Improve flexibility and reduce tension',
    videos: [
      {
        id: 'yoga1',
        title: 'Sun Salutation Flow',
        duration: '12:00',
        thumbnail: '☀️',
        description: 'Complete sun salutation sequence to improve flexibility and strength.'
      },
      {
        id: 'yoga2',
        title: 'Hip Opening Poses',
        duration: '15:00',
        thumbnail: '🧘',
        description: 'Deep hip opening poses for pelvic health and flexibility.'
      },
      {
        id: 'yoga3',
        title: 'Restorative Yoga',
        duration: '10:00',
        thumbnail: '🕉️',
        description: 'Gentle restorative poses for recovery and relaxation.'
      },
    ]
  },
  kegel: {
    title: '💪 Kegel Exercises',
    description: 'Pelvic floor strengthening routines',
    videos: [
      {
        id: 'kegel1',
        title: 'Kegel Basics: Finding the Muscle',
        duration: '5:30',
        thumbnail: '💪',
        description: 'Learn how to identify and engage your pelvic floor muscles correctly.'
      },
      {
        id: 'kegel2',
        title: 'Progressive Kegel Protocol',
        duration: '8:00',
        thumbnail: '⚡',
        description: 'Advanced Kegel routine with increasing intensity levels.'
      },
      {
        id: 'kegel3',
        title: 'Kegel Endurance Training',
        duration: '10:00',
        thumbnail: '🔥',
        description: 'Build endurance and strength in your pelvic floor muscles.'
      },
      {
        id: 'kegel4',
        title: 'Quick Kegel Session',
        duration: '3:00',
        thumbnail: '⚙️',
        description: 'Fast 3-minute Kegel routine you can do anywhere, anytime.'
      },
    ]
  },
  breathing: {
    title: '🫁 Breathing Exercises',
    description: 'Pranayama and controlled breathing techniques',
    videos: [
      {
        id: 'breath1',
        title: 'Deep Diaphragmatic Breathing',
        duration: '8:00',
        thumbnail: '🫁',
        description: 'Master the art of deep belly breathing for relaxation and control.'
      },
      {
        id: 'breath2',
        title: 'Box Breathing Technique',
        duration: '6:00',
        thumbnail: '📦',
        description: 'Learn the 4-4-4-4 box breathing method for instant calm.'
      },
      {
        id: 'breath3',
        title: 'Alternate Nostril Breathing',
        duration: '7:00',
        thumbnail: '👃',
        description: 'Nadi Shodhana pranayama for balance and mental clarity.'
      },
      {
        id: 'breath4',
        title: 'Extended Exhale Breathing',
        duration: '9:00',
        thumbnail: '💨',
        description: 'Extend your exhale to activate parasympathetic nervous system.'
      },
    ]
  },
};

interface VideoPlayerProps {
  video: any;
  section: string;
  onBack: () => void;
}

function VideoPlayer({ video, section, onBack }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#0A1A2F]/95 backdrop-blur-sm border-b border-[#F2B43B]/20 px-6 py-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          data-testid="button-back-videos"
        >
          <ChevronLeft size={24} className="text-white" />
        </button>
        <h1 className="text-lg font-bold text-white flex-1 truncate">{video.title}</h1>
      </div>

      {/* Video Player */}
      <div className="relative aspect-video bg-black m-6 rounded-2xl overflow-hidden group">
        <div className="w-full h-full bg-gradient-to-br from-[#F2B43B]/30 to-[#1A66FF]/30 flex items-center justify-center text-8xl">
          {video.thumbnail}
        </div>

        {/* Video Controls */}
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center hover:bg-black/20 transition-colors"
          data-testid={`button-play-video-${video.id}`}
        >
          <div className="w-24 h-24 rounded-full bg-[#F2B43B]/90 flex items-center justify-center shadow-2xl">
            {isPlaying ? (
              <Pause size={48} className="text-[#0A1A2F]" fill="currentColor" />
            ) : (
              <Play size={48} className="text-[#0A1A2F] ml-2" fill="currentColor" />
            )}
          </div>
        </button>

        {/* Duration Badge */}
        <div className="absolute bottom-4 right-4 px-3 py-1 bg-black/70 rounded-full text-sm text-white font-medium">
          {video.duration}
        </div>

        {/* Controls Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex items-center gap-3">
            <button onClick={togglePlay} className="p-2 hover:bg-white/20 rounded">
              {isPlaying ? <Pause size={20} className="text-white" /> : <Play size={20} className="text-white" />}
            </button>
            <button className="p-2 hover:bg-white/20 rounded">
              <Volume2 size={20} className="text-white" />
            </button>
            <div className="flex-1"></div>
            <button className="p-2 hover:bg-white/20 rounded">
              <Maximize size={20} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Video Info */}
      <div className="px-6 space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">{video.title}</h2>
          <p className="text-[#B0C4DE]">{video.description}</p>
        </div>

        <div className="bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/30 rounded-xl p-4">
          <h3 className="text-lg font-bold text-white mb-3">📋 Exercise Tips</h3>
          <ul className="space-y-2 text-[#B0C4DE] text-sm">
            <li>✓ Perform this exercise daily for best results</li>
            <li>✓ Focus on proper form over speed</li>
            <li>✓ Listen to your body and rest when needed</li>
            <li>✓ Consistency is key to seeing improvements</li>
          </ul>
        </div>

        <Button
          onClick={() => setIsPlaying(true)}
          className="w-full h-12 bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold rounded-xl"
          data-testid="button-start-video"
        >
          <Play size={20} className="mr-2" />
          Start Watching
        </Button>
      </div>
    </div>
  );
}

export default function Videos() {
  const [activeVideo, setActiveVideo] = useState<{ id: string; data: any } | null>(null);

  if (activeVideo) {
    return (
      <VideoPlayer
        video={activeVideo.data}
        section=""
        onBack={() => setActiveVideo(null)}
      />
    );
  }

  return (
    <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      {/* Header */}
      <div className="pt-8 px-6 pb-6">
        <h1 className="text-4xl font-bold text-white mb-2">Video Library</h1>
        <p className="text-[#B0C4DE]">Guided exercises and techniques</p>
      </div>

      <div className="px-6 space-y-8">
        {Object.entries(VIDEO_SECTIONS).map(([key, section]: [string, any]) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {/* Section Header */}
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-white mb-1">{section.title}</h2>
              <p className="text-[#B0C4DE] text-sm">{section.description}</p>
            </div>

            {/* Video Grid */}
            <div className="grid grid-cols-1 gap-4">
              {section.videos.map((video: any, idx: number) => (
                <motion.button
                  key={video.id}
                  onClick={() => setActiveVideo({ id: video.id, data: video })}
                  whileTap={{ scale: 0.98 }}
                  className="group text-left"
                  data-testid={`button-video-${video.id}`}
                >
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/30 group-hover:border-[#F2B43B]/60 transition-all">
                    {/* Thumbnail */}
                    <div className="w-full h-full flex items-center justify-center text-6xl group-hover:scale-110 transition-transform">
                      {video.thumbnail}
                    </div>

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 flex items-center justify-center transition-colors">
                      <div className="w-16 h-16 rounded-full bg-[#F2B43B]/90 flex items-center justify-center shadow-lg">
                        <Play size={28} className="text-[#0A1A2F] ml-1" fill="currentColor" />
                      </div>
                    </div>

                    {/* Duration Badge */}
                    <div className="absolute top-3 right-3 px-2 py-1 bg-[#F2B43B] text-[#0A1A2F] text-xs font-bold rounded-full">
                      {video.duration}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="mt-3">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#F2B43B] transition-colors">{video.title}</h3>
                    <p className="text-sm text-[#B0C4DE] mt-1">{video.description}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
