import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Check, Zap, Crown } from 'lucide-react';
import { useState } from 'react';

export default function Subscription() {
  const { completeOnboarding, condition } = useApp();
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'free'>('pro');

  const handleSubscribe = async () => {
    if (condition) {
      completeOnboarding(condition);
    }
    setLocation('/payment');
  };

  const handleContinueFree = async () => {
    if (condition) {
      completeOnboarding(condition);
    }
    setLocation('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="pt-10 px-6 pb-6 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Crown size={32} className="text-primary" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Choose Your Plan</h1>
        <p className="text-muted-foreground">
          Start your personalized improvement journey
        </p>
      </div>

      <div className="px-6 space-y-4">
        <div
          className={`rounded-2xl p-5 border-2 cursor-pointer transition-all ${
            selectedPlan === 'pro'
              ? 'border-primary bg-primary/5'
              : 'border-border bg-card'
          }`}
          onClick={() => setSelectedPlan('pro')}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Zap size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Pro Plan</h3>
                <p className="text-sm text-muted-foreground">Ad-free experience</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">₹29</p>
              <p className="text-xs text-muted-foreground">/month</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <FeatureRow text="Full 30-Day Personalized Plan" />
            <FeatureRow text="50+ Exercise Videos" />
            <FeatureRow text="6 Guided Meditations" />
            <FeatureRow text="Progress Analytics" />
            <FeatureRow text="No Advertisements" />
          </div>

          {selectedPlan === 'pro' && (
            <Button 
              className="w-full mt-4 bg-primary text-white font-bold py-3 rounded-xl"
              onClick={handleSubscribe}
              data-testid="button-subscribe"
            >
              Subscribe Now
            </Button>
          )}
        </div>

        <div
          className={`rounded-2xl p-5 border-2 cursor-pointer transition-all ${
            selectedPlan === 'free'
              ? 'border-primary bg-primary/5'
              : 'border-border bg-card'
          }`}
          onClick={() => setSelectedPlan('free')}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center">
                <Crown size={20} className="text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Free Plan</h3>
                <p className="text-sm text-muted-foreground">With advertisements</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-foreground">Free</p>
              <p className="text-xs text-muted-foreground">Forever</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <FeatureRow text="Full 30-Day Plan" muted />
            <FeatureRow text="All Exercise Videos" muted />
            <FeatureRow text="Basic Progress Tracking" muted />
            <FeatureRow text="Ads between exercises" muted />
          </div>

          {selectedPlan === 'free' && (
            <Button 
              variant="outline"
              className="w-full mt-4 font-bold py-3 rounded-xl"
              onClick={handleContinueFree}
              data-testid="button-continue-free"
            >
              Continue with Ads
            </Button>
          )}
        </div>
      </div>

      <div className="px-6 mt-6">
        <p className="text-xs text-center text-muted-foreground">
          Cancel anytime • Secure payment • 100% private
        </p>
      </div>
    </div>
  );
}

function FeatureRow({ text, muted }: { text: string; muted?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <Check size={16} className={muted ? 'text-muted-foreground' : 'text-primary'} />
      <span className={`text-sm ${muted ? 'text-muted-foreground' : 'text-foreground'}`}>{text}</span>
    </div>
  );
}
