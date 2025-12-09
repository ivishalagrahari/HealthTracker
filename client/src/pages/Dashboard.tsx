import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Activity, Brain, Play, BookOpen, BarChart3, Sparkles, Wind, Apple, TrendingUp, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { AdBanner } from '@/components/AdBanner';

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [currentDay, setCurrentDay] = useState(1);
  const [dailyScore] = useState(78);
  const [userName, setUserName] = useState('Champion');
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    if (user) {
      const name = (user as any).name?.split(' ')[0] || 'Champion';
      setUserName(name);
    }
  }, [user]);

  useEffect(() => {
    const today = new Date();
    const options: Intl.DateTimeFormatOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setCurrentDate(today.toLocaleDateString('en-US', options));
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dayRes = await fetch('/api/user/current-day', { credentials: 'include' });
        if (dayRes.ok) {
          const data = await dayRes.json();
          setCurrentDay(Math.min(30, Math.max(1, data?.currentDay || 1)));
        }
      } catch (error) {
        console.error("Error fetching current day:", error);
      }
    };
    
    fetchData();
    
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gray-50 pb-24 min-h-screen">
      {/* HERO HEADER */}
      <div className="pt-8 px-6 pb-8 bg-white border-b border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Hello, {userName}</h1>
        <p className="text-base text-gray-600 mb-1">Your Personalized Improvement Dashboard</p>
        <p className="text-sm text-gray-500 mb-4">{currentDate} • Day {currentDay}</p>

        {/* TODAY'S SCORE CAPSULE */}
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-full px-4 py-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-sm font-semibold text-blue-600">Today's Score</span>
            <span className="text-lg font-bold text-gray-900">{dailyScore}%</span>
            <TrendingUp size={16} className="text-green-500" />
          </div>
        </div>
      </div>

      <div className="px-4 py-6 space-y-5">
        {/* CENTERPIECE - PROGRESS RING */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="relative h-48 flex items-center justify-center">
            <svg className="w-44 h-44 transform -rotate-90" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" fill="none" stroke="#e5e7eb" strokeWidth="8" />
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="8"
                strokeDasharray={`${Math.PI * 180 * (currentDay / 30)} ${Math.PI * 180}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <p className="text-gray-500 text-sm font-medium mb-1">30-Day Plan</p>
              <h3 className="text-4xl font-bold text-gray-900">Day {currentDay}</h3>
            </div>
          </div>
          <Button 
            onClick={() => setLocation('/plan')}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl mt-4"
            data-testid="button-your-30-days-plan"
          >
            <Play size={18} className="mr-2" />
            Your 30 Days Plan
          </Button>
        </div>

        {/* AD BANNER FOR FREE USERS */}
        <AdBanner />

        {/* MAIN CARDS */}
        <div className="space-y-3">
          {/* EXERCISE CARD */}
          <Card className="bg-white border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 flex items-center gap-4">
              <div className="p-3 bg-blue-100 rounded-xl flex-shrink-0">
                <Activity size={24} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-gray-900">Today's Workout</h3>
                <p className="text-sm text-gray-500">Complete your personalized routine</p>
              </div>
              <Button onClick={() => setLocation('/plan')} className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-5 py-2 rounded-lg">
                Start
              </Button>
            </div>
          </Card>

          {/* MEDITATION CARD */}
          <Card className="bg-white border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 flex items-center gap-4">
              <div className="p-3 bg-purple-100 rounded-xl flex-shrink-0">
                <Wind size={24} className="text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-gray-900">Guided Meditation</h3>
                <p className="text-sm text-gray-500">Stress relief & deep relaxation</p>
              </div>
              <Button onClick={() => setLocation('/meditation')} className="bg-purple-500 hover:bg-purple-600 text-white font-bold px-5 py-2 rounded-lg">
                Start
              </Button>
            </div>
          </Card>

          {/* MOOD TRACKER CARD */}
          <Card className="bg-white border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 flex items-center gap-4">
              <div className="p-3 bg-pink-100 rounded-xl flex-shrink-0">
                <Heart size={24} className="text-pink-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-gray-900">Mood Tracker</h3>
                <p className="text-sm text-gray-500">Log your emotional well-being</p>
              </div>
              <Button onClick={() => setLocation('/mood')} className="bg-pink-500 hover:bg-pink-600 text-white font-bold px-5 py-2 rounded-lg" data-testid="button-mood-tracker">
                Log
              </Button>
            </div>
          </Card>
        </div>

        {/* AI INTELLIGENCE HUB */}
        <Card 
          className="bg-white border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition-all"
          onClick={() => setLocation('/progress')}
        >
          <div className="p-4 flex items-center gap-4">
            <div className="p-3 bg-amber-100 rounded-xl flex-shrink-0">
              <Brain size={24} className="text-amber-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-gray-900">PrimeMen AI Coach</h3>
              <p className="text-sm text-gray-500">Analyzing your progress & optimizing your plan</p>
            </div>
            <Button className="bg-amber-500 hover:bg-amber-600 text-white font-bold px-4 py-2 rounded-lg">
              View
            </Button>
          </div>
        </Card>

        {/* QUICK GRID */}
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Play, label: 'Exercises', color: 'bg-orange-100', iconColor: 'text-orange-600', route: '/exercises' },
            { icon: BookOpen, label: 'Articles', color: 'bg-blue-100', iconColor: 'text-blue-600', route: '/articles' },
            { icon: BarChart3, label: 'Reports', color: 'bg-green-100', iconColor: 'text-green-600', route: '/progress' },
            { icon: Apple, label: 'Meal Plans', color: 'bg-red-100', iconColor: 'text-red-600', route: '/meal-plan' }
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => setLocation(item.route)}
              className="bg-white border border-gray-100 shadow-sm rounded-xl p-5 text-center hover:shadow-md transition-all"
            >
              <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mx-auto mb-3`}>
                <item.icon size={22} className={item.iconColor} />
              </div>
              <p className="font-semibold text-gray-900 text-sm">{item.label}</p>
            </button>
          ))}
        </div>

        {/* TIP OF THE DAY */}
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
              <Sparkles size={20} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-blue-600 font-semibold mb-1">Tip of the Day</p>
              <p className="text-gray-700 text-sm">Consistency is key to progress. Complete your daily routine even when motivation is low.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
