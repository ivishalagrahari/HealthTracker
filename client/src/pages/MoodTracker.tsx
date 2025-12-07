import { useState } from 'react';
import { useLocation } from 'wouter';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ChevronLeft, Sparkles, TrendingUp, Battery, Heart, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, parseISO } from 'date-fns';

interface MoodEntry {
  id: string;
  userId: string;
  date: string;
  mood: string;
  energy: number;
  confidence: number;
  notes?: string;
  answered: boolean;
}

const MOODS = [
  { value: 'excellent', label: 'Excellent', icon: '😄', color: 'bg-green-500', bgColor: 'bg-green-100', textColor: 'text-green-600' },
  { value: 'good', label: 'Good', icon: '🙂', color: 'bg-blue-500', bgColor: 'bg-blue-100', textColor: 'text-blue-600' },
  { value: 'fair', label: 'Fair', icon: '😐', color: 'bg-amber-500', bgColor: 'bg-amber-100', textColor: 'text-amber-600' },
  { value: 'poor', label: 'Poor', icon: '😔', color: 'bg-red-500', bgColor: 'bg-red-100', textColor: 'text-red-600' },
];

export default function MoodTracker() {
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [energy, setEnergy] = useState<number>(5);
  const [confidence, setConfidence] = useState<number>(5);
  const [notes, setNotes] = useState<string>('');

  const { data: todayMood } = useQuery({
    queryKey: ['/api/daily-mood/today'],
  });

  const { data: moodHistory = [] } = useQuery<MoodEntry[]>({
    queryKey: ['/api/daily-mood/history'],
  });

  const submitMoodMutation = useMutation({
    mutationFn: async (data: { mood: string; energy: number; confidence: number; notes: string }) => {
      const res = await fetch('/api/daily-mood', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Failed to submit mood');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/daily-mood/today'] });
      queryClient.invalidateQueries({ queryKey: ['/api/daily-mood/history'] });
    },
  });

  const handleSubmit = () => {
    if (!selectedMood) return;
    submitMoodMutation.mutate({
      mood: selectedMood,
      energy,
      confidence,
      notes,
    });
  };

  const chartData = [...(moodHistory as any[])]
    .reverse()
    .slice(-14)
    .map((entry: any) => ({
      date: format(parseISO(entry.date), 'MMM d'),
      energy: entry.energy,
      confidence: entry.confidence,
      moodScore: entry.mood === 'excellent' ? 10 : entry.mood === 'good' ? 7 : entry.mood === 'fair' ? 4 : 2,
    }));

  const avgEnergy = moodHistory.length > 0
    ? Math.round((moodHistory as any[]).reduce((sum, m: any) => sum + m.energy, 0) / moodHistory.length * 10) / 10
    : 0;
  const avgConfidence = moodHistory.length > 0
    ? Math.round((moodHistory as any[]).reduce((sum, m: any) => sum + m.confidence, 0) / moodHistory.length * 10) / 10
    : 0;

  const hasLoggedToday = !!todayMood;

  return (
    <div className="w-full bg-gray-100 min-h-screen pb-28">
      <div className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setLocation('/dashboard')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          data-testid="button-back-dashboard"
        >
          <ChevronLeft className="w-6 h-6 text-gray-800" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-gray-900">Mood Tracker</h1>
          <p className="text-xs text-gray-500">Track your emotional well-being</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {hasLoggedToday ? (
          <Card className="bg-green-50 border-green-200 p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="font-bold text-green-800">Today's mood logged!</p>
                <p className="text-sm text-green-600">
                  Feeling {MOODS.find(m => m.value === (todayMood as any).mood)?.label.toLowerCase()} • 
                  Energy: {(todayMood as any).energy}/10 • 
                  Confidence: {(todayMood as any).confidence}/10
                </p>
              </div>
            </div>
          </Card>
        ) : (
          <Card className="bg-white border-gray-100 shadow-sm p-4">
            <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-500" />
              How are you feeling today?
            </h2>

            <div className="grid grid-cols-4 gap-2 mb-6">
              {MOODS.map((mood) => (
                <button
                  key={mood.value}
                  onClick={() => setSelectedMood(mood.value)}
                  className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${
                    selectedMood === mood.value
                      ? `${mood.bgColor} ring-2 ring-offset-2 ring-${mood.value === 'excellent' ? 'green' : mood.value === 'good' ? 'blue' : mood.value === 'fair' ? 'amber' : 'red'}-500`
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  data-testid={`button-mood-${mood.value}`}
                >
                  <span className="text-2xl">{mood.icon}</span>
                  <span className={`text-xs font-medium ${selectedMood === mood.value ? mood.textColor : 'text-gray-600'}`}>
                    {mood.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Battery className="w-4 h-4 text-amber-500" />
                    Energy Level
                  </label>
                  <span className="text-sm font-bold text-amber-600">{energy}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={energy}
                  onChange={(e) => setEnergy(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                  data-testid="slider-energy"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Heart className="w-4 h-4 text-pink-500" />
                    Confidence Level
                  </label>
                  <span className="text-sm font-bold text-pink-600">{confidence}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={confidence}
                  onChange={(e) => setConfidence(parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-pink-500"
                  data-testid="slider-confidence"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Notes (optional)
                </label>
                <Textarea
                  placeholder="How was your day? Any thoughts..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="bg-gray-50 border-gray-200 resize-none"
                  rows={3}
                  data-testid="textarea-notes"
                />
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!selectedMood || submitMoodMutation.isPending}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-xl"
                data-testid="button-submit-mood"
              >
                {submitMoodMutation.isPending ? 'Saving...' : 'Log Today\'s Mood'}
              </Button>
            </div>
          </Card>
        )}

        {moodHistory.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Card className="bg-white border-gray-100 shadow-sm p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Battery className="w-4 h-4 text-amber-500" />
                  <span className="text-xs text-gray-500">Avg. Energy</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{avgEnergy}<span className="text-sm text-gray-500">/10</span></p>
              </Card>
              <Card className="bg-white border-gray-100 shadow-sm p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Heart className="w-4 h-4 text-pink-500" />
                  <span className="text-xs text-gray-500">Avg. Confidence</span>
                </div>
                <p className="text-2xl font-bold text-gray-900">{avgConfidence}<span className="text-sm text-gray-500">/10</span></p>
              </Card>
            </div>

            <Card className="bg-white border-gray-100 shadow-sm p-4">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                Your Trends (Last 14 Days)
              </h3>
              {chartData.length > 1 ? (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#6b7280' }} />
                      <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: '#6b7280' }} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          border: '1px solid #e5e7eb',
                          borderRadius: '8px',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                        }} 
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="energy" 
                        stroke="#f59e0b" 
                        strokeWidth={2}
                        dot={{ fill: '#f59e0b', strokeWidth: 2 }}
                        name="Energy"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="confidence" 
                        stroke="#ec4899" 
                        strokeWidth={2}
                        dot={{ fill: '#ec4899', strokeWidth: 2 }}
                        name="Confidence"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <div className="h-32 flex items-center justify-center text-gray-400">
                  <p className="text-sm">Log more moods to see trends</p>
                </div>
              )}
            </Card>

            <Card className="bg-white border-gray-100 shadow-sm p-4">
              <h3 className="font-bold text-gray-900 mb-4">Recent Logs</h3>
              <div className="space-y-3">
                {(moodHistory as any[]).slice(0, 7).map((entry: any, idx: number) => {
                  const moodInfo = MOODS.find(m => m.value === entry.mood);
                  return (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <div className={`w-10 h-10 rounded-full ${moodInfo?.bgColor} flex items-center justify-center`}>
                        <span className="text-xl">{moodInfo?.icon}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{moodInfo?.label}</p>
                        <p className="text-xs text-gray-500">
                          {format(parseISO(entry.date), 'MMM d, yyyy')} • E: {entry.energy} • C: {entry.confidence}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </>
        )}

        {moodHistory.length === 0 && !hasLoggedToday && (
          <Card className="bg-blue-50 border-blue-100 p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-blue-500" />
            </div>
            <h3 className="font-bold text-gray-900 mb-2">Start Tracking Your Well-being</h3>
            <p className="text-sm text-gray-600">
              Log your mood daily to see trends and gain insights into your emotional patterns over time.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
