import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const EXERCISES = [
  { id: 1, title: "Kegel Holds", duration: "2 min", type: "Strength", completed: true },
  { id: 2, title: "Reverse Kegels", duration: "3 min", type: "Relaxation", completed: false },
  { id: 3, title: "Deep Breathing", duration: "5 min", type: "Mindfulness", completed: false },
  { id: 4, title: "Sensate Focus", duration: "5 min", type: "Sensation", completed: false },
];

export default function Exercises() {
  const [activeExercise, setActiveExercise] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-6">
      <h1 className="text-2xl font-bold text-white mb-2">Day 1 Routine</h1>
      <p className="text-muted-foreground mb-6">Focus: Pelvic Control & Relaxation</p>

      <Card className="p-6 bg-primary/10 border-primary/20 mb-8">
        <div className="flex justify-between items-center mb-2">
           <span className="font-bold text-primary">Daily Goal</span>
           <span className="text-primary text-sm">1/4 Completed</span>
        </div>
        <Progress value={25} className="h-2 bg-background/50" />
      </Card>

      <div className="space-y-4">
        {EXERCISES.map((ex, index) => (
          <motion.div
            key={ex.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card 
              className={`p-4 flex items-center justify-between cursor-pointer transition-all ${
                ex.completed ? 'bg-card/30 border-green-500/20' : 'bg-card hover:bg-card/80 border-border/50'
              }`}
              onClick={() => setActiveExercise(ex.id)}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  ex.completed ? 'bg-green-500/20 text-green-500' : 'bg-secondary/20 text-secondary'
                }`}>
                  {ex.completed ? <CheckCircle size={20} /> : <Play size={20} fill="currentColor" />}
                </div>
                <div>
                  <h3 className={`font-bold ${ex.completed ? 'text-muted-foreground line-through' : 'text-white'}`}>
                    {ex.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock size={12} />
                    <span>{ex.duration}</span>
                    <span>•</span>
                    <span>{ex.type}</span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Start Button */}
      <div className="fixed bottom-24 left-6 right-6">
         <Button className="w-full h-14 text-lg font-bold shadow-lg bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl">
           Start Routine
         </Button>
      </div>
    </div>
  );
}