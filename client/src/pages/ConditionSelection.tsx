import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Clock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import edImg from '@assets/generated_images/ed_illustration.png';
import peImg from '@assets/generated_images/pe_illustration.png';

export default function ConditionSelection() {
  const { setCondition } = useApp();
  const [, setLocation] = useLocation();

  const handleSelect = (condition: 'ED' | 'PE') => {
    setCondition(condition);
    setLocation('/questionnaire');
  };

  return (
    <div className="min-h-screen bg-background px-6 py-10 flex flex-col">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="text-3xl font-bold text-white mb-3">What's your goal?</h1>
        <p className="text-muted-foreground">Select the area you want to improve. We'll build a custom plan for you.</p>
      </motion.div>

      <div className="flex-1 space-y-6 flex flex-col justify-center">
        {/* ED Option */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card 
            className="group relative overflow-hidden border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer active:scale-98 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            onClick={() => handleSelect('ED')}
          >
            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
               <img src={edImg} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Strength" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
            
            <div className="relative p-6 flex items-center justify-between z-10">
              <div className="space-y-2 max-w-[70%]">
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center mb-2 text-secondary">
                  <Zap className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Erectile Quality</h3>
                <p className="text-sm text-muted-foreground">Improve hardness, stamina, and confidence.</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </Card>
        </motion.div>

        {/* PE Option */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card 
            className="group relative overflow-hidden border-border/50 bg-card/50 hover:bg-card/80 transition-all cursor-pointer active:scale-98"
            onClick={() => handleSelect('PE')}
          >
            <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity">
               <img src={peImg} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt="Control" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />

            <div className="relative p-6 flex items-center justify-between z-10">
              <div className="space-y-2 max-w-[70%]">
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center mb-2 text-secondary">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white">Lasting Control</h3>
                <p className="text-sm text-muted-foreground">Master timing, reduce sensitivity, and last longer.</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
      
      <p className="text-xs text-center text-muted-foreground/50 mt-8">
        Confidential • Medical-Grade Exercises • Science-Backed
      </p>
    </div>
  );
}