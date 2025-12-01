import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Activity, Brain, Play, BookOpen, BarChart3, ChevronRight, Sparkles, Wind, Apple, TrendingUp, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';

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
    
    // Refresh every 60 seconds to update day automatically
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      {/* HERO HEADER */}
      <div className="pt-8 px-6 pb-12">
        <h1 className="text-4xl font-bold text-white mb-2">Hello, {userName}</h1>
        <p className="text-lg text-[#B0C4DE] mb-1">Your Personalized Improvement Dashboard</p>
        <p className="text-sm text-[#88A0BB] mb-4">{currentDate} • Day {currentDay}</p>

        {/* TODAY'S SCORE CAPSULE */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/40 rounded-full px-4 py-2 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#F2B43B] animate-pulse" />
            <span className="text-sm font-semibold text-[#F2B43B]">Today's Score</span>
            <span className="text-lg font-bold text-white">{dailyScore}%</span>
            <TrendingUp size={16} className="text-green-400" />
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* CENTERPIECE - PROGRESS RING */}
        <div className="relative h-56 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="absolute w-52 h-52 rounded-full bg-gradient-to-br from-[#F2B43B]/20 to-[#1A66FF]/20 blur-3xl" />
            <svg className="w-52 h-52 transform -rotate-90" viewBox="0 0 200 200">
              <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(26, 102, 255, 0.1)" strokeWidth="3" />
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="4"
                strokeDasharray={`${Math.PI * 180 * (currentDay / 90)} ${Math.PI * 180}`}
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F2B43B" />
                  <stop offset="100%" stopColor="#1A66FF" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="relative z-10 text-center">
            <p className="text-[#B0C4DE] text-sm font-medium mb-2">30-Day Personalized Plan</p>
            <h3 className="text-4xl font-bold text-white mb-4">Day {currentDay}</h3>
            <Button 
              onClick={() => setLocation('/plan')}
              className="bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold px-8 py-3 rounded-full z-20 relative"
              data-testid="button-your-30-days-plan"
            >
              <Play size={18} className="mr-2" />
              Your 30 Days Plan
            </Button>
          </div>
        </div>

        {/* MAIN CARDS */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {/* EXERCISE CARD */}
          <Card className="bg-gradient-to-br from-[#1A66FF]/20 to-[#0E4B91]/20 border-[#1A66FF]/40 overflow-hidden group hover:border-[#1A66FF]/60 transition-all">
            <div className="relative p-6 flex items-center gap-4">
              <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#1A66FF]/10 rounded-full blur-3xl group-hover:bg-[#1A66FF]/20 transition-all pointer-events-none" />
              <div className="p-3 bg-gradient-to-br from-[#1A66FF] to-[#0E4B91] rounded-xl flex-shrink-0">
                <Activity size={28} className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Today's Workout</h3>
                <p className="text-sm text-[#B0C4DE]">Complete your personalized routine</p>
              </div>
              <Button onClick={() => setLocation('/plan')} className="bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] hover:from-[#0E4B91] hover:to-[#0A1A2F] text-white font-bold px-6 py-2 rounded-full flex-shrink-0 z-20 relative">
                Start
              </Button>
            </div>
          </Card>

          {/* MEDITATION CARD */}
          <Card className="bg-gradient-to-br from-violet-600/20 to-purple-600/20 border-violet-600/40 overflow-hidden group hover:border-violet-600/60 transition-all">
            <div className="relative p-6 flex items-center gap-4">
              <div className="absolute -right-20 -top-20 w-40 h-40 bg-violet-600/10 rounded-full blur-3xl group-hover:bg-violet-600/20 transition-all pointer-events-none" />
              <div className="p-3 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex-shrink-0">
                <Wind size={28} className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">🧘 Guided Meditation</h3>
                <p className="text-sm text-[#B0C4DE]">Stress relief & deep relaxation</p>
              </div>
              <Button onClick={() => setLocation('/meditation')} className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-6 py-2 rounded-full z-20 relative">
                Start
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* AI INTELLIGENCE HUB */}
        <motion.div 
          className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1A2E] to-[#0F0F1E] border border-[#F2B43B]/20 p-6 cursor-pointer hover:border-[#F2B43B]/40 transition-all"
          onClick={() => setLocation('/progress')}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#F2B43B]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-[#F2B43B] to-[#1A66FF] rounded-xl flex-shrink-0">
              <Brain size={28} className="text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-1">PrimeMen AI Coach</h3>
              <p className="text-sm text-[#B0C4DE]">Analyzing your progress & optimizing your plan</p>
            </div>
            <Button onClick={() => setLocation('/progress')} className="bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold px-6 py-2 rounded-full flex-shrink-0 z-20 relative">
              View Report
            </Button>
          </div>
        </motion.div>

        {/* QUICK GRID */}
        <motion.div 
          className="grid grid-cols-2 gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {[
            { icon: Play, label: 'Exercise Videos', color: 'from-[#F2B43B]', border: 'border-[#F2B43B]/30', route: '/exercises' },
            { icon: BookOpen, label: 'Articles', color: 'from-[#1A66FF]', border: 'border-[#1A66FF]/30', route: '/articles' },
            { icon: BarChart3, label: 'Reports', color: 'from-green-400', border: 'border-green-400/30', route: '/progress' },
            { icon: Apple, label: 'Meal Plans', color: 'from-[#0E4B91]', border: 'border-[#0E4B91]/30', route: '/meal-plan' }
          ].map((item, idx) => (
            <motion.button
              key={idx}
              onClick={() => setLocation(item.route)}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border ${item.border} rounded-2xl p-6 text-center hover:from-white/20 hover:to-white/10 transition-all`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} to-transparent flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                <item.icon size={24} className="text-white" />
              </div>
              <p className="font-semibold text-white group-hover:text-white">{item.label}</p>
            </motion.button>
          ))}
        </motion.div>

        {/* TIP OF THE DAY */}
        <motion.div 
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1A66FF]/20 to-[#0E4B91]/20 border border-[#1A66FF]/40 p-6 backdrop-blur-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#1A66FF]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex items-start gap-4">
            <div className="p-2 bg-[#1A66FF]/30 rounded-lg flex-shrink-0">
              <Sparkles size={24} className="text-[#1A66FF]" />
            </div>
            <div>
              <p className="text-sm text-[#B0C4DE] font-semibold mb-1">Tip of the Day</p>
              <p className="text-white font-medium">Consistency is key to progress. Complete your daily routine even when motivation is low.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
