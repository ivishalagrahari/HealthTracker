import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Play, Wind, Heart, BarChart3, Settings, ChevronRight, Flame, Target, Calendar, BookOpen } from 'lucide-react';
import { useApp } from '@/lib/app-context';
import { AdBanner } from '@/components/AdBanner';

export default function Dashboard() {
  const { user, currentDay, completedDays, condition } = useApp();
  const [, setLocation] = useLocation();
  const [greeting, setGreeting] = useState('Good morning');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const streak = completedDays.length;
  const progress = Math.round((currentDay / 30) * 100);
  const userName = user?.name?.split('_')[0] || 'Champion';

  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="px-5 pt-8 pb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-gray-500 text-sm">{greeting}</p>
            <h1 className="text-2xl font-bold text-gray-900">{userName}</h1>
          </div>
          <button 
            onClick={() => setLocation('/settings')}
            className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center"
            data-testid="button-settings"
          >
            <Settings size={20} className="text-gray-600" />
          </button>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-5 text-white mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-blue-100 text-sm mb-1">Your Progress</p>
              <h2 className="text-3xl font-bold">Day {currentDay} of 30</h2>
            </div>
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold">{progress}%</span>
            </div>
          </div>
          <div className="w-full h-2 bg-white/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <button 
            onClick={() => setLocation('/days')}
            className="w-full mt-4 bg-white text-blue-600 font-bold py-3 rounded-xl flex items-center justify-center gap-2"
            data-testid="button-start-workout"
          >
            <Play size={18} />
            Start Today's Workout
          </button>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-orange-50 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Flame size={20} className="text-orange-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{streak}</p>
            <p className="text-xs text-gray-500">Day Streak</p>
          </div>
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Target size={20} className="text-green-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{completedDays.length}</p>
            <p className="text-xs text-gray-500">Completed</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Calendar size={20} className="text-purple-500" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{30 - currentDay + 1}</p>
            <p className="text-xs text-gray-500">Days Left</p>
          </div>
        </div>

        <AdBanner />

        <div className="mt-6">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Quick Actions</h3>
          <div className="space-y-3">
            <QuickAction 
              icon={Play}
              iconBg="bg-blue-100"
              iconColor="text-blue-600"
              title="Today's Exercises"
              subtitle={`${condition === 'ED' ? 'Strength & blood flow' : 'Control & timing'} focus`}
              onClick={() => setLocation('/days')}
            />
            <QuickAction 
              icon={Wind}
              iconBg="bg-purple-100"
              iconColor="text-purple-600"
              title="Meditation"
              subtitle="Reduce stress & anxiety"
              onClick={() => setLocation('/meditation')}
            />
            <QuickAction 
              icon={Heart}
              iconBg="bg-pink-100"
              iconColor="text-pink-600"
              title="Log Mood"
              subtitle="Track your emotional state"
              onClick={() => setLocation('/mood')}
            />
            <QuickAction 
              icon={BarChart3}
              iconBg="bg-green-100"
              iconColor="text-green-600"
              title="View Progress"
              subtitle="See your improvement over time"
              onClick={() => setLocation('/progress')}
            />
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-bold text-gray-900">Learn & Improve</h3>
            <button 
              onClick={() => setLocation('/articles')} 
              className="text-sm text-blue-600 font-medium flex items-center gap-1"
              data-testid="link-see-all-learn"
            >
              See All <ChevronRight size={14} />
            </button>
          </div>
          <div className="space-y-3">
            <LearnCard
              title="Understanding Your Condition"
              subtitle={condition === 'PE' ? 'Why PE happens & how to fix it' : 'Root causes of ED explained'}
              icon="📚"
              onClick={() => setLocation('/articles')}
            />
            <LearnCard
              title="Pelvic Floor Exercises"
              subtitle="Complete guide to kegel training"
              icon="💪"
              onClick={() => setLocation('/articles')}
            />
            <LearnCard
              title="Diet & Nutrition Tips"
              subtitle={condition === 'PE' ? 'Foods that help with control' : 'Foods that boost blood flow'}
              icon="🥗"
              onClick={() => setLocation('/meal-plan')}
            />
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-4">
          <p className="text-sm text-blue-800">
            <span className="font-semibold">Daily Tip:</span> Stay consistent with your exercises. Even 10 minutes a day makes a difference in your journey.
          </p>
        </div>
      </div>
    </div>
  );
}

function LearnCard({ title, subtitle, icon, onClick }: { title: string; subtitle: string; icon: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-gray-50 hover:bg-gray-100 rounded-xl p-4 flex items-center gap-4 transition-colors"
      data-testid={`learn-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 text-left">
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
      <ChevronRight size={20} className="text-gray-400" />
    </button>
  );
}

function QuickAction({ 
  icon: Icon, 
  iconBg, 
  iconColor, 
  title, 
  subtitle, 
  onClick 
}: { 
  icon: any; 
  iconBg: string; 
  iconColor: string; 
  title: string; 
  subtitle: string; 
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-gray-50 hover:bg-gray-100 rounded-xl p-4 flex items-center gap-4 transition-colors"
      data-testid={`button-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center flex-shrink-0`}>
        <Icon size={24} className={iconColor} />
      </div>
      <div className="flex-1 text-left">
        <h4 className="font-semibold text-gray-900">{title}</h4>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
      <ChevronRight size={20} className="text-gray-400" />
    </button>
  );
}
