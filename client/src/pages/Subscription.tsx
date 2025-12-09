import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Check, Zap, Gift, Crown, ArrowLeft } from 'lucide-react';
import { useState } from 'react';

export default function Subscription() {
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'free'>('pro');

  const handleSubscribe = () => {
    localStorage.setItem('primemen_selected_plan', 'pro');
    setLocation('/signup');
  };

  const handleContinueFree = () => {
    localStorage.setItem('primemen_selected_plan', 'free');
    setLocation('/signup');
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Back Button */}
      <div className="px-4 pt-4">
        <button 
          onClick={() => setLocation('/assessment')}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          data-testid="button-back"
        >
          <ArrowLeft size={20} />
          <span className="text-sm font-medium">Back</span>
        </button>
      </div>
      
      <div className="pt-6 px-6 pb-6 text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Crown size={32} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Choose Your Plan</h1>
        <p className="text-muted-foreground">
          Start your improvement journey today
        </p>
      </div>

      <div className="px-6 space-y-4">
        {/* Pro Plan - Shown First */}
        <div
          className={`rounded-2xl p-5 border-2 cursor-pointer transition-all relative overflow-hidden ${
            selectedPlan === 'pro'
              ? 'border-primary bg-primary/5'
              : 'border-border bg-card'
          }`}
          onClick={() => setSelectedPlan('pro')}
          data-testid="card-pro-plan"
        >
          <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            RECOMMENDED
          </div>
          
          <div className="flex items-center justify-between mb-4 mt-2">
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
            <FeatureRow text="Everything in Free Plan" checked highlight />
            <FeatureRow text="Unlimited AI Chat Access" checked highlight />
            <FeatureRow text="Unlimited Forum Access" checked highlight />
            <FeatureRow text="No Advertisements" checked />
            <FeatureRow text="Priority Support" checked />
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

        {/* Free Plan - Shown Second */}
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
            <FeatureRow text="Progress Analytics" checked />
            <FeatureRow text="Limited AI Chat (5 messages/day)" muted />
            <FeatureRow text="Limited Forum Access (view only)" muted />
            <FeatureRow text="Occasional Ads" muted />
          </div>

          {selectedPlan === 'free' && (
            <Button 
              className="w-full mt-4 bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl"
              onClick={handleContinueFree}
              data-testid="button-continue-free"
            >
              Continue Free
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
