import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { Shield, Zap, Heart } from 'lucide-react';

export default function Landing() {
  const [, setLocation] = useLocation();

  const handleGetStarted = () => {
    setLocation('/assessment');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Zap size={40} className="text-white" />
          </div>
          
          <h1 className="text-3xl font-bold text-foreground mb-3">
            PrimeMen Health
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Your personalized 30-day improvement program for better performance and confidence
          </p>

          <div className="space-y-4 mb-10">
            <FeatureItem icon={Shield} text="Private & Secure" />
            <FeatureItem icon={Zap} text="Personalized AI Plans" />
            <FeatureItem icon={Heart} text="Science-Backed Exercises" />
          </div>

          <Button 
            size="lg" 
            className="w-full h-14 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shadow-lg"
            onClick={handleGetStarted}
            data-testid="button-get-started"
          >
            Get Started
          </Button>
          
          <p className="text-xs text-muted-foreground text-center mt-4 px-4">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </motion.div>
      </div>
    </div>
  );
}

function FeatureItem({ icon: Icon, text }: { icon: any; text: string }) {
  return (
    <div className="flex items-center gap-3 text-left">
      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
        <Icon size={20} className="text-primary" />
      </div>
      <span className="text-foreground font-medium">{text}</span>
    </div>
  );
}
