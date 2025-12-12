import { useState } from 'react';
import { BookOpen, Play, Clock, ChevronRight, Lock, Star, TrendingUp, Heart, Brain, Dumbbell } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  lessons: number;
  category: 'basics' | 'advanced' | 'lifestyle' | 'mindset';
  icon: React.ReactNode;
  progress: number;
  isPremium: boolean;
}

const COURSES: Course[] = [
  {
    id: 'understanding-ed',
    title: 'Understanding ED',
    description: 'Learn the science behind erectile dysfunction and proven solutions',
    duration: '25 min',
    lessons: 8,
    category: 'basics',
    icon: <Heart className="text-red-500" size={24} />,
    progress: 0,
    isPremium: false,
  },
  {
    id: 'understanding-pe',
    title: 'Understanding PE',
    description: 'Master the techniques to improve control and lasting power',
    duration: '30 min',
    lessons: 10,
    category: 'basics',
    icon: <TrendingUp className="text-blue-500" size={24} />,
    progress: 0,
    isPremium: false,
  },
  {
    id: 'pelvic-floor-mastery',
    title: 'Pelvic Floor Mastery',
    description: 'Complete guide to strengthening your pelvic floor muscles',
    duration: '45 min',
    lessons: 12,
    category: 'advanced',
    icon: <Dumbbell className="text-orange-500" size={24} />,
    progress: 0,
    isPremium: true,
  },
  {
    id: 'mental-performance',
    title: 'Mental Performance',
    description: 'Overcome anxiety and build unshakeable confidence',
    duration: '35 min',
    lessons: 9,
    category: 'mindset',
    icon: <Brain className="text-purple-500" size={24} />,
    progress: 0,
    isPremium: true,
  },
  {
    id: 'lifestyle-optimization',
    title: 'Lifestyle Optimization',
    description: 'Diet, sleep, and habits for peak sexual health',
    duration: '40 min',
    lessons: 11,
    category: 'lifestyle',
    icon: <Star className="text-yellow-500" size={24} />,
    progress: 0,
    isPremium: true,
  },
  {
    id: 'relationship-communication',
    title: 'Partner Communication',
    description: 'How to talk with your partner about sexual health',
    duration: '20 min',
    lessons: 6,
    category: 'lifestyle',
    icon: <Heart className="text-pink-500" size={24} />,
    progress: 0,
    isPremium: false,
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'basics', label: 'Basics' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'mindset', label: 'Mindset' },
  { id: 'lifestyle', label: 'Lifestyle' },
];

export default function Learn() {
  const { isSubscribed } = useApp();
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCourses = selectedCategory === 'all' 
    ? COURSES 
    : COURSES.filter(c => c.category === selectedCategory);

  const handleCourseClick = (course: Course) => {
    if (course.isPremium && !isSubscribed) {
      setLocation('/subscription');
    } else {
      setLocation(`/articles`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-700 text-white px-5 pt-6 pb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <BookOpen size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold">Learn</h1>
            <p className="text-blue-200 text-sm">Educational courses & guides</p>
          </div>
        </div>

        <Card className="bg-white/10 backdrop-blur border-white/20 p-4 rounded-xl mt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-sm">Your Progress</p>
              <p className="text-2xl font-bold">2 / {COURSES.length} courses</p>
            </div>
            <div className="w-16 h-16 rounded-full border-4 border-white/30 flex items-center justify-center">
              <span className="text-lg font-bold">33%</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-4 -mt-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}
              data-testid={`button-category-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4 space-y-3">
        <h2 className="text-lg font-bold text-gray-900">Courses</h2>
        
        {filteredCourses.map(course => (
          <Card
            key={course.id}
            onClick={() => handleCourseClick(course)}
            className="bg-white p-4 rounded-xl border-0 shadow-sm cursor-pointer hover:shadow-md transition-all"
            data-testid={`card-course-${course.id}`}
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0">
                {course.icon}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900 truncate">{course.title}</h3>
                  {course.isPremium && !isSubscribed && (
                    <Lock size={14} className="text-amber-500 flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-gray-500 line-clamp-2 mb-2">{course.description}</p>
                
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Play size={12} />
                    {course.lessons} lessons
                  </span>
                </div>

                {course.progress > 0 && (
                  <div className="mt-2">
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <ChevronRight size={20} className="text-gray-300 flex-shrink-0" />
            </div>
          </Card>
        ))}
      </div>

      {!isSubscribed && (
        <div className="px-4 mt-6">
          <Card className="bg-gradient-to-r from-amber-500 to-orange-500 p-4 rounded-xl border-0 text-white">
            <div className="flex items-center gap-3">
              <Lock size={24} />
              <div className="flex-1">
                <p className="font-semibold">Unlock All Courses</p>
                <p className="text-sm text-white/80">Get Pro to access premium content</p>
              </div>
              <button
                onClick={() => setLocation('/subscription')}
                className="bg-white text-orange-600 px-4 py-2 rounded-lg font-semibold text-sm"
                data-testid="button-unlock-pro"
              >
                Upgrade
              </button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
