import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import welcomeBg from '@assets/generated_images/welcome_background.png';
import logo from '@assets/generated_images/app_logo.png';

export default function Landing() {
  const [, setLocation] = useLocation();
  const { isAuthenticated } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      setLocation('/condition');
    } else {
      window.location.href = "/api/login";
    }
  };

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-end pb-12 px-6 overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${welcomeBg})` }}
      />
      
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-background/80 to-transparent" />

      <div className="relative z-20 flex flex-col items-center text-center space-y-8 w-full max-w-md">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="w-24 h-24 rounded-2xl bg-background/10 backdrop-blur-md border border-primary/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(242,180,59,0.15)]">
             <img src={logo} alt="PrimeMen Logo" className="w-16 h-16 object-contain drop-shadow-lg" />
          </div>
          
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">
            PrimeMen <span className="text-primary">Health</span>
          </h1>
          <p className="text-lg text-muted-foreground font-medium">
            Your Personalized Male Performance Booster
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="w-full space-y-4"
        >
          <Button 
            size="lg" 
            className="w-full h-14 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(242,180,59,0.3)] rounded-xl transition-all active:scale-95"
            onClick={handleGetStarted}
          >
            Get Started
          </Button>
          
          <p className="text-xs text-muted-foreground text-center px-8">
            By continuing, you agree to our Terms of Service and Privacy Policy.
            Private & Secure.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
