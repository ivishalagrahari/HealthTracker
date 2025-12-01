import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Check, Shield, Lock, Zap, TrendingUp, Award, Clock, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Subscription() {
  const { updateSubscription } = useApp();
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('pro');

  const handleSubscribe = () => {
    setLocation('/payment');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div 
      className="min-h-screen bg-gradient-to-b from-[#F8FAFB] via-white to-[#F0F4F8] pb-24"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* HERO SECTION */}
      <motion.div variants={itemVariants} className="pt-12 px-6 pb-8 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#1A66FF]/10 to-[#0E4B91]/10 rounded-2xl mb-6">
          <Award size={32} className="text-[#1A66FF]" />
        </div>
        <h1 className="text-4xl font-bold text-[#0A1A2F] mb-3">
          Unlock Your Full Potential
        </h1>
        <p className="text-lg text-[#4B5563] max-w-md mx-auto">
          Join thousands achieving real results with our personalized program
        </p>
      </motion.div>

      {/* PRICING CARDS */}
      <motion.div variants={itemVariants} className="px-6 mb-12">
        <div className="grid gap-6 max-w-2xl mx-auto">
          {/* PRO PLAN - FEATURED */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            className={`relative rounded-3xl p-8 border-2 transition-all cursor-pointer ${
              selectedPlan === 'pro'
                ? 'bg-gradient-to-br from-[#1A66FF] to-[#0E4B91] border-[#1A66FF] shadow-2xl shadow-[#1A66FF]/30'
                : 'bg-white border-[#E5E7EB] hover:border-[#1A66FF]/20'
            }`}
            onClick={() => setSelectedPlan('pro')}
          >
            {/* BADGE */}
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <div className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                selectedPlan === 'pro'
                  ? 'bg-white text-[#1A66FF]'
                  : 'bg-gradient-to-r from-[#F2B43B] to-[#FFC857] text-[#0A1A2F]'
              }`}>
                <Zap size={12} />
                Most Popular
              </div>
            </div>

            {/* CONTENT */}
            <div className={`space-y-6 ${selectedPlan === 'pro' ? 'text-white' : 'text-[#0A1A2F]'}`}>
              <div>
                <h2 className="text-2xl font-bold mb-2">PrimeMen Pro</h2>
                <p className={selectedPlan === 'pro' ? 'text-blue-100' : 'text-[#6B7280]'}>
                  Everything you need to succeed
                </p>
              </div>

              {/* PRICE */}
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold">₹99</span>
                <span className={selectedPlan === 'pro' ? 'text-blue-100' : 'text-[#6B7280]'}>/month</span>
              </div>

              {/* CTA */}
              <Button 
                size="lg"
                disabled={isLoading}
                className={`w-full h-14 text-lg font-bold rounded-xl transition-all ${
                  selectedPlan === 'pro'
                    ? 'bg-white text-[#1A66FF] hover:bg-blue-50 shadow-xl'
                    : 'bg-gradient-to-r from-[#1A66FF] to-[#0E4B91] text-white hover:shadow-lg'
                }`}
                onClick={handleSubscribe}
              >
                {isLoading ? "Processing..." : "Subscribe & Continue"}
              </Button>

              {/* FEATURES */}
              <div className="space-y-3 border-t border-current border-opacity-20 pt-6">
                <ProFeatureItem text="✨ Personalized 30-Day Plan" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="🎬 50+ Animated Exercise Videos" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="📊 AI Analytics Dashboard" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="🧘 6 Guided Meditations" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="🍽️ Personalized Meal Plans" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="📈 Progress Tracking" white={selectedPlan === 'pro'} />
                <ProFeatureItem text="💬 Expert Support" white={selectedPlan === 'pro'} />
              </div>

              {/* SECURITY */}
              <div className={`flex items-center justify-center gap-2 text-sm font-medium ${selectedPlan === 'pro' ? 'text-blue-100' : 'text-[#6B7280]'}`}>
                <Lock size={14} />
                Secure Payment • Cancel Anytime
              </div>
            </div>
          </motion.div>

          {/* FREE PLAN - ALTERNATIVE */}
          <motion.div
            whileHover={{ scale: 1.02, y: -2 }}
            className="relative rounded-3xl p-8 border-2 border-[#E5E7EB] bg-white hover:border-[#1A66FF]/20 transition-all cursor-pointer"
            onClick={() => setSelectedPlan('free')}
          >
            <div className={`space-y-6 text-[#0A1A2F]`}>
              <div>
                <h2 className="text-2xl font-bold mb-2">Free Trial</h2>
                <p className="text-[#6B7280]">
                  Start your journey risk-free
                </p>
              </div>

              {/* PRICE */}
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold">Free</span>
                <span className="text-[#6B7280]">7 days included</span>
              </div>

              {/* CTA */}
              <Button 
                size="lg"
                className="w-full h-14 text-lg font-bold rounded-xl bg-white border-2 border-[#E5E7EB] text-[#1A66FF] hover:border-[#1A66FF] hover:bg-[#F8FAFB]"
                onClick={() => setLocation('/dashboard')}
              >
                Start Free Trial
              </Button>

              {/* FEATURES */}
              <div className="space-y-3 border-t border-[#E5E7EB] pt-6">
                <FreeFeatureItem text="Basic Exercise Plan" />
                <FreeFeatureItem text="Limited Video Access" />
                <FreeFeatureItem text="Basic Progress Tracking" />
              </div>

              {/* INFO */}
              <div className="text-sm text-[#6B7280] font-medium text-center">
                Upgrade to Pro to unlock full features
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* BENEFITS GRID */}
      <motion.div variants={itemVariants} className="px-6 mb-12">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-[#0A1A2F] mb-8 text-center">Why Choose PrimeMen Pro?</h3>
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
      </motion.div>

      {/* TESTIMONIALS */}
      <motion.div variants={itemVariants} className="px-6 mb-12">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-[#0A1A2F] mb-8 text-center">Real Results</h3>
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
      </motion.div>

      {/* FAQ */}
      <motion.div variants={itemVariants} className="px-6 pb-12">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-[#0A1A2F] mb-8 text-center">Questions?</h3>
          <div className="space-y-4 bg-white rounded-2xl p-8 border border-[#E5E7EB]">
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
      </motion.div>
    </motion.div>
  );
}

function ProFeatureItem({ text, white }: { text: string; white?: boolean }) {
  return (
    <motion.div whileHover={{ x: 4 }} className="flex items-center gap-3">
      <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
        white 
          ? 'bg-white/20' 
          : 'bg-[#1A66FF]/10'
      }`}>
        <Check size={16} className={white ? 'text-white' : 'text-[#1A66FF]'} />
      </div>
      <span className={`text-sm font-medium ${white ? 'text-white' : 'text-[#0A1A2F]'}`}>
        {text}
      </span>
    </motion.div>
  );
}

function FreeFeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-6 h-6 rounded-lg bg-[#E5E7EB] flex items-center justify-center shrink-0">
        <Check size={16} className="text-[#9CA3AF]" />
      </div>
      <span className="text-sm font-medium text-[#6B7280]">
        {text}
      </span>
    </div>
  );
}

function BenefitCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="p-6 rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#1A66FF]/20 hover:shadow-lg transition-all"
    >
      <div className="mb-3">{icon}</div>
      <h4 className="font-bold text-[#0A1A2F] mb-2">{title}</h4>
      <p className="text-sm text-[#6B7280]">{description}</p>
    </motion.div>
  );
}

function TestimonialCard({ rating, text, author }: { rating: string; text: string; author: string }) {
  return (
    <motion.div 
      whileHover={{ x: 4 }}
      className="p-6 rounded-2xl bg-white border border-[#E5E7EB] hover:border-[#1A66FF]/20 transition-all"
    >
      <div className="text-[#F2B43B] font-bold mb-2">{rating}</div>
      <p className="text-[#0A1A2F] font-medium mb-3">{text}</p>
      <p className="text-sm text-[#6B7280]">— {author}</p>
    </motion.div>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div className="border-t border-[#E5E7EB] pt-4 first:border-0 first:pt-0">
      <motion.button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between"
      >
        <h5 className="font-bold text-[#0A1A2F] text-left">{question}</h5>
        <motion.div animate={{ rotate: open ? 180 : 0 }}>
          ▼
        </motion.div>
      </motion.button>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: open ? 1 : 0, height: open ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="text-[#6B7280] mt-3">{answer}</p>
      </motion.div>
    </motion.div>
  );
}
