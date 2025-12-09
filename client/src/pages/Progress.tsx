import { useMemo } from 'react';
import { Trophy, Flame, Target, CheckCircle2, Calendar, TrendingUp, Star, Zap } from 'lucide-react';
import { useApp } from '@/lib/app-context';

export default function Progress() {
  const { condition, currentDay, completedDays, user } = useApp();

  const stats = useMemo(() => {
    const completedArray = completedDays || [];
    const completed = completedArray.length;
    const totalDays = 30;
    const progressPercent = Math.round((completed / totalDays) * 100);
    
    // Calculate streak - count consecutive completed days ending at or before currentDay
    let streak = 0;
    for (let i = currentDay; i >= 1; i--) {
      if (completedArray.includes(i)) {
        streak++;
      } else {
        break;
      }
    }
    
    // Calculate weekly completed - last 7 days from currentDay
    let weeklyCompleted = 0;
    const weekStart = Math.max(1, currentDay - 6);
    for (let i = weekStart; i <= currentDay; i++) {
      if (completedArray.includes(i)) {
        weeklyCompleted++;
      }
    }
    
    const phase = currentDay <= 10 ? 'Foundation' : currentDay <= 20 ? 'Build' : 'Mastery';
    const phaseProgress = currentDay <= 10 
      ? Math.round((currentDay / 10) * 100)
      : currentDay <= 20 
        ? Math.round(((currentDay - 10) / 10) * 100)
        : Math.round(((currentDay - 20) / 10) * 100);

    return {
      completed,
      totalDays,
      progressPercent,
      weeklyCompleted,
      streak,
      phase,
      phaseProgress,
    };
  }, [completedDays, currentDay]);

  // Calculate last 7 days of the program (not calendar days)
  const last7Days = useMemo(() => {
    const days = [];
    const startDay = Math.max(1, currentDay - 6);
    for (let i = startDay; i <= Math.min(currentDay, 30); i++) {
      days.push(i);
    }
    // Pad to 7 if needed
    while (days.length < 7) {
      days.unshift(0); // placeholder
    }
    return days;
  }, [currentDay]);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="bg-card border-b border-border px-5 py-4">
        <h1 className="text-xl font-bold text-foreground">Your Progress</h1>
        <p className="text-sm text-muted-foreground">
          {condition === 'PE' ? 'Track your control improvement' : 'Track your performance gains'}
        </p>
      </div>

      <div className="px-4 py-4 space-y-4">
        <div className="bg-card border border-border rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">30-Day Program</p>
              <p className="text-2xl font-bold text-foreground">Day {currentDay} of 30</p>
            </div>
            <div className="relative w-20 h-20">
              <svg className="w-20 h-20 -rotate-90">
                <circle cx="40" cy="40" r="35" fill="none" stroke="currentColor" strokeWidth="6" className="text-muted" />
                <circle 
                  cx="40" cy="40" r="35" fill="none" stroke="currentColor" strokeWidth="6" 
                  strokeDasharray={`${(stats.progressPercent / 100) * 220} 220`}
                  strokeLinecap="round"
                  className="text-primary"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-bold text-foreground">{stats.progressPercent}%</span>
              </div>
            </div>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${stats.progressPercent}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">{stats.completed} days completed</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Flame size={20} className="text-orange-500" />
            </div>
            <p className="text-2xl font-bold text-foreground">{stats.streak}</p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 size={20} className="text-green-500" />
            </div>
            <p className="text-2xl font-bold text-foreground">{stats.completed}</p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
              <Target size={20} className="text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-foreground">{30 - stats.completed}</p>
            <p className="text-xs text-muted-foreground">Remaining</p>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar size={18} className="text-primary" />
              <h3 className="font-semibold text-foreground">This Week</h3>
            </div>
            <span className="text-sm text-primary font-medium">{stats.weeklyCompleted}/7 days</span>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {last7Days.map((dayNum: number, idx: number) => {
              const isCompleted = dayNum > 0 && completedDays?.includes(dayNum);
              const isCurrent = dayNum === currentDay;
              
              return (
                <div key={idx} className="text-center">
                  <p className="text-xs text-muted-foreground mb-1">D{dayNum > 0 ? dayNum : '-'}</p>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto text-sm font-medium transition-all ${
                    isCompleted 
                      ? 'bg-green-500 text-white' 
                      : isCurrent 
                        ? 'bg-primary text-white' 
                        : 'bg-muted text-muted-foreground'
                  }`}>
                    {isCompleted ? '✓' : dayNum > 0 ? dayNum : '-'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} className="text-primary" />
            <h3 className="font-semibold text-foreground">Current Phase: {stats.phase}</h3>
          </div>
          <div className="space-y-3">
            {['Foundation', 'Build', 'Mastery'].map((phase, idx) => {
              const isActive = stats.phase === phase;
              const isCompleted = (stats.phase === 'Build' && phase === 'Foundation') || 
                                  (stats.phase === 'Mastery' && (phase === 'Foundation' || phase === 'Build'));
              const progress = isActive ? stats.phaseProgress : isCompleted ? 100 : 0;
              
              return (
                <div key={phase}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      {isCompleted ? (
                        <CheckCircle2 size={14} className="text-green-500" />
                      ) : isActive ? (
                        <Zap size={14} className="text-primary" />
                      ) : (
                        <div className="w-3.5 h-3.5 rounded-full border-2 border-muted-foreground" />
                      )}
                      <span className={`text-sm ${isActive ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
                        {phase} (Days {idx === 0 ? '1-10' : idx === 1 ? '11-20' : '21-30'})
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">{progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isCompleted ? 'bg-green-500' : isActive ? 'bg-primary' : 'bg-muted'
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Trophy size={18} className="text-primary" />
            <h3 className="font-semibold text-foreground">Achievements</h3>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className={`rounded-xl p-3 text-center ${stats.streak >= 3 ? 'bg-amber-50 border border-amber-200' : 'bg-muted'}`}>
              <span className="text-2xl">{stats.streak >= 3 ? '🔥' : '🔒'}</span>
              <p className="text-xs font-medium mt-1 text-foreground">3 Day Streak</p>
            </div>
            <div className={`rounded-xl p-3 text-center ${stats.streak >= 7 ? 'bg-amber-50 border border-amber-200' : 'bg-muted'}`}>
              <span className="text-2xl">{stats.streak >= 7 ? '⚡' : '🔒'}</span>
              <p className="text-xs font-medium mt-1 text-foreground">Week Warrior</p>
            </div>
            <div className={`rounded-xl p-3 text-center ${stats.completed >= 10 ? 'bg-amber-50 border border-amber-200' : 'bg-muted'}`}>
              <span className="text-2xl">{stats.completed >= 10 ? '🏆' : '🔒'}</span>
              <p className="text-xs font-medium mt-1 text-foreground">10 Days Done</p>
            </div>
            <div className={`rounded-xl p-3 text-center ${stats.completed >= 20 ? 'bg-amber-50 border border-amber-200' : 'bg-muted'}`}>
              <span className="text-2xl">{stats.completed >= 20 ? '💪' : '🔒'}</span>
              <p className="text-xs font-medium mt-1 text-foreground">Halfway Hero</p>
            </div>
            <div className={`rounded-xl p-3 text-center ${stats.streak >= 14 ? 'bg-amber-50 border border-amber-200' : 'bg-muted'}`}>
              <span className="text-2xl">{stats.streak >= 14 ? '🌟' : '🔒'}</span>
              <p className="text-xs font-medium mt-1 text-foreground">2 Week Legend</p>
            </div>
            <div className={`rounded-xl p-3 text-center ${stats.completed >= 30 ? 'bg-amber-50 border border-amber-200' : 'bg-muted'}`}>
              <span className="text-2xl">{stats.completed >= 30 ? '👑' : '🔒'}</span>
              <p className="text-xs font-medium mt-1 text-foreground">Champion</p>
            </div>
          </div>
        </div>

        {stats.streak > 0 && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <Star size={20} className="text-green-600" />
              </div>
              <div>
                <p className="font-semibold text-green-800">Keep it up!</p>
                <p className="text-sm text-green-700">
                  You're on a {stats.streak}-day streak. Complete today's exercises to continue!
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
