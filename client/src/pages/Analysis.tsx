import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { motion } from 'framer-motion';
import { Brain, Activity, ShieldCheck } from 'lucide-react';

export default function Analysis() {
  const [, setLocation] = useLocation();
  const [percentage, setPercentage] = useState(0);
  const [status, setStatus] = useState("Analyzing answers...");

  useEffect(() => {
    const interval = setInterval(() => {
      setPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLocation('/subscription'), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 40); // 4 seconds total

    // Status text updates
    setTimeout(() => setStatus("Identifying patterns..."), 1500);
    setTimeout(() => setStatus("Creating custom plan..."), 3000);

    return () => clearInterval(interval);
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-blue-900/20 to-transparent pointer-events-none" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-64 h-64 mb-12 relative"
      >
        <CircularProgressbar
          value={percentage}
          text={`${percentage}%`}
          styles={buildStyles({
            pathColor: `rgba(242, 180, 59, ${percentage / 100})`,
            textColor: '#fff',
            trailColor: '#1e293b',
            textSize: '16px',
            pathTransitionDuration: 0.1,
          })}
        />
        {/* Glowing Effect behind circle */}
        <div className="absolute inset-0 bg-primary/20 blur-3xl -z-10 rounded-full transform scale-90 animate-pulse" />
      </motion.div>

      <h2 className="text-2xl font-bold text-white mb-2">{status}</h2>
      <p className="text-muted-foreground max-w-xs mx-auto">
        Our AI engine is building your personalized recovery roadmap.
      </p>

      <div className="mt-12 grid grid-cols-3 gap-4 w-full max-w-sm">
        <AnalysisItem icon={Brain} label="Psychology" delay={0.2} />
        <AnalysisItem icon={Activity} label="Physiology" delay={0.6} />
        <AnalysisItem icon={ShieldCheck} label="Lifestyle" delay={1.0} />
      </div>
    </div>
  );
}

function AnalysisItem({ icon: Icon, label, delay }: { icon: any, label: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="flex flex-col items-center space-y-2"
    >
      <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-primary shadow-lg">
        <Icon size={20} />
      </div>
      <span className="text-xs text-muted-foreground font-medium">{label}</span>
    </motion.div>
  );
}