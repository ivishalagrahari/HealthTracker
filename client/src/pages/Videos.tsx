import { Card } from '@/components/ui/card';
import { Play } from 'lucide-react';
import vid1 from '@assets/generated_images/video_thumbnail_kegel.png';
import vid2 from '@assets/generated_images/video_thumbnail_breathing.png';

const VIDEOS = [
  { id: 1, title: "Kegel Basics: Finding the Muscle", duration: "5:30", category: "Technique", img: vid1 },
  { id: 2, title: "Deep Breathing for Relaxation", duration: "10:00", category: "Mindfulness", img: vid2 },
  { id: 3, title: "Pelvic Floor Stretches", duration: "8:15", category: "Workout", img: vid1 },
  { id: 4, title: "Understanding Arousal Control", duration: "6:45", category: "Education", img: vid2 },
];

export default function Videos() {
  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-6">
      <h1 className="text-2xl font-bold text-white mb-6">Video Library</h1>
      
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
        {['All', 'Technique', 'Workouts', 'Mindfulness'].map((tab, i) => (
          <button 
            key={tab}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap ${
              i === 0 ? 'bg-white text-background' : 'bg-card border border-border text-muted-foreground'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {VIDEOS.map((video) => (
          <div key={video.id} className="group cursor-pointer">
            <div className="relative aspect-video rounded-xl overflow-hidden mb-3">
              <img src={video.img} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Play className="text-white fill-white" size={20} />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 rounded text-xs text-white font-medium">
                {video.duration}
              </div>
            </div>
            <h3 className="font-bold text-white leading-tight mb-1">{video.title}</h3>
            <p className="text-xs text-muted-foreground">{video.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}