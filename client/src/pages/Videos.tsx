import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Play, Pause, ChevronLeft } from 'lucide-react';

const VIDEO_SECTIONS = {
  kegel: {
    title: '💪 Pelvic Floor Training',
    description: 'Core and pelvic strengthening exercises',
    videos: [
      {
        id: 'kegel1',
        title: 'Core Plank Hold',
        duration: '0:15',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-push-ups-in-a-gym-23-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-push-ups-in-a-gym-23-large.mp4',
        description: 'Strengthen your core and pelvic floor with proper plank technique.'
      },
      {
        id: 'kegel2',
        title: 'Bridge Exercise',
        duration: '0:20',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-training-in-a-gym-42858-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-young-man-training-in-a-gym-42858-large.mp4',
        description: 'Hip bridges to activate glutes and pelvic floor muscles.'
      },
      {
        id: 'kegel3',
        title: 'Core Activation',
        duration: '0:18',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-training-on-the-floor-in-a-gym-23532-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-man-training-on-the-floor-in-a-gym-23532-large.mp4',
        description: 'Learn to engage and strengthen your deep core muscles.'
      },
    ]
  },
  yoga: {
    title: '🧘 Yoga & Stretching',
    description: 'Improve flexibility and blood circulation',
    videos: [
      {
        id: 'yoga1',
        title: 'Morning Yoga Flow',
        duration: '0:22',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-at-sunset-1172-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-at-sunset-1172-large.mp4',
        description: 'Gentle yoga flow to increase flexibility and energy.'
      },
      {
        id: 'yoga2',
        title: 'Stretching Routine',
        duration: '0:19',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-girl-stretching-her-legs-in-a-gym-7495-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-girl-stretching-her-legs-in-a-gym-7495-large.mp4',
        description: 'Full body stretches for improved flexibility.'
      },
      {
        id: 'yoga3',
        title: 'Hip Opening Poses',
        duration: '0:25',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-by-the-pool-1111-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-woman-doing-yoga-by-the-pool-1111-large.mp4',
        description: 'Deep hip stretches to improve pelvic mobility.'
      },
    ]
  },
  breathing: {
    title: '🫁 Breathing & Meditation',
    description: 'Relaxation and stress reduction techniques',
    videos: [
      {
        id: 'breath1',
        title: 'Meditation Practice',
        duration: '0:30',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-meditating-at-the-beach-1946-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-man-meditating-at-the-beach-1946-large.mp4',
        description: 'Mindful breathing and meditation for stress relief.'
      },
      {
        id: 'breath2',
        title: 'Deep Relaxation',
        duration: '0:25',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-woman-meditating-on-the-beach-4826-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-woman-meditating-on-the-beach-4826-large.mp4',
        description: 'Calming breathwork for deep relaxation.'
      },
      {
        id: 'breath3',
        title: 'Nature Meditation',
        duration: '0:28',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-meditating-on-a-rock-next-to-waterfall-32809-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-man-meditating-on-a-rock-next-to-waterfall-32809-large.mp4',
        description: 'Connect with nature through mindful breathing.'
      },
    ]
  },
  strength: {
    title: '🏋️ Strength Training',
    description: 'Build stamina and physical confidence',
    videos: [
      {
        id: 'strength1',
        title: 'Dumbbell Training',
        duration: '0:20',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-exercises-with-dumbbells-in-a-gym-23519-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-man-doing-exercises-with-dumbbells-in-a-gym-23519-large.mp4',
        description: 'Build strength with proper dumbbell technique.'
      },
      {
        id: 'strength2',
        title: 'Gym Workout',
        duration: '0:22',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-training-on-a-weight-machine-in-a-gym-23520-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-man-training-on-a-weight-machine-in-a-gym-23520-large.mp4',
        description: 'Full gym workout for overall fitness.'
      },
      {
        id: 'strength3',
        title: 'Cardio Training',
        duration: '0:18',
        videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-running-on-a-treadmill-in-a-gym-23517-large.mp4',
        thumbnail: 'https://assets.mixkit.co/videos/preview/mixkit-man-running-on-a-treadmill-in-a-gym-23517-large.mp4',
        description: 'Cardiovascular exercise for heart health.'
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
  const [showPlayButton, setShowPlayButton] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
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

      <div className="relative aspect-video bg-black m-6 rounded-2xl overflow-hidden">
        <video
          ref={videoRef}
          src={video.videoUrl}
          className="w-full h-full object-cover"
          onPlay={() => { setIsPlaying(true); setShowPlayButton(false); }}
          onPause={() => { setIsPlaying(false); setShowPlayButton(true); }}
          onEnded={() => { setIsPlaying(false); setShowPlayButton(true); }}
          onClick={togglePlay}
          playsInline
          loop
          preload="auto"
        />

        {showPlayButton && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/40"
            data-testid={`button-play-video-${video.id}`}
          >
            <div className="w-20 h-20 rounded-full bg-[#F2B43B] flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform">
              <Play size={40} className="text-[#0A1A2F] ml-1" fill="currentColor" />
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
            <li>• Watch the video carefully and follow the movements</li>
            <li>• Focus on proper form over speed</li>
            <li>• Perform daily for best results</li>
            <li>• Listen to your body and rest when needed</li>
          </ul>
        </div>

        <Button
          onClick={togglePlay}
          className="w-full h-12 bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold rounded-xl"
          data-testid="button-start-video"
        >
          {isPlaying ? <Pause size={20} className="mr-2" /> : <Play size={20} className="mr-2" />}
          {isPlaying ? 'Pause Video' : 'Play Video'}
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
        <p className="text-[#B0C4DE]">Professional exercise tutorials</p>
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
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-[#F2B43B]/30 group-hover:border-[#F2B43B]/60 transition-all bg-[#0D2847]">
                    <video 
                      src={video.videoUrl}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      muted
                      preload="metadata"
                    />

                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 flex items-center justify-center transition-colors">
                      <div className="w-16 h-16 rounded-full bg-[#F2B43B]/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play size={28} className="text-[#0A1A2F] ml-1" fill="currentColor" />
                      </div>
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-1 bg-black/70 text-white text-xs font-bold rounded-full">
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
