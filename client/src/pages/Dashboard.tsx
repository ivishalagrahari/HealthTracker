import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, Calendar, Zap, CheckCircle2, Heart } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

interface DayData {
  day: number;
  mood: string;
  energy: number;
  confidence: number;
  exercisesCompleted: number;
}

export default function Dashboard() {
  const { user } = useAuth();
  const [currentDay, setCurrentDay] = useState(1);
  const [weeklyData, setWeeklyData] = useState<DayData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const dayRes = await fetch('/api/user/current-day', {
          credentials: 'include'
        });
        if (dayRes.ok) {
          const data = await dayRes.json();
          const day = data?.currentDay || 1;
          setCurrentDay(day);
        } else {
          // If fetch fails, use default day 1
          setCurrentDay(1);
        }
      } catch (error) {
        console.error("Error fetching current day:", error);
        setCurrentDay(1);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  // Mock weekly data for visualization
  useEffect(() => {
    const mockData = [];
    for (let i = Math.max(1, currentDay - 6); i <= currentDay; i++) {
      mockData.push({
        day: i,
        mood: ['excellent', 'good', 'fair'][Math.floor(Math.random() * 3)],
        energy: Math.floor(Math.random() * 4) + 6,
        confidence: Math.floor(Math.random() * 3) + 7,
        exercisesCompleted: Math.floor(Math.random() * 4) + 1,
      });
    }
    setWeeklyData(mockData);
  }, [currentDay]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const moodColors: Record<string, string> = {
    excellent: 'text-green-400 bg-green-500/10',
    good: 'text-blue-400 bg-blue-500/10',
    fair: 'text-yellow-400 bg-yellow-500/10',
    poor: 'text-red-400 bg-red-500/10',
  };

  const moodEmoji: Record<string, string> = {
    excellent: '😄',
    good: '🙂',
    fair: '😐',
    poor: '😞',
  };

  return (
    <div className="w-full bg-background pb-24">
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border p-6 pt-12">
        <h1 className="text-2xl font-bold text-white mb-2">Progress Tracking</h1>
        <p className="text-muted-foreground text-sm">Day {currentDay} of your journey</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Overall Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="bg-card border-border p-4 text-center">
            <TrendingUp className="w-6 h-6 text-primary mx-auto mb-2" />
            <p className="text-xl font-bold text-white">{currentDay}</p>
            <p className="text-xs text-muted-foreground">Days Active</p>
          </Card>
          <Card className="bg-card border-border p-4 text-center">
            <CheckCircle2 className="w-6 h-6 text-green-400 mx-auto mb-2" />
            <p className="text-xl font-bold text-white">{weeklyData.reduce((sum, d) => sum + d.exercisesCompleted, 0)}</p>
            <p className="text-xs text-muted-foreground">Exercises Done</p>
          </Card>
          <Card className="bg-card border-border p-4 text-center">
            <Zap className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
            <p className="text-xl font-bold text-white">{Math.round(weeklyData.reduce((sum, d) => sum + d.energy, 0) / weeklyData.length)}</p>
            <p className="text-xs text-muted-foreground">Avg Energy</p>
          </Card>
        </div>

        {/* Weekly Breakdown */}
        <div>
          <h2 className="text-lg font-bold text-white mb-4">This Week's Progress</h2>
          <Card className="bg-card border-border p-6 space-y-4">
            {weeklyData.map((day) => (
              <div key={day.day} className="border-b border-border/50 pb-4 last:border-b-0 last:pb-0">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-primary">Day {day.day}</span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${moodColors[day.mood]}`}>
                      {moodEmoji[day.mood]} {day.mood}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">{day.exercisesCompleted} exercises</span>
                </div>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Energy</span>
                      <span className="text-primary">{day.energy}/10</span>
                    </div>
                    <Progress value={day.energy * 10} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Confidence</span>
                      <span className="text-primary">{day.confidence}/10</span>
                    </div>
                    <Progress value={day.confidence * 10} className="h-2" />
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Insights */}
        <Card className="bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30 p-6">
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">
            <TrendingUp size={20} className="text-primary" />
            Your Improvement
          </h3>
          <p className="text-muted-foreground text-sm mb-4">
            Great progress! Your confidence has improved by 15% over the last week, and your energy levels are consistently high.
          </p>
          <div className="space-y-2">
            <p className="text-sm text-primary flex items-center gap-2">
              ✓ Consistent exercise completion
            </p>
            <p className="text-sm text-primary flex items-center gap-2">
              ✓ Improved mood tracking
            </p>
            <p className="text-sm text-primary flex items-center gap-2">
              ✓ Sustained energy levels
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
