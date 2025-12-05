import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, ChevronLeft } from 'lucide-react';

const VIDEO_SECTIONS = {
  yoga: {
    title: '🧘 Yoga for Flexibility',
    description: 'Improve flexibility and reduce tension',
    videos: [
      {
        id: 'yoga1',
        title: 'Sun Salutation Flow',
        duration: '12:00',
        videoUrl: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/3571264/free-video-3571264.jpg?auto=compress&cs=tinysrgb&w=600',
        description: 'Complete sun salutation sequence to improve flexibility and strength.'
      },
      {
        id: 'yoga2',
        title: 'Hip Opening Poses',
        duration: '15:00',
        videoUrl: 'https://videos.pexels.com/video-files/4536435/4536435-uhd_2560_1440_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536435/pexels-photo-4536435.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Deep hip opening poses for pelvic health and flexibility.'
      },
      {
        id: 'yoga3',
        title: 'Restorative Yoga',
        duration: '10:00',
        videoUrl: 'https://videos.pexels.com/video-files/4534695/4534695-uhd_2560_1440_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4534695/pexels-photo-4534695.jpeg?auto=compress&cs=tinysrgb&w=600',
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
        videoUrl: 'https://videos.pexels.com/video-files/4536173/4536173-uhd_2560_1440_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536173/pexels-photo-4536173.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Learn how to identify and engage your pelvic floor muscles correctly.'
      },
      {
        id: 'kegel2',
        title: 'Progressive Kegel Protocol',
        duration: '8:00',
        videoUrl: 'https://videos.pexels.com/video-files/4536171/4536171-uhd_2560_1440_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536171/pexels-photo-4536171.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Advanced Kegel routine with increasing intensity levels.'
      },
      {
        id: 'kegel3',
        title: 'Kegel Endurance Training',
        duration: '10:00',
        videoUrl: 'https://videos.pexels.com/video-files/4536157/4536157-uhd_2560_1440_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536157/pexels-photo-4536157.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Build endurance and strength in your pelvic floor muscles.'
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
        videoUrl: 'https://videos.pexels.com/video-files/3209828/3209828-uhd_2560_1440_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/3209828/free-video-3209828.jpg?auto=compress&cs=tinysrgb&w=600',
        description: 'Master the art of deep belly breathing for relaxation and control.'
      },
      {
        id: 'breath2',
        title: 'Box Breathing Technique',
        duration: '6:00',
        videoUrl: 'https://videos.pexels.com/video-files/4534203/4534203-uhd_2560_1440_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4534203/pexels-photo-4534203.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Learn the 4-4-4-4 box breathing method for instant calm.'
      },
      {
        id: 'breath3',
        title: 'Alternate Nostril Breathing',
        duration: '7:00',
        videoUrl: 'https://videos.pexels.com/video-files/4536391/4536391-uhd_2560_1440_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536391/pexels-photo-4536391.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Nadi Shodhana pranayama for balance and mental clarity.'
      },
    ]
  },
};

interface VideoPlayerProps {
  video: any;
  onBack: () => void;
}

function VideoPlayer({ video, onBack }: VideoPlayerProps) {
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

      <div className="relative aspect-video bg-black m-6 rounded-2xl overflow-hidden group">
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnail}
          className="w-full h-full object-cover"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          controls
          playsInline
        />

        {!isPlaying && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/30"
            data-testid={`button-play-video-${video.id}`}
          >
            <div className="w-24 h-24 rounded-full bg-[#F2B43B]/90 flex items-center justify-center shadow-2xl">
              <Play size={48} className="text-[#0A1A2F] ml-2" fill="currentColor" />
            </div>
          </button>
        )}
      </div>

      <div className="px-6 space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">{video.title}</h2>
          <p className="text-[#B0C4DE]">{video.description}</p>
        </div>

        <div className="bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/30 rounded-xl p-4">
          <h3 className="text-lg font-bold text-white mb-3">Exercise Tips</h3>
          <ul className="space-y-2 text-[#B0C4DE] text-sm">
            <li>• Perform this exercise daily for best results</li>
            <li>• Focus on proper form over speed</li>
            <li>• Listen to your body and rest when needed</li>
            <li>• Consistency is key to seeing improvements</li>
          </ul>
        </div>

        <Button
          onClick={togglePlay}
          className="w-full h-12 bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold rounded-xl"
          data-testid="button-start-video"
        >
          <Play size={20} className="mr-2" />
          {isPlaying ? 'Now Playing' : 'Start Watching'}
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
        onBack={() => setActiveVideo(null)}
      />
    );
  }

  return (
    <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      <div className="pt-8 px-6 pb-6">
        <h1 className="text-4xl font-bold text-white mb-2">Video Library</h1>
        <p className="text-[#B0C4DE]">Guided exercises and techniques</p>
      </div>

      <div className="px-6 space-y-8">
        {Object.entries(VIDEO_SECTIONS).map(([key, section]: [string, any]) => (
          <div key={key}>
            <div className="mb-4">
              <h2 className="text-2xl font-bold text-white mb-1">{section.title}</h2>
              <p className="text-[#B0C4DE] text-sm">{section.description}</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {section.videos.map((video: any) => (
                <button
                  key={video.id}
                  onClick={() => setActiveVideo({ id: video.id, data: video })}
                  className="group text-left"
                  data-testid={`button-video-${video.id}`}
                >
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-[#F2B43B]/30 group-hover:border-[#F2B43B]/60 transition-all">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />

                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 flex items-center justify-center transition-colors">
                      <div className="w-16 h-16 rounded-full bg-[#F2B43B]/90 flex items-center justify-center shadow-lg">
                        <Play size={28} className="text-[#0A1A2F] ml-1" fill="currentColor" />
                      </div>
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-1 bg-[#F2B43B] text-[#0A1A2F] text-xs font-bold rounded-full">
                      {video.duration}
                    </div>
                  </div>

                  <div className="mt-3">
                    <h3 className="text-lg font-bold text-white group-hover:text-[#F2B43B] transition-colors">{video.title}</h3>
                    <p className="text-sm text-[#B0C4DE] mt-1">{video.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
