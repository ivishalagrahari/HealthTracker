import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Check, Gift, Sparkles } from 'lucide-react';

export default function Subscription() {
  const { completeOnboarding, condition } = useApp();
  const [, setLocation] = useLocation();

  const handleGetStarted = () => {
    if (condition) {
      completeOnboarding(condition);
    }
    setLocation('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="pt-10 px-6 pb-6 text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Gift size={40} className="text-white" />
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">Everything is FREE!</h1>
        <p className="text-muted-foreground">
          All premium features included at no cost
        </p>
      </div>

      <div className="px-6">
        <div className="rounded-2xl p-6 border-2 border-green-500 bg-gradient-to-br from-green-50 to-emerald-50">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles size={24} className="text-green-600" />
            <h3 className="text-xl font-bold text-green-700">Full Access Plan</h3>
            <Sparkles size={24} className="text-green-600" />
          </div>
          
          <div className="text-center mb-6">
            <p className="text-4xl font-bold text-green-600">₹0</p>
            <p className="text-sm text-muted-foreground">Forever Free</p>
          </div>
          
          <div className="space-y-3 mb-6">
            <FeatureRow text="Full 30-Day Personalized Plan" />
            <FeatureRow text="50+ Exercise Videos with Guidance" />
            <FeatureRow text="6 Guided Meditation Sessions" />
            <FeatureRow text="AI Health Coach Chat" />
            <FeatureRow text="Community Forum Access" />
            <FeatureRow text="Complete Progress Analytics" />
            <FeatureRow text="Mood Tracking & Insights" />
            <FeatureRow text="Nutrition Recommendations" />
            <FeatureRow text="Educational Articles" />
          </div>

          <Button 
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-4 rounded-xl text-lg shadow-lg hover:from-green-600 hover:to-emerald-600 transition-all"
            onClick={handleGetStarted}
            data-testid="button-get-started"
          >
            Get Started Free
          </Button>
        </div>
      </div>

      <div className="px-6 mt-6">
        <p className="text-xs text-center text-muted-foreground">
          No credit card required • 100% private • Start improving today
        </p>
      </div>
    </div>
  );
}

function FeatureRow({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
        <Check size={12} className="text-white" />
      </div>
      <span className="text-sm text-foreground font-medium">{text}</span>
    </div>
  );
}
