import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, X, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import vid1 from '@assets/generated_images/video_thumbnail_kegel.png';
import vid2 from '@assets/generated_images/video_thumbnail_breathing.png';

const VIDEOS = [
  { 
    id: 1, 
    title: "Kegel Basics: Finding the Muscle", 
    duration: "5:30", 
    category: "Technique", 
    img: vid1,
    description: "Learn how to identify and engage your pelvic floor muscles correctly. This foundational exercise is crucial for all other techniques.",
    steps: [
      "Sit or lie down comfortably",
      "Imagine you're trying to stop urine flow",
      "Contract those muscles for 3-5 seconds",
      "Release and rest for equal time",
      "Repeat 10-15 times"
    ]
  },
  { 
    id: 2, 
    title: "Deep Breathing for Relaxation", 
    duration: "10:00", 
    category: "Mindfulness", 
    img: vid2,
    description: "Master the art of diaphragmatic breathing to reduce anxiety and improve blood flow throughout your body.",
    steps: [
      "Lie on your back with knees bent",
      "Place one hand on chest, one on belly",
      "Breathe in through nose for 4 counts",
      "Hold breath for 4 counts",
      "Exhale slowly through mouth for 6 counts",
      "Repeat for 5-10 minutes"
    ]
  },
  { 
    id: 3, 
    title: "Pelvic Floor Stretches", 
    duration: "8:15", 
    category: "Workout", 
    img: vid1,
    description: "Essential stretches to maintain flexibility and reduce tension in your pelvic region.",
    steps: [
      "Start with child's pose for 30 seconds",
      "Move to happy baby pose",
      "Try butterfly stretch",
      "Deep squat hold for 1 minute",
      "End with hip flexor stretch"
    ]
  },
  { 
    id: 4, 
    title: "Understanding Arousal Control", 
    duration: "6:45", 
    category: "Education", 
    img: vid2,
    description: "Learn the science behind arousal and techniques to maintain better control during intimate moments.",
    steps: [
      "Understand the arousal scale (1-10)",
      "Recognize your point of no return",
      "Practice awareness during stimulation",
      "Use breathing to modulate arousal",
      "Apply the start-stop technique"
    ]
  },
];

export default function Videos() {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const [filter, setFilter] = useState('All');

  const currentVideo = VIDEOS.find(v => v.id === activeVideo);
  const categories = ['All', 'Technique', 'Workout', 'Mindfulness', 'Education'];
  const filteredVideos = filter === 'All' ? VIDEOS : VIDEOS.filter(v => v.category === filter);

  // Video Player View
  if (activeVideo && currentVideo) {
    return (
      <div className="min-h-screen bg-background pb-24">
        <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="p-4 flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setActiveVideo(null)}>
              <ChevronLeft />
            </Button>
            <h1 className="text-lg font-bold text-white truncate">{currentVideo.title}</h1>
          </div>
        </div>

        {/* Video Player Area */}
        <div className="relative aspect-video bg-black">
          <img src={currentVideo.img} alt={currentVideo.title} className="w-full h-full object-cover opacity-50" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center mb-4 cursor-pointer hover:scale-110 transition-transform">
              <Play className="text-primary-foreground w-8 h-8 ml-1" fill="currentColor" />
            </div>
            <p className="text-white text-sm font-medium">Tap to play</p>
          </div>
          <div className="absolute bottom-4 right-4 px-2 py-1 bg-black/70 rounded text-xs text-white">
            {currentVideo.duration}
          </div>
        </div>

        {/* Video Info */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded">
              {currentVideo.category}
            </span>
            <span className="text-xs text-muted-foreground">{currentVideo.duration}</span>
          </div>
          
          <h2 className="text-xl font-bold text-white mb-3">{currentVideo.title}</h2>
          <p className="text-muted-foreground text-sm mb-6">{currentVideo.description}</p>

          {/* Steps */}
          <h3 className="text-lg font-bold text-white mb-4">Exercise Steps</h3>
          <div className="space-y-3">
            {currentVideo.steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex items-center justify-center shrink-0">
                  {index + 1}
                </div>
                <p className="text-sm text-gray-300">{step}</p>
              </motion.div>
            ))}
          </div>

          <Button className="w-full mt-8 h-12 bg-primary text-primary-foreground font-bold">
            Start This Exercise
          </Button>
        </div>
      </div>
    );
  }

  // Video List View
  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-6">
      <h1 className="text-2xl font-bold text-white mb-6">Video Library</h1>
      
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((tab) => (
          <button 
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              filter === tab ? 'bg-primary text-primary-foreground' : 'bg-card border border-border text-muted-foreground hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredVideos.map((video) => (
          <motion.div 
            key={video.id} 
            className="group cursor-pointer"
            whileTap={{ scale: 0.98 }}
            onClick={() => setActiveVideo(video.id)}
          >
            <div className="relative aspect-video rounded-xl overflow-hidden mb-3">
              <img src={video.img} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                <div className="w-14 h-14 rounded-full bg-primary/90 flex items-center justify-center shadow-lg">
                  <Play className="text-primary-foreground ml-1" size={24} fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white font-medium">
                {video.duration}
              </div>
              <div className="absolute top-2 left-2 px-2 py-1 bg-primary/90 rounded text-[10px] text-primary-foreground font-bold uppercase">
                {video.category}
              </div>
            </div>
            <h3 className="font-bold text-white leading-tight group-hover:text-primary transition-colors">{video.title}</h3>
          </motion.div>
        ))}
      </div>
    </div>
  );
}