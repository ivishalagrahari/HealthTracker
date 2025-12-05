import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, ChevronLeft } from 'lucide-react';

const VIDEO_SECTIONS = {
  kegel: {
    title: '💪 Kegel Exercises',
    description: 'Pelvic floor strengthening routines',
    videos: [
      {
        id: 'kegel1',
        title: 'Kegel Exercises for Men - Complete Guide',
        duration: '8:42',
        youtubeId: 'LGhKnvdYTlc',
        thumbnail: 'https://img.youtube.com/vi/LGhKnvdYTlc/maxresdefault.jpg',
        description: 'Complete guide to male Kegel exercises for pelvic floor strength.'
      },
      {
        id: 'kegel2',
        title: 'Pelvic Floor Exercises for Men',
        duration: '10:15',
        youtubeId: '6n1foQqnFP8',
        thumbnail: 'https://img.youtube.com/vi/6n1foQqnFP8/maxresdefault.jpg',
        description: 'Step-by-step pelvic floor training routine for beginners.'
      },
      {
        id: 'kegel3',
        title: 'Male Pelvic Floor Workout',
        duration: '12:30',
        youtubeId: 'ao-IVtPZkmg',
        thumbnail: 'https://img.youtube.com/vi/ao-IVtPZkmg/maxresdefault.jpg',
        description: 'Advanced Kegel routine for building endurance and control.'
      },
      {
        id: 'kegel4',
        title: 'Quick 5-Minute Kegel Routine',
        duration: '5:20',
        youtubeId: 'QvT5FwZ-rPQ',
        thumbnail: 'https://img.youtube.com/vi/QvT5FwZ-rPQ/maxresdefault.jpg',
        description: 'Fast daily Kegel exercise you can do anywhere, anytime.'
      },
    ]
  },
  yoga: {
    title: '🧘 Yoga for Flexibility',
    description: 'Improve flexibility and reduce tension',
    videos: [
      {
        id: 'yoga1',
        title: 'Sun Salutation Flow',
        duration: '12:00',
        youtubeId: 'Vxl5jUltHBo',
        thumbnail: 'https://img.youtube.com/vi/Vxl5jUltHBo/maxresdefault.jpg',
        description: 'Complete sun salutation sequence to improve flexibility and strength.'
      },
      {
        id: 'yoga2',
        title: 'Hip Opening Yoga Poses',
        duration: '15:00',
        youtubeId: 'NxC3pINxEHY',
        thumbnail: 'https://img.youtube.com/vi/NxC3pINxEHY/maxresdefault.jpg',
        description: 'Deep hip opening poses for pelvic health and flexibility.'
      },
      {
        id: 'yoga3',
        title: 'Restorative Yoga for Relaxation',
        duration: '10:00',
        youtubeId: 'sTANio_2E0Q',
        thumbnail: 'https://img.youtube.com/vi/sTANio_2E0Q/maxresdefault.jpg',
        description: 'Gentle restorative poses for recovery and deep relaxation.'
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
        youtubeId: 'odADwWzHR24',
        thumbnail: 'https://img.youtube.com/vi/odADwWzHR24/maxresdefault.jpg',
        description: 'Master the art of deep belly breathing for relaxation and control.'
      },
      {
        id: 'breath2',
        title: 'Box Breathing Technique',
        duration: '6:00',
        youtubeId: 'tEmt1Znux58',
        thumbnail: 'https://img.youtube.com/vi/tEmt1Znux58/maxresdefault.jpg',
        description: 'Learn the 4-4-4-4 box breathing method for instant calm.'
      },
      {
        id: 'breath3',
        title: 'Alternate Nostril Breathing',
        duration: '7:00',
        youtubeId: '8VwufJrUhic',
        thumbnail: 'https://img.youtube.com/vi/8VwufJrUhic/maxresdefault.jpg',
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
        <iframe
          src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1`}
          title={video.title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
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
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
                      }}
                    />

                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 flex items-center justify-center transition-colors">
                      <div className="w-16 h-16 rounded-full bg-[#FF0000] flex items-center justify-center shadow-lg">
                        <Play size={28} className="text-white ml-1" fill="currentColor" />
                      </div>
                    </div>

                    <div className="absolute top-3 right-3 px-2 py-1 bg-[#F2B43B] text-[#0A1A2F] text-xs font-bold rounded-full">
                      {video.duration}
                    </div>

                    <div className="absolute bottom-3 left-3 px-2 py-1 bg-[#FF0000] text-white text-xs font-bold rounded">
                      YouTube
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
