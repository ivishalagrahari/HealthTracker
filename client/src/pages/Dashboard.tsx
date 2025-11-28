import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Activity, Brain, Play, BookOpen, BarChart3, ChevronRight, Sparkles, Wind, Apple, TrendingUp, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import { PlanDisplay } from '@/components/PlanDisplay';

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
          setCurrentDay(data?.currentDay || 1);
        }
      } catch (error) {
        console.error("Error fetching current day:", error);
      }
    };
    fetchData();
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
            <p className="text-[#B0C4DE] text-sm font-medium mb-2">Daily Routine</p>
            <h3 className="text-4xl font-bold text-white mb-4">8 min</h3>
            <Button 
              onClick={() => setLocation('/exercises')}
              className="bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold px-8 py-3 rounded-full z-20 relative"
            >
              <Play size={18} className="mr-2" />
              Start Today's Plan
            </Button>
          </div>
        </div>

        {/* PERFORMANCE SNAPSHOTS */}
        <div className="grid grid-cols-1 gap-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="group backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-4 hover:border-[#F2B43B]/40 transition-all cursor-pointer">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-3">Pelvic Floor</p>
              <div className="w-full bg-white/10 rounded-full h-2 mb-3 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#F2B43B] to-[#FFC857] rounded-full" style={{ width: '72%' }} />
              </div>
              <p className="text-lg font-bold text-white">72%</p>
            </div>

            <div className="group backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-4 hover:border-[#1A66FF]/40 transition-all cursor-pointer">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-3">Control</p>
              <div className="w-full bg-white/10 rounded-full h-2 mb-3 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] rounded-full" style={{ width: '58%' }} />
              </div>
              <p className="text-lg font-bold text-white">58%</p>
            </div>

            <div className="group backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-4 hover:border-green-400/40 transition-all cursor-pointer">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-3">Confidence</p>
              <div className="w-full bg-white/10 rounded-full h-2 mb-3 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full" style={{ width: '85%' }} />
              </div>
              <p className="text-lg font-bold text-white">85%</p>
            </div>
          </div>
        </div>

        {/* TODAY'S EXERCISES */}
        <div className="relative group cursor-pointer" onClick={() => setLocation('/exercises')}>
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#F2B43B] to-[#FFC857] rounded-2xl blur opacity-40 group-hover:opacity-60 transition pointer-events-none" />
          <Card className="relative bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border border-[#F2B43B]/30 p-6 rounded-2xl">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#F2B43B]/20 rounded-lg">
                  <Activity size={20} className="text-[#F2B43B]" />
                </div>
                <h3 className="text-lg font-bold text-white">Today's Exercises</h3>
              </div>
              <ChevronRight size={20} className="text-[#F2B43B]" />
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {[
                { name: 'Kegel', duration: '5 min', icon: '💪' },
                { name: 'Breathing', duration: '3 min', icon: '🫁' },
                { name: 'Control', duration: '7 min', icon: '⚡' }
              ].map((exercise, idx) => (
                <button
                  key={idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLocation('/exercises');
                  }}
                  className="bg-white/5 hover:bg-[#F2B43B]/10 border border-white/10 hover:border-[#F2B43B]/30 rounded-xl p-3 text-center transition-all group/exercise"
                >
                  <div className="text-2xl mb-2">{exercise.icon}</div>
                  <p className="text-xs font-semibold text-white">{exercise.name}</p>
                  <p className="text-xs text-[#B0C4DE]">{exercise.duration}</p>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* BREATHING ROUTINE */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] rounded-2xl blur opacity-40 group-hover:opacity-60 transition pointer-events-none" />
          <Card className="relative bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border border-[#1A66FF]/30 p-6 rounded-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="p-3 bg-[#1A66FF]/20 rounded-xl">
                  <Wind size={24} className="text-[#1A66FF] animate-pulse" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Breathing Routine</h3>
                  <p className="text-sm text-[#B0C4DE]">5 minutes • Proven technique</p>
                </div>
              </div>
              <Button onClick={() => setLocation('/exercises')} className="bg-[#1A66FF] hover:bg-[#0E4B91] text-white font-bold px-6 py-2 rounded-full z-20 relative">
                Start
              </Button>
            </div>
          </Card>
        </div>

        {/* GUIDED MEDITATION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative group cursor-pointer"
          onClick={() => setLocation('/meditation')}
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-purple-600 rounded-2xl blur opacity-40 group-hover:opacity-60 transition pointer-events-none" />
          <Card className="relative bg-gradient-to-br from-violet-900/30 to-purple-900/20 border border-violet-500/30 p-6 rounded-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 flex-1">
                <div className="p-3 bg-violet-500/20 rounded-xl animate-pulse">
                  <Sparkles size={24} className="text-violet-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">🧘 Guided Meditation</h3>
                  <p className="text-sm text-[#B0C4DE]">Stress relief & deep relaxation</p>
                </div>
              </div>
              <Button onClick={() => setLocation('/meditation')} className="bg-violet-600 hover:bg-violet-700 text-white font-bold px-6 py-2 rounded-full z-20 relative">
                Start
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* AI INTELLIGENCE HUB */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1A2E] to-[#0F0F1E] border border-[#F2B43B]/20 p-6 cursor-pointer" onClick={() => setLocation('/progress')}>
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
        </div>

        {/* PERSONALIZED 30-DAY PLAN */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span className="text-2xl">📋</span> Your Personalized Plan
          </h2>
          <PlanDisplay currentDay={currentDay} />
        </motion.div>

        {/* QUICK GRID */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: Play, label: 'Exercise Videos', color: 'from-[#F2B43B]', border: 'border-[#F2B43B]/30', route: '/exercises' },
            { icon: BookOpen, label: 'Articles', color: 'from-[#1A66FF]', border: 'border-[#1A66FF]/30', route: '/articles' },
            { icon: BarChart3, label: 'Reports', color: 'from-green-400', border: 'border-green-400/30', route: '/progress' },
            { icon: Apple, label: 'Meal Plans', color: 'from-[#0E4B91]', border: 'border-[#0E4B91]/30', route: '/meal-plan' }
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => setLocation(item.route)}
              className={`group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border ${item.border} rounded-2xl p-6 text-center hover:from-white/20 hover:to-white/10 transition-all`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} to-transparent flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                <item.icon size={24} className="text-white" />
              </div>
              <p className="font-semibold text-white group-hover:text-white">{item.label}</p>
            </button>
          ))}
        </div>

        {/* TIP OF THE DAY */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1A66FF]/20 to-[#0E4B91]/20 border border-[#1A66FF]/40 p-6 backdrop-blur-xl">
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
        </div>
      </div>
    </div>
  );
}
