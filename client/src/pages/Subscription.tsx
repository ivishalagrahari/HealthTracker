import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Check, Zap, Gift, Crown, ArrowLeft, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Card } from '@/components/ui/card';

export default function Subscription() {
  const [, setLocation] = useLocation();
  const [selectedPlan, setSelectedPlan] = useState<'pro' | 'free'>('free');

  const handleSubscribe = () => {
    localStorage.setItem('primemen_selected_plan', 'pro');
    setLocation('/signup');
  };

  const handleContinueFree = () => {
    localStorage.setItem('primemen_selected_plan', 'free');
    setLocation('/signup');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 text-white px-5 pt-6 pb-10">
        <button 
          onClick={() => setLocation('/assessment')}
          className="flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-4"
          data-testid="button-back"
        >
          <ArrowLeft size={20} />
          <span className="text-sm font-medium">Back</span>
        </button>
        
        <div className="text-center">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Sparkles size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Choose Your Plan</h1>
          <p className="text-green-100">
            Start your improvement journey today
          </p>
        </div>
      </div>

      <div className="px-5 -mt-6 space-y-4">
        {/* Free Plan - Shown First */}
        <Card
          className={`rounded-2xl p-5 border-2 cursor-pointer transition-all shadow-sm ${
            selectedPlan === 'free'
              ? 'border-emerald-500 bg-emerald-50'
              : 'border-gray-200 bg-white'
          }`}
          onClick={() => setSelectedPlan('free')}
          data-testid="card-free-plan"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-500 rounded-xl flex items-center justify-center">
                <Gift size={24} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Free Plan</h3>
                <p className="text-sm text-gray-500">Get started for free</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-emerald-600">₹0</p>
              <p className="text-xs text-gray-500">Forever free</p>
            </div>
          </div>
          
          <div className="space-y-2.5 mb-4">
            <FeatureRow text="Full 30-Day Personalized Plan" checked color="green" />
            <FeatureRow text="50+ Exercise Videos" checked color="green" />
            <FeatureRow text="6 Guided Meditations" checked color="green" />
            <FeatureRow text="Progress Analytics" checked color="green" />
            <FeatureRow text="10 AI Chat Messages/Day" checked color="green" />
            <FeatureRow text="View Community (Read-Only)" checked color="green" />
            <FeatureRow text="Occasional Ads" muted />
          </div>

          {selectedPlan === 'free' && (
            <Button 
              className="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-3 rounded-xl h-12"
              onClick={handleContinueFree}
              data-testid="button-continue-free"
            >
              Continue Free
            </Button>
          )}
        </Card>

        {/* Pro Plan - Shown Second */}
        <Card
          className={`rounded-2xl p-5 border-2 cursor-pointer transition-all relative overflow-hidden shadow-sm ${
            selectedPlan === 'pro'
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 bg-white'
          }`}
          onClick={() => setSelectedPlan('pro')}
          data-testid="card-pro-plan"
        >
          <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
            BEST VALUE
          </div>
          
          <div className="flex items-center justify-between mb-4 mt-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <Crown size={24} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg">Pro Plan</h3>
                <p className="text-sm text-gray-500">Full experience</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-blue-600">₹29</p>
              <p className="text-xs text-gray-500">/month</p>
            </div>
          </div>
          
          <div className="space-y-2.5 mb-4">
            <FeatureRow text="Everything in Free Plan" checked color="blue" highlight />
            <FeatureRow text="Unlimited AI Chat Access" checked color="blue" highlight />
            <FeatureRow text="Full Community Access" checked color="blue" highlight />
            <FeatureRow text="No Advertisements" checked color="blue" />
            <FeatureRow text="Priority Support" checked color="blue" />
            <FeatureRow text="10% Store Discount" checked color="blue" />
          </div>

          {selectedPlan === 'pro' && (
            <Button 
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold py-3 rounded-xl h-12"
              onClick={handleSubscribe}
              data-testid="button-subscribe"
            >
              Subscribe for ₹29/month
            </Button>
          )}
        </Card>

        {/* Day Pass Option */}
        <Card className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
                <Zap size={20} className="text-amber-600" />
              </div>
              <div>
                <p className="font-semibold text-amber-900">Community Day Pass</p>
                <p className="text-xs text-amber-700">24-hour full forum access</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold text-amber-600">₹9</p>
              <p className="text-xs text-amber-600">/day</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="px-6 mt-6">
        <p className="text-xs text-center text-gray-500">
          Cancel anytime • Secure payment • 100% private
        </p>
      </div>
    </div>
  );
}

function FeatureRow({ text, checked, muted, highlight, color = 'green' }: { text: string; checked?: boolean; muted?: boolean; highlight?: boolean; color?: 'green' | 'blue' }) {
  const bgColor = color === 'blue' ? 'bg-blue-500' : 'bg-emerald-500';
  const textHighlight = color === 'blue' ? 'text-blue-600' : 'text-emerald-600';
  
  return (
    <div className="flex items-center gap-2.5">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
        checked ? bgColor : 'bg-gray-300'
      }`}>
        <Check size={12} className="text-white" />
      </div>
      <span className={`text-sm ${muted ? 'text-gray-400' : 'text-gray-700'} ${highlight ? `font-medium ${textHighlight}` : ''}`}>
        {text}
      </span>
    </div>
  );
}
