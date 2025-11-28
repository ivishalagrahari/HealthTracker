import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Check, Shield, Lock } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useState } from 'react';

export default function Subscription() {
  const { updateSubscription } = useApp();
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async () => {
    setIsLoading(true);
    await updateSubscription(true);
    setLocation('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col relative">
      <div className="h-[35vh] bg-gradient-to-b from-secondary/40 to-background relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 bg-primary/20 rounded-full blur-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          <Shield className="w-24 h-24 text-primary relative z-10 drop-shadow-[0_0_15px_rgba(242,180,59,0.5)]" />
        </div>
      </div>

      <div className="flex-1 -mt-10 px-6 pb-8">
        <Card className="bg-card border-primary/30 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.5)] p-6 rounded-3xl h-full flex flex-col">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3 border border-primary/20">
              Recommended Plan
            </div>
            <h2 className="text-2xl font-bold text-white mb-1">PrimeMen <span className="text-primary">Pro</span></h2>
            <p className="text-muted-foreground text-sm">Unlock your full potential</p>
          </div>

          <div className="text-center mb-8">
            <span className="text-4xl font-bold text-white">₹99</span>
            <span className="text-muted-foreground"> / month</span>
          </div>

          <div className="space-y-4 flex-1">
            <FeatureItem text="Personalized Daily Exercise Plan" />
            <FeatureItem text="Step-by-Step Video Tutorials" />
            <FeatureItem text="Progress Tracking Dashboard" />
            <FeatureItem text="Expert Articles & Guides" />
            <FeatureItem text="Private & Secure Mode" />
          </div>

          <div className="mt-8 space-y-4">
            <Button 
              size="lg" 
              disabled={isLoading}
              className="w-full h-14 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20 rounded-xl"
              onClick={handleSubscribe}
            >
              {isLoading ? "Processing..." : "Subscribe & Continue"}
            </Button>
            <p className="text-xs text-center text-muted-foreground/60 flex items-center justify-center gap-1">
              <Lock size={10} /> Cancel anytime. Secure payment.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center shrink-0">
        <Check size={14} className="text-green-400" />
      </div>
      <span className="text-sm text-gray-200 font-medium">{text}</span>
    </div>
  );
}