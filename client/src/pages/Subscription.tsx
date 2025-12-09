import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Check, Zap, Gift } from 'lucide-react';
import { useState } from 'react';

export default function Subscription() {
  const { completeOnboarding, condition } = useApp();
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'free'>('free');

  const handleSubscribe = () => {
    if (condition) {
      completeOnboarding(condition);
    }
    setLocation('/payment');
  };

  const handleContinueFree = () => {
    if (condition) {
      completeOnboarding(condition);
    }
    setLocation('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="pt-10 px-6 pb-6 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-2">Choose Your Plan</h1>
        <p className="text-muted-foreground">
          All features included in both plans
        </p>
      </div>

      <div className="px-6 space-y-4">
        {/* Free Plan */}
        <div
          className={`rounded-2xl p-5 border-2 cursor-pointer transition-all ${
            selectedPlan === 'free'
              ? 'border-green-500 bg-green-50'
              : 'border-border bg-card'
          }`}
          onClick={() => setSelectedPlan('free')}
          data-testid="card-free-plan"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center">
                <Gift size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-foreground">Free Plan</h3>
                <p className="text-sm text-muted-foreground">With advertisements</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-green-600">₹0</p>
              <p className="text-xs text-muted-foreground">Forever</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <FeatureRow text="Full 30-Day Personalized Plan" checked />
            <FeatureRow text="50+ Exercise Videos" checked />
            <FeatureRow text="6 Guided Meditations" checked />
            <FeatureRow text="AI Health Coach Chat" checked />
            <FeatureRow text="Community Forum Access" checked />
            <FeatureRow text="Progress Analytics" checked />
            <FeatureRow text="Occasional Ads" muted />
          </div>

          {selectedPlan === 'free' && (
            <Button 
              className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl"
              onClick={handleContinueFree}
              data-testid="button-continue-free"
            >
              Get Started Free
            </Button>
          )}
        </div>

        {/* Pro Plan */}
        <div
          className={`rounded-2xl p-5 border-2 cursor-pointer transition-all ${
            selectedPlan === 'pro'
              ? 'border-primary bg-primary/5'
              : 'border-border bg-card'
          }`}
          onClick={() => setSelectedPlan('pro')}
          data-testid="card-pro-plan"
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
              <p className="text-2xl font-bold text-primary">₹29</p>
              <p className="text-xs text-muted-foreground">/month</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <FeatureRow text="Full 30-Day Personalized Plan" checked />
            <FeatureRow text="50+ Exercise Videos" checked />
            <FeatureRow text="6 Guided Meditations" checked />
            <FeatureRow text="AI Health Coach Chat" checked />
            <FeatureRow text="Community Forum Access" checked />
            <FeatureRow text="Progress Analytics" checked />
            <FeatureRow text="No Advertisements" checked highlight />
          </div>

          {selectedPlan === 'pro' && (
            <Button 
              className="w-full mt-4 bg-primary text-white font-bold py-3 rounded-xl"
              onClick={handleSubscribe}
              data-testid="button-subscribe"
            >
              Subscribe for ₹29/month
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

function FeatureRow({ text, checked, muted, highlight }: { text: string; checked?: boolean; muted?: boolean; highlight?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${
        highlight ? 'bg-primary' : checked ? 'bg-green-500' : 'bg-muted'
      }`}>
        <Check size={10} className="text-white" />
      </div>
      <span className={`text-sm ${muted ? 'text-muted-foreground' : 'text-foreground'} ${highlight ? 'font-medium text-primary' : ''}`}>
        {text}
      </span>
    </div>
  );
}
