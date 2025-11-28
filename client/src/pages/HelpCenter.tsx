import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronDown, ChevronUp, Mail, MessageCircle } from 'lucide-react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';

const FAQS = [
  {
    question: "How do I cancel my subscription?",
    answer: "You can cancel your subscription anytime from the Settings page. Go to Settings > Subscription > Cancel. Your access will continue until the end of your billing period."
  },
  {
    question: "Are the exercises safe?",
    answer: "Yes, all exercises in PrimeMen Health are based on established physical therapy techniques. However, if you experience any pain or discomfort, please stop and consult a healthcare professional."
  },
  {
    question: "How long until I see results?",
    answer: "Results vary by individual. Most users report noticeable improvements within 2-4 weeks of consistent practice. For best results, complete your daily exercises and follow the personalized plan."
  },
  {
    question: "Is my data private?",
    answer: "Absolutely. Your data is encrypted and stored securely. We never share your personal information with third parties. You can enable Privacy Mode in Settings for additional protection."
  },
  {
    question: "Can I change my condition type?",
    answer: "Yes, you can retake the assessment at any time to update your condition and receive a new personalized plan. Contact support if you need assistance."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, Mastercard, American Express), debit cards, and UPI payments in India."
  },
];

export default function HelpCenter() {
  const [, setLocation] = useLocation();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="p-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation('/settings')}>
            <ChevronLeft />
          </Button>
          <h1 className="text-lg font-bold text-white">Help Center</h1>
        </div>
      </div>

      <div className="p-6">
        {/* Contact Options */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Card className="p-4 bg-card border-border/50 flex flex-col items-center text-center cursor-pointer hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-3">
              <Mail size={20} />
            </div>
            <h3 className="font-bold text-white text-sm">Email Support</h3>
            <p className="text-xs text-muted-foreground">support@primemen.app</p>
          </Card>
          <Card className="p-4 bg-card border-border/50 flex flex-col items-center text-center cursor-pointer hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 mb-3">
              <MessageCircle size={20} />
            </div>
            <h3 className="font-bold text-white text-sm">Live Chat</h3>
            <p className="text-xs text-muted-foreground">Available 9am-6pm</p>
          </Card>
        </div>

        {/* FAQs */}
        <h2 className="text-lg font-bold text-white mb-4">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {FAQS.map((faq, index) => (
            <motion.div key={index} layout>
              <Card
                className={`bg-card border-border/50 overflow-hidden cursor-pointer transition-colors ${openFaq === index ? 'border-primary/30' : ''}`}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <div className="p-4 flex items-center justify-between">
                  <h3 className="font-medium text-white text-sm pr-4">{faq.question}</h3>
                  {openFaq === index ? (
                    <ChevronUp size={18} className="text-primary shrink-0" />
                  ) : (
                    <ChevronDown size={18} className="text-muted-foreground shrink-0" />
                  )}
                </div>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="px-4 pb-4 text-sm text-muted-foreground border-t border-border/50 pt-3">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}