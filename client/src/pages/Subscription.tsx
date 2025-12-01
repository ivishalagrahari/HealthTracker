import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Check, Shield, Lock, Zap, TrendingUp, Award, Clock, Heart, LogIn } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';

export default function Subscription() {
  const { updateSubscription } = useApp();
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [pendingAction, setPendingAction] = useState<'pro' | 'free' | null>(null);

  const handleFreeTrial = async () => {
    try {
      await updateSubscription(false);
      setLocation('/dashboard');
    } catch (error) {
      console.error('Error starting free trial:', error);
      setLocation('/dashboard');
    }
  };

  const executeAction = (plan: 'pro' | 'free') => {
    if (plan === 'pro') {
      setLocation('/payment');
    } else {
      handleFreeTrial();
    }
  };

  useEffect(() => {
    if (authLoading) return;

    try {
      const storedIntent = localStorage.getItem('subscription_intent');
      if (storedIntent && isAuthenticated) {
        localStorage.removeItem('subscription_intent');
        const intent = JSON.parse(storedIntent);
        if (intent.plan === 'pro' || intent.plan === 'free') {
          executeAction(intent.plan);
          return;
        }
      }
    } catch (error) {
      console.error('Error parsing subscription intent:', error);
      localStorage.removeItem('subscription_intent');
    }

    if (pendingAction) {
      if (isAuthenticated) {
        executeAction(pendingAction);
      } else {
        localStorage.setItem('subscription_intent', JSON.stringify({ plan: pendingAction }));
        window.location.href = '/api/login';
      }
      setPendingAction(null);
    }
  }, [isAuthenticated, authLoading, pendingAction]);

  const requireAuthAndAction = (plan: 'pro' | 'free') => {
    if (authLoading) {
      setPendingAction(plan);
      return;
    }
    
    if (!isAuthenticated) {
      localStorage.setItem('subscription_intent', JSON.stringify({ plan }));
      window.location.href = '/api/login';
      return;
    }
    
    executeAction(plan);
  };

  const handleSubscribe = () => {
    requireAuthAndAction('pro');
  };

  const handleStartFreeTrial = () => {
    requireAuthAndAction('free');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      <div className="pt-12 px-6 pb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#1A66FF]/10 to-[#0E4B91]/10 rounded-2xl mb-6">
          <Award size={32} className="text-[#1A66FF]" />
        </div>
        <h1 className="text-4xl font-bold text-white mb-3">Unlock Your Full Potential</h1>
        <p className="text-lg text-[#B0C4DE] max-w-md mx-auto">
          Join thousands achieving real results with our personalized program
        </p>
      </div>

      <div className="px-6 mb-12">
        <div className="grid gap-6 max-w-2xl mx-auto">
          <div
            className={`relative rounded-3xl p-8 border-2 transition-all cursor-pointer ${
              selectedPlan === 'pro'
                ? 'bg-gradient-to-br from-[#1A66FF] to-[#0E4B91] border-[#1A66FF] shadow-2xl shadow-[#1A66FF]/30'
                : 'bg-white/5 border-white/20 hover:border-[#1A66FF]/40'
            }`}
            onClick={() => setSelectedPlan('pro')}
          >
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                selectedPlan === 'pro'
                  ? 'bg-white/5 text-[#1A66FF]'
                  : 'bg-gradient-to-r from-[#F2B43B] to-[#FFC857] text-white'
              }`}>
                <Zap size={12} />
                Most Popular
              </div>
            </div>

            <div className={`space-y-6 ${selectedPlan === 'pro' ? 'text-white' : 'text-white'}`}>
              <div>
                <h2 className="text-2xl font-bold mb-2">PrimeMen Pro</h2>
                <p className={selectedPlan === 'pro' ? 'text-blue-100' : 'text-[#88A0BB]'}>Everything you need to succeed</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold">₹99</span>
                <span className={selectedPlan === 'pro' ? 'text-blue-100' : 'text-[#88A0BB]'}>/month</span>
              </div>

              <Button 
                size="lg"
                disabled={isLoading}
                className={`w-full h-14 text-lg font-bold rounded-xl transition-all ${
                  selectedPlan === 'pro'
                    ? 'bg-white text-[#0A1A2F] hover:bg-gray-100 shadow-xl'
                    : 'bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] text-white hover:shadow-lg'
                }`}
                onClick={handleSubscribe}
                data-testid="button-subscribe"
              >
                {isLoading ? "Processing..." : "Subscribe & Continue"}
              </Button>

              <div className="space-y-3 border-t border-current border-opacity-20 pt-6">
                <ProFeatureItem text="✨ Personalized 30-Day Plan" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="🎬 50+ Animated Exercise Videos" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="📊 AI Analytics Dashboard" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="🧘 6 Guided Meditations" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="🍽️ Personalized Meal Plans" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="📈 Progress Tracking" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="💬 Expert Support" white={selectedPlan === 'pro'} />
              </div>

              <div className={`flex items-center justify-center gap-2 text-sm font-medium ${selectedPlan === 'pro' ? 'text-blue-100' : 'text-[#88A0BB]'}`}>
                <Lock size={14} />
                Secure Payment • Cancel Anytime
              </div>
            </div>
          </div>

          <div
            className="relative rounded-3xl p-8 border-2 border-white/20 bg-white/5 hover:border-[#1A66FF]/40 transition-all cursor-pointer"
            onClick={() => setSelectedPlan('free')}
          >
            <div className="space-y-6 text-white">
              <div>
                <h2 className="text-2xl font-bold mb-2">Free Trial</h2>
                <p className="text-[#88A0BB]">Start your journey risk-free</p>
              </div>

              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold">Free</span>
                <span className="text-[#88A0BB]">7 days included</span>
              </div>

              <Button 
                size="lg"
                className="w-full h-14 text-lg font-bold rounded-xl bg-white/10 border-2 border-white/30 text-white hover:border-[#1A66FF] hover:bg-white/20"
                onClick={handleStartFreeTrial}
                data-testid="button-start-free-trial"
              >
                Start Free Trial
              </Button>

              <div className="space-y-3 border-t border-white/20 pt-6">
                <FreeFeatureItem text="Basic Exercise Plan" />
                <FreeFeatureItem text="Limited Video Access" />
                <FreeFeatureItem text="Basic Progress Tracking" />
              </div>

              <div className="text-sm text-[#88A0BB] font-medium text-center">
                Upgrade to Pro to unlock full features
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 mb-12">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Why Choose PrimeMen Pro?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BenefitCard 
              icon={<TrendingUp className="text-[#1A66FF]" size={28} />}
              title="Proven Results"
              description="90% of users see improvement in first 30 days"
            />
            <BenefitCard 
              icon={<Clock className="text-[#F2B43B]" size={28} />}
              title="Save Time"
              description="Personalized plans adapt to your schedule"
            />
            <BenefitCard 
              icon={<Heart className="text-red-500" size={28} />}
              title="Expert Guidance"
              description="Science-backed exercises from health experts"
            />
            <BenefitCard 
              icon={<Shield className="text-green-500" size={28} />}
              title="100% Private"
              description="Your data is encrypted and never shared"
            />
          </div>
        </div>
      </div>

      <div className="px-6 mb-12">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Real Results</h3>
          <div className="space-y-4">
            <TestimonialCard 
              rating="★★★★★"
              text="This app changed my life. Personalized plan works better than generic exercises."
              author="Rahul K., 32"
            />
            <TestimonialCard 
              rating="★★★★★"
              text="Best investment for my health. The guided meditations help me stay consistent."
              author="Amit P., 28"
            />
            <TestimonialCard 
              rating="★★★★★"
              text="Finally found something that works! Results within 2 weeks."
              author="Vikram M., 35"
            />
          </div>
        </div>
      </div>

      <div className="px-6 pb-12">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Questions?</h3>
          <div className="space-y-4 bg-white/5 rounded-2xl p-8 border border-white/20">
            <FAQItem 
              question="Can I cancel my subscription?"
              answer="Yes! Cancel anytime with no penalty. Your access continues until the end of your billing period."
            />
            <FAQItem 
              question="Is there a free trial?"
              answer="Yes, 7 days free to explore all Pro features. No credit card required to start."
            />
            <FAQItem 
              question="How personalized is my plan?"
              answer="Your plan is 100% personalized based on 12 detailed health questions. It adapts to your condition, fitness level, and lifestyle."
            />
            <FAQItem 
              question="Is my data safe?"
              answer="Absolutely. All data is encrypted with military-grade security and never shared with third parties."
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProFeatureItem({ text, white }: { text: string; white?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
        white ? 'bg-white/20' : 'bg-[#1A66FF]/10'
      }`}>
        <Check size={16} className={white ? 'text-white' : 'text-[#1A66FF]'} />
      </div>
      <span className={`text-sm font-medium ${white ? 'text-white' : 'text-white'}`}>{text}</span>
    </div>
  );
}

function FreeFeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-6 h-6 rounded-lg bg-[#E5E7EB] flex items-center justify-center shrink-0">
        <Check size={16} className="text-[#9CA3AF]" />
      </div>
      <span className="text-sm font-medium text-[#88A0BB]">{text}</span>
    </div>
  );
}

function BenefitCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/20 hover:border-[#1A66FF]/40 hover:shadow-lg transition-all">
      <div className="mb-3">{icon}</div>
      <h4 className="font-bold text-white mb-2">{title}</h4>
      <p className="text-sm text-[#88A0BB]">{description}</p>
    </div>
  );
}

function TestimonialCard({ rating, text, author }: { rating: string; text: string; author: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/20 hover:border-[#1A66FF]/40 transition-all">
      <div className="text-[#F2B43B] font-bold mb-2">{rating}</div>
      <p className="text-white font-medium mb-3">{text}</p>
      <p className="text-sm text-[#88A0BB]">— {author}</p>
    </div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-white/20 pt-4 first:border-0 first:pt-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between"
      >
        <h5 className="font-bold text-white text-left">{question}</h5>
        <span className={`transform transition-transform ${open ? 'rotate-180' : ''}`}>▼</span>
      </button>
      {open && (
        <p className="text-[#88A0BB] mt-3">{answer}</p>
      )}
    </div>
  );
}
