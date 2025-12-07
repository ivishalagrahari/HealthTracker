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
        title: 'Core Activation Basics',
        duration: '0:30',
        videoUrl: 'https://videos.pexels.com/video-files/4536173/4536173-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536173/pexels-photo-4536173.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Learn to activate and engage your core muscles for pelvic floor strength.'
      },
      {
        id: 'kegel2',
        title: 'Bridge Exercise for Strength',
        duration: '0:45',
        videoUrl: 'https://videos.pexels.com/video-files/4536171/4536171-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536171/pexels-photo-4536171.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Hip bridges to strengthen glutes and pelvic floor muscles.'
      },
      {
        id: 'kegel3',
        title: 'Plank Hold Training',
        duration: '0:40',
        videoUrl: 'https://videos.pexels.com/video-files/4536157/4536157-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536157/pexels-photo-4536157.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Build core endurance with proper plank technique.'
      },
      {
        id: 'kegel4',
        title: 'Lower Body Activation',
        duration: '0:35',
        videoUrl: 'https://videos.pexels.com/video-files/4536435/4536435-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536435/pexels-photo-4536435.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Activate lower body muscles to support pelvic health.'
      },
    ]
  },
  yoga: {
    title: '🧘 Yoga for Flexibility',
    description: 'Improve flexibility and blood circulation',
    videos: [
      {
        id: 'yoga1',
        title: 'Morning Yoga Flow',
        duration: '0:50',
        videoUrl: 'https://videos.pexels.com/video-files/3571264/3571264-hd_1920_1080_30fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/3571264/free-video-3571264.jpg?auto=compress&cs=tinysrgb&w=600',
        description: 'Gentle morning yoga to increase flexibility and energy.'
      },
      {
        id: 'yoga2',
        title: 'Seated Stretches',
        duration: '0:45',
        videoUrl: 'https://videos.pexels.com/video-files/4534695/4534695-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4534695/pexels-photo-4534695.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Seated yoga stretches for hip flexibility and relaxation.'
      },
      {
        id: 'yoga3',
        title: 'Standing Balance Poses',
        duration: '0:55',
        videoUrl: 'https://videos.pexels.com/video-files/4536391/4536391-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536391/pexels-photo-4536391.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Improve balance and core stability with standing poses.'
      },
      {
        id: 'yoga4',
        title: 'Hip Opening Sequence',
        duration: '1:00',
        videoUrl: 'https://videos.pexels.com/video-files/4536269/4536269-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536269/pexels-photo-4536269.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Deep hip stretches to improve pelvic mobility.'
      },
    ]
  },
  breathing: {
    title: '🫁 Breathing Exercises',
    description: 'Relaxation and stress reduction techniques',
    videos: [
      {
        id: 'breath1',
        title: 'Deep Breathing Practice',
        duration: '0:40',
        videoUrl: 'https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/3209828/free-video-3209828.jpg?auto=compress&cs=tinysrgb&w=600',
        description: 'Practice deep diaphragmatic breathing for calm and focus.'
      },
      {
        id: 'breath2',
        title: 'Meditation Breathing',
        duration: '0:50',
        videoUrl: 'https://videos.pexels.com/video-files/4534203/4534203-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4534203/pexels-photo-4534203.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Mindful breathing technique for meditation practice.'
      },
      {
        id: 'breath3',
        title: 'Relaxation Breathing',
        duration: '0:45',
        videoUrl: 'https://videos.pexels.com/video-files/4536327/4536327-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536327/pexels-photo-4536327.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Calming breath work for stress relief and relaxation.'
      },
    ]
  },
  strength: {
    title: '🏋️ Strength Training',
    description: 'Build stamina and physical confidence',
    videos: [
      {
        id: 'strength1',
        title: 'Bodyweight Squats',
        duration: '0:35',
        videoUrl: 'https://videos.pexels.com/video-files/4536267/4536267-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536267/pexels-photo-4536267.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Proper squat form for leg strength and testosterone boost.'
      },
      {
        id: 'strength2',
        title: 'Push-Up Training',
        duration: '0:40',
        videoUrl: 'https://videos.pexels.com/video-files/4536279/4536279-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536279/pexels-photo-4536279.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Build upper body strength with proper push-up technique.'
      },
      {
        id: 'strength3',
        title: 'Full Body Circuit',
        duration: '1:00',
        videoUrl: 'https://videos.pexels.com/video-files/4536281/4536281-hd_1920_1080_25fps.mp4',
        thumbnail: 'https://images.pexels.com/videos/4536281/pexels-photo-4536281.jpeg?auto=compress&cs=tinysrgb&w=600',
        description: 'Complete workout circuit for overall fitness and energy.'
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
  const [showControls, setShowControls] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
        setShowControls(false);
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

      <div 
        className="relative aspect-video bg-black m-6 rounded-2xl overflow-hidden"
        onClick={() => setShowControls(!showControls)}
      >
        <video
          ref={videoRef}
          src={video.videoUrl}
          poster={video.thumbnail}
          className="w-full h-full object-cover"
          onPlay={() => setIsPlaying(true)}
          onPause={() => { setIsPlaying(false); setShowControls(true); }}
          onEnded={() => { setIsPlaying(false); setShowControls(true); }}
          playsInline
          loop
        />

        {showControls && (
          <button
            onClick={(e) => { e.stopPropagation(); togglePlay(); }}
            className="absolute inset-0 flex items-center justify-center bg-black/30"
            data-testid={`button-play-video-${video.id}`}
          >
            <div className="w-20 h-20 rounded-full bg-[#F2B43B] flex items-center justify-center shadow-2xl transform hover:scale-110 transition-transform">
              {isPlaying ? (
                <Pause size={40} className="text-[#0A1A2F]" fill="currentColor" />
              ) : (
                <Play size={40} className="text-[#0A1A2F] ml-1" fill="currentColor" />
              )}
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
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-[#F2B43B]/30 group-hover:border-[#F2B43B]/60 transition-all">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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
