import { useState, useEffect } from 'react';
import { Brain, TrendingUp, AlertCircle, Zap, Heart, Target, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { useAuth } from '@/hooks/useAuth';

interface TrendData {
  day: string;
  erectControl: number;
  ejacControl: number;
}

export default function Progress() {
  const { user } = useAuth();
  const [currentDay, setCurrentDay] = useState(1);
  const [trendData, setTrendData] = useState<TrendData[]>([]);
  const [metrics, setMetrics] = useState({
    pelvicStrength: 76,
    erectionQuality: 82,
    ejaculationControl: 79,
    confidence: 88,
    weeklyCompletion: 82,
    streak: 6,
  });

  const condition = (user as any)?.condition || 'ED';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dayRes, metricsRes] = await Promise.all([
          fetch('/api/user/current-day', { credentials: 'include' }),
          fetch('/api/progress/performance-metrics', { credentials: 'include' })
        ]);
        
        if (dayRes.ok) {
          const { currentDay } = await dayRes.json();
          setCurrentDay(currentDay);
        }
        
        if (metricsRes.ok) {
          const data = await metricsRes.json();
          setMetrics(data);
          setTrendData(data.trendData || trendData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const pelvicStrength = metrics.pelvicStrength;
  const erectionQuality = metrics.erectionQuality;
  const ejaculationControl = metrics.ejaculationControl;
  const confidence = metrics.confidence;
  const weeklyCompletion = metrics.weeklyCompletion;
  const streak = metrics.streak;

  const circleGauge = (value: number, maxValue: number = 100) => {
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (value / maxValue) * circumference;
    return { circumference, strokeDashoffset };
  };

  const timelineEvents = [
    { id: 1, title: 'Higher pelvic floor hold time', date: '3 days ago', icon: '💪' },
    { id: 2, title: 'Better control during stimulation', date: '5 days ago', icon: '🎯' },
    { id: 3, title: 'Reduced anxiety markers', date: '7 days ago', icon: '😌' },
    { id: 4, title: 'Improved morning response', date: '9 days ago', icon: '⚡' },
  ];

  const aiInsights = [
    '✓ Your pelvic floor exercises are showing 18% improvement week-over-week. Maintain daily 15-min sessions.',
    '✓ Ejaculation control has stabilized. Focus on deep breathing techniques during intimate moments.',
    '✓ Confidence spike detected! This correlates with 6-day streak. Keep momentum for next 14 days.',
  ];

  const recommendations = [
    { title: 'Advanced Kegel Progressions', desc: 'Level up your pelvic floor training', icon: '📈' },
    { title: 'Stress Management Protocol', desc: 'New guided breathwork sessions added', icon: '🧘' },
    { title: 'Nutrition & Hormonal Optimization', desc: 'Personalized meal plan update', icon: '🥗' },
  ];

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-30 bg-[#0A1A2F]/95 backdrop-blur-md border-b border-[#F2B43B]/20 px-6 py-8"
      >
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-4xl font-bold text-white mb-1">Your Performance Report</h1>
            <div className="flex items-center gap-2 text-[#F2B43B]">
              <Brain size={16} />
              <p className="text-sm font-semibold">
                {condition === 'ED' 
                  ? 'Your erectile control improved by 12% this week'
                  : 'Your ejaculation control improved by 15% this week'
                }
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[#B0C4DE] text-sm">Day {currentDay}</p>
            <p className="text-xs text-[#88A0BB]">Premium Analytics</p>
          </div>
        </div>

        {/* Subtle Neural Network Pattern */}
        <div className="absolute top-0 right-0 opacity-10 w-40 h-40">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="20" cy="20" r="2" fill="#F2B43B" />
            <circle cx="80" cy="20" r="2" fill="#F2B43B" />
            <circle cx="50" cy="50" r="2" fill="#F2B43B" />
            <circle cx="20" cy="80" r="2" fill="#F2B43B" />
            <circle cx="80" cy="80" r="2" fill="#F2B43B" />
            <line x1="20" y1="20" x2="80" y2="20" stroke="#F2B43B" strokeWidth="0.5" />
            <line x1="20" y1="20" x2="50" y2="50" stroke="#F2B43B" strokeWidth="0.5" />
            <line x1="80" y1="20" x2="50" y2="50" stroke="#F2B43B" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="20" y2="80" stroke="#F2B43B" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="80" y2="80" stroke="#F2B43B" strokeWidth="0.5" />
          </svg>
        </div>
      </motion.div>

      <div className="px-6 py-8 space-y-8">
        {/* HERO CHART */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A1A3E]/60 to-[#0D0D1F]/60 border border-[#F2B43B]/30 p-8 backdrop-blur-xl"
        >
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#F2B43B]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#1A66FF]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <h3 className="text-xl font-bold text-white mb-2">Weekly Trend Analysis</h3>
            <p className="text-sm text-[#B0C4DE] mb-6">Your performance metrics over the last 7 days</p>

            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                <XAxis dataKey="day" stroke="#88A0BB" style={{ fontSize: '12px' }} />
                <YAxis stroke="#88A0BB" style={{ fontSize: '12px' }} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(10, 26, 47, 0.95)',
                    border: '1px solid #F2B43B',
                    borderRadius: '12px',
                    boxShadow: '0 0 20px rgba(242, 180, 59, 0.2)',
                  }}
                  labelStyle={{ color: '#F2B43B' }}
                />
                <Line
                  type="monotone"
                  dataKey="erectControl"
                  stroke="#F2B43B"
                  strokeWidth={3}
                  dot={{ fill: '#F2B43B', r: 5 }}
                  isAnimationActive={true}
                  name="Erection Control"
                />
                <Line
                  type="monotone"
                  dataKey="ejacControl"
                  stroke="#1A66FF"
                  strokeWidth={3}
                  dot={{ fill: '#1A66FF', r: 5 }}
                  isAnimationActive={true}
                  name="Ejaculation Control"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* METRICS GRID - CONDITION SPECIFIC */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {condition === 'ED' ? (
            <>
              {/* ED: Pelvic Strength Score */}
              <div className="relative group rounded-2xl bg-gradient-to-br from-[#F2B43B]/20 to-[#F2B43B]/5 border border-[#F2B43B]/40 p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#F2B43B]/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-4">PELVIC STRENGTH</p>
              <div className="flex items-center justify-center mb-4">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(242, 180, 59, 0.1)" strokeWidth="8" />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#F2B43B"
                    strokeWidth="8"
                    strokeDasharray={`${(pelvicStrength / 100) * 314} 314`}
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                  <text x="60" y="65" textAnchor="middle" fontSize="28" fontWeight="bold" fill="white">
                    {pelvicStrength}%
                  </text>
                </svg>
              </div>
              <p className="text-xs text-[#88A0BB] text-center">Floor Strength</p>
            </div>
          </div>

          {/* ED: Erection Quality Index */}
          <div className="relative group rounded-2xl bg-gradient-to-br from-[#1A66FF]/20 to-[#1A66FF]/5 border border-[#1A66FF]/40 p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#1A66FF]/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-4">ERECTION QUALITY</p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#88A0BB]">Quality Index</span>
                    <span className="text-white font-bold">{erectionQuality}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#1A66FF]/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] rounded-full transition-all duration-500"
                      style={{ width: `${erectionQuality}%` }}
                    />
                  </div>
                </div>
                <p className="text-xs text-[#88A0BB]">Firmness & Durability</p>
              </div>
            </div>
          </div>

          {/* ED: Confidence Level */}
          <div className="relative group rounded-2xl bg-gradient-to-br from-violet-500/20 to-violet-500/5 border border-violet-500/40 p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-violet-500/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-4">CONFIDENCE</p>
              <div className="space-y-3">
                <div className="flex items-end gap-2 h-16">
                  {[60, 65, 72, 75, 82, 88, confidence].map((val, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ height: 0 }}
                      animate={{ height: `${val * 0.8}%` }}
                      transition={{ delay: idx * 0.1, duration: 0.5 }}
                      className="flex-1 bg-gradient-to-t from-violet-500 to-violet-300 rounded-t-lg"
                    />
                  ))}
                </div>
                <p className="text-xs text-center">
                  <span className="text-white font-bold">{confidence}%</span>
                  <span className="text-[#88A0BB]"> (+5% this week)</span>
                </p>
              </div>
            </div>
          </div>

          {/* ED: Recovery Index */}
          <div className="relative group rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 border border-cyan-500/40 p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-cyan-500/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-4">RECOVERY INDEX</p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#88A0BB]">Time to Recovery</span>
                    <span className="text-white font-bold">78%</span>
                  </div>
                  <div className="w-full h-2 bg-cyan-500/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-400 rounded-full transition-all duration-500"
                      style={{ width: `78%` }}
                    />
                  </div>
                </div>
                <p className="text-xs text-[#88A0BB]">Faster responses</p>
              </div>
            </div>
          </div>
            </>
          ) : (
            <>
              {/* PE: Ejaculation Control Score */}
              <div className="relative group rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 border border-emerald-500/40 p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-4">EJACULATION CONTROL</p>
              <div className="flex items-center justify-center mb-4">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(16, 185, 129, 0.1)" strokeWidth="8" />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#10B981"
                    strokeWidth="8"
                    strokeDasharray={`${(ejaculationControl / 100) * 314} 314`}
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                  <text x="60" y="65" textAnchor="middle" fontSize="28" fontWeight="bold" fill="white">
                    {ejaculationControl}%
                  </text>
                </svg>
              </div>
              <p className="text-xs text-[#88A0BB] text-center">Timing Precision</p>
            </div>
          </div>

          {/* PE: Pelvic Floor Endurance */}
          <div className="relative group rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 border border-orange-500/40 p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-violet-500/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-4">HOLD TIME</p>
              <div className="flex items-center justify-center mb-4">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(249, 115, 22, 0.1)" strokeWidth="8" />
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="#F97316"
                    strokeWidth="8"
                    strokeDasharray={`${(75 / 100) * 314} 314`}
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                  <text x="60" y="65" textAnchor="middle" fontSize="24" fontWeight="bold" fill="white">
                    2m 15s
                  </text>
                </svg>
              </div>
              <p className="text-xs text-[#88A0BB] text-center">Average Hold Duration</p>
            </div>
          </div>

          {/* PE: Confidence Level */}
          <div className="relative group rounded-2xl bg-gradient-to-br from-violet-500/20 to-violet-500/5 border border-violet-500/40 p-6 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-violet-500/30 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative z-10">
              <p className="text-xs text-[#B0C4DE] font-semibold mb-4">CONFIDENCE</p>
              <div className="space-y-3">
                <div className="flex items-end gap-2 h-16">
                  {[60, 65, 72, 75, 82, 88, confidence].map((val, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ height: 0 }}
                      animate={{ height: `${val * 0.8}%` }}
                      transition={{ delay: idx * 0.1, duration: 0.5 }}
                      className="flex-1 bg-gradient-to-t from-violet-500 to-violet-300 rounded-t-lg"
                    />
                  ))}
                </div>
                <p className="text-xs text-center">
                  <span className="text-white font-bold">{confidence}%</span>
                  <span className="text-[#88A0BB]"> (+5% this week)</span>
                </p>
              </div>
            </div>
          </div>
            </>
          )}
        </motion.div>

        {/* COMPLIANCE SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative rounded-3xl bg-gradient-to-br from-[#1A1A3E]/60 to-[#0D0D1F]/60 border border-[#F2B43B]/30 p-8 overflow-hidden"
        >
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-[#F2B43B]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Weekly Completion</h3>
              <p className="text-[#B0C4DE] mb-6">Your dedication to the program</p>

              <div className="space-y-4">
                <div className="flex gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => (
                    <motion.div
                      key={day}
                      whileHover={{ scale: 1.1 }}
                      className={`flex-1 aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                        idx < 6
                          ? 'bg-gradient-to-br from-[#F2B43B] to-[#FFC857] text-[#0A1A2F] shadow-lg shadow-[#F2B43B]/40'
                          : 'bg-white/10 text-[#B0C4DE] border border-white/20'
                      }`}
                      data-testid={`day-completion-${day}`}
                    >
                      {idx < 6 ? '✓' : day[0]}
                    </motion.div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-[#B0C4DE]">Weekly Progress</span>
                    <span className="text-lg font-bold text-[#F2B43B]">{weeklyCompletion}%</span>
                  </div>
                  <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${weeklyCompletion}%` }}
                      transition={{ duration: 1 }}
                      className="h-full bg-gradient-to-r from-[#F2B43B] to-[#1A66FF] rounded-full"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center">
              <svg width="180" height="180" viewBox="0 0 200 200" className="mb-4">
                <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(242, 180, 59, 0.1)" strokeWidth="12" />
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="#F2B43B"
                  strokeWidth="12"
                  strokeDasharray={`${(weeklyCompletion / 100) * 502} 502`}
                  strokeLinecap="round"
                  transform="rotate(-90 100 100)"
                  style={{
                    transition: 'stroke-dasharray 0.8s ease-out',
                  }}
                />
                <text x="100" y="110" textAnchor="middle" fontSize="48" fontWeight="bold" fill="white">
                  {weeklyCompletion}%
                </text>
              </svg>

              <div className="flex items-center gap-2 bg-gradient-to-r from-[#F2B43B]/30 to-[#1A66FF]/30 border border-[#F2B43B]/50 rounded-full px-6 py-3">
                <span className="text-3xl">🔥</span>
                <div>
                  <p className="text-xs text-[#B0C4DE]">Current Streak</p>
                  <p className="text-2xl font-bold text-[#F2B43B]">{streak} Days</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* IMPROVEMENT TIMELINE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative rounded-3xl bg-gradient-to-br from-[#1A1A3E]/60 to-[#0D0D1F]/60 border border-[#1A66FF]/30 p-8 overflow-hidden"
        >
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-[#1A66FF]/20 rounded-full blur-3xl pointer-events-none" />

          <h3 className="text-xl font-bold text-white mb-6 relative z-10">Improvement Timeline</h3>

          <div className="relative z-10 space-y-6">
            {timelineEvents.map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + idx * 0.1 }}
                className="flex gap-4"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1A66FF]/40 to-[#0E4B91]/40 flex items-center justify-center text-lg border border-[#1A66FF]/60">
                    {event.icon}
                  </div>
                  {idx < timelineEvents.length - 1 && (
                    <div className="w-1 h-8 bg-gradient-to-b from-[#1A66FF]/60 to-transparent mt-2" />
                  )}
                </div>
                <div className="flex-1 pt-2">
                  <p className="text-white font-semibold">{event.title}</p>
                  <p className="text-xs text-[#B0C4DE]">{event.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI INSIGHTS PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-br from-[#F2B43B]/30 to-[#F2B43B]/10 border border-[#F2B43B]/50 p-8 overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#F2B43B]/40 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <Brain size={24} className="text-[#F2B43B]" />
              <h3 className="text-2xl font-bold text-white">PrimeMen AI Coach Insights</h3>
            </div>

            <div className="space-y-4">
              {aiInsights.map((insight, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="flex gap-3 p-4 bg-white/5 rounded-xl border border-[#F2B43B]/30 hover:border-[#F2B43B]/60 transition-all"
                >
                  <div className="text-[#F2B43B] font-bold text-lg flex-shrink-0">•</div>
                  <p className="text-[#B0C4DE] text-sm leading-relaxed">{insight}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RECOMMENDATIONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-br from-[#1A66FF]/20 to-[#1A66FF]/5 border border-[#1A66FF]/40 p-8 overflow-hidden"
        >
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-[#1A66FF]/30 rounded-full blur-3xl pointer-events-none" />

          <h3 className="text-xl font-bold text-white mb-6 relative z-10">Recommended for You</h3>

          <div className="relative z-10 grid grid-cols-1 gap-4">
            {recommendations.map((rec, idx) => (
              <motion.div
                key={idx}
                whileHover={{ x: 8 }}
                className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-[#1A66FF]/30 hover:border-[#1A66FF]/60 cursor-pointer transition-all group"
                data-testid={`recommendation-${idx}`}
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="text-3xl">{rec.icon}</div>
                  <div>
                    <p className="text-white font-semibold text-sm">{rec.title}</p>
                    <p className="text-xs text-[#B0C4DE]">{rec.desc}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-[#B0C4DE] group-hover:text-[#F2B43B] transition-colors" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-center pt-4 pb-8"
        >
          <p className="text-sm text-[#88A0BB]">
            💡 Data updates daily. Keep consistent with your routine for best results.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
