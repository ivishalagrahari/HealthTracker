import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';
import { Activity, Brain, TrendingUp, Zap, Play, BookOpen, BarChart3, Clock, ChevronRight, Sparkles, Wind, Apple } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [currentDay, setCurrentDay] = useState(1);
  const [dailyScore, setDailyScore] = useState(78);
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
        const dayRes = await fetch('/api/user/current-day', {
          credentials: 'include'
        });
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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* HERO HEADER */}
      <motion.div variants={itemVariants} className="relative overflow-hidden pt-8 px-6 pb-12">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1000 200" preserveAspectRatio="none">
            <defs>
              <pattern id="mesh" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M0,0 L100,0 L100,100 L0,100 Z" fill="none" stroke="#F2B43B" strokeWidth="0.5" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="1000" height="200" fill="url(#mesh)" />
          </svg>
        </div>

        <div className="relative z-10">
          <motion.h1
            className="text-4xl font-bold text-white mb-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            Hello, {userName}
          </motion.h1>
          <motion.p
            className="text-lg text-[#B0C4DE] mb-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Your Personalized Improvement Dashboard
          </motion.p>
          <motion.p
            className="text-sm text-[#88A0BB] mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            {currentDate} • Day {currentDay}
          </motion.p>

          {/* TODAY'S SCORE CAPSULE */}
          <motion.div
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/40 rounded-full px-4 py-2 backdrop-blur-md"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#F2B43B] animate-pulse" />
              <span className="text-sm font-semibold text-[#F2B43B]">Today's Score</span>
              <span className="text-lg font-bold text-white">{dailyScore}%</span>
              <TrendingUp size={16} className="text-green-400" />
            </div>
          </motion.div>
        </div>
      </motion.div>

      <div className="px-6 space-y-8">
        {/* CENTERPIECE - 3D NEON PROGRESS RING */}
        <motion.div variants={itemVariants} className="relative h-64 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Outer glow */}
            <div className="absolute w-56 h-56 rounded-full bg-gradient-to-br from-[#F2B43B]/30 to-[#1A66FF]/30 blur-3xl animate-pulse" />
            
            {/* Ring container */}
            <svg className="w-56 h-56 transform -rotate-90" viewBox="0 0 200 200">
              {/* Background circle */}
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="rgba(26, 102, 255, 0.1)"
                strokeWidth="3"
              />
              {/* Progress circle with glow */}
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <motion.circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="url(#progressGradient)"
                strokeWidth="4"
                strokeDasharray={`${Math.PI * 180 * (currentDay / 90)} ${Math.PI * 180}`}
                filter="url(#glow)"
                initial={{ strokeDashoffset: Math.PI * 180 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 2, ease: "easeOut" }}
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

          {/* Center content */}
          <div className="relative z-10 text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-[#B0C4DE] text-sm font-medium mb-2">Daily Routine</p>
              <h3 className="text-4xl font-bold text-white mb-4">8 min</h3>
              <Button 
                onClick={() => setLocation('/exercises')}
                className="bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-[#F2B43B]/50"
              >
                <Play size={18} className="mr-2" />
                Start Today's Plan
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* PERFORMANCE SNAPSHOTS */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 gap-4">
          <div className="grid grid-cols-3 gap-3">
            {/* Card 1: Pelvic Floor Strength */}
            <motion.div
              whileHover={{ y: -5 }}
              className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-4 hover:border-[#F2B43B]/40 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#F2B43B]/0 to-[#1A66FF]/0 group-hover:from-[#F2B43B]/10 group-hover:to-[#1A66FF]/10 rounded-2xl transition-all" />
              <div className="relative z-10">
                <p className="text-xs text-[#B0C4DE] font-semibold mb-3">Pelvic Floor</p>
                <div className="w-full bg-white/10 rounded-full h-2 mb-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#F2B43B] to-[#FFC857] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '72%' }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                  />
                </div>
                <p className="text-lg font-bold text-white">72%</p>
              </div>
            </motion.div>

            {/* Card 2: Control Level */}
            <motion.div
              whileHover={{ y: -5 }}
              className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-4 hover:border-[#1A66FF]/40 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#1A66FF]/0 to-[#0E4B91]/0 group-hover:from-[#1A66FF]/10 group-hover:to-[#0E4B91]/10 rounded-2xl transition-all" />
              <div className="relative z-10">
                <p className="text-xs text-[#B0C4DE] font-semibold mb-3">Control</p>
                <div className="w-full bg-white/10 rounded-full h-2 mb-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '58%' }}
                    transition={{ duration: 1.5, delay: 0.7 }}
                  />
                </div>
                <p className="text-lg font-bold text-white">58%</p>
              </div>
            </motion.div>

            {/* Card 3: Confidence */}
            <motion.div
              whileHover={{ y: -5 }}
              className="group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-4 hover:border-green-400/40 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-400/0 to-green-600/0 group-hover:from-green-400/10 group-hover:to-green-600/10 rounded-2xl transition-all" />
              <div className="relative z-10">
                <p className="text-xs text-[#B0C4DE] font-semibold mb-3">Confidence</p>
                <div className="w-full bg-white/10 rounded-full h-2 mb-3 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 1.5, delay: 0.9 }}
                  />
                </div>
                <p className="text-lg font-bold text-white">85%</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* TODAY'S EXERCISES */}
        <motion.div variants={itemVariants} className="relative group cursor-pointer" onClick={() => setLocation('/exercises')}>
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#F2B43B] to-[#FFC857] rounded-2xl blur opacity-40 group-hover:opacity-60 transition duration-1000" />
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
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/5 hover:bg-[#F2B43B]/10 border border-white/10 hover:border-[#F2B43B]/30 rounded-xl p-3 text-center transition-all group/exercise"
                >
                  <div className="text-2xl mb-2">{exercise.icon}</div>
                  <p className="text-xs font-semibold text-white">{exercise.name}</p>
                  <p className="text-xs text-[#B0C4DE]">{exercise.duration}</p>
                </motion.button>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* BREATHING ROUTINE */}
        <motion.div variants={itemVariants} className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] rounded-2xl blur opacity-40 group-hover:opacity-60 transition duration-1000" />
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
              <Button onClick={() => setLocation('/exercises')} className="bg-[#1A66FF] hover:bg-[#0E4B91] text-white font-bold px-6 py-2 rounded-full">
                Start
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* AI INTELLIGENCE HUB */}
        <motion.div variants={itemVariants} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1A2E] to-[#0F0F1E] border border-[#F2B43B]/20 p-6 cursor-pointer" onClick={() => setLocation('/progress')}>
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#F2B43B]/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#1A66FF]/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 flex items-center gap-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="p-3 bg-gradient-to-br from-[#F2B43B] to-[#1A66FF] rounded-xl flex-shrink-0"
            >
              <Brain size={28} className="text-white" />
            </motion.div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-white mb-1">PrimeMen AI Coach</h3>
              <p className="text-sm text-[#B0C4DE]">Analyzing your progress & optimizing your plan</p>
            </div>
            <Button onClick={() => setLocation('/progress')} className="bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold px-6 py-2 rounded-full flex-shrink-0">
              View Report
            </Button>
          </div>
        </motion.div>

        {/* QUICK GRID */}
        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
          {[
            { icon: Play, label: 'Exercise Videos', color: 'from-[#F2B43B]', border: 'border-[#F2B43B]/30', route: '/exercises' },
            { icon: BookOpen, label: 'Articles', color: 'from-[#1A66FF]', border: 'border-[#1A66FF]/30', route: '/articles' },
            { icon: BarChart3, label: 'Reports', color: 'from-green-400', border: 'border-green-400/30', route: '/progress' },
            { icon: Apple, label: 'Meal Plans', color: 'from-[#0E4B91]', border: 'border-[#0E4B91]/30', route: '/meal-plan' }
          ].map((item, idx) => (
            <motion.button
              key={idx}
              onClick={() => setLocation(item.route)}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`group relative backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border ${item.border} rounded-2xl p-6 text-center hover:from-white/20 hover:to-white/10 transition-all`}
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: idx * 0.2 }}
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} to-transparent flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:shadow-[${item.color}]/50`}
              >
                <item.icon size={24} className="text-white" />
              </motion.div>
              <p className="font-semibold text-white group-hover:text-white">{item.label}</p>
            </motion.button>
          ))}
        </motion.div>

        {/* TIP OF THE DAY */}
        <motion.div variants={itemVariants} className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1A66FF]/20 to-[#0E4B91]/20 border border-[#1A66FF]/40 p-6 backdrop-blur-xl">
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-[#1A66FF]/20 rounded-full blur-3xl" />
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
    </motion.div>
  );
}
