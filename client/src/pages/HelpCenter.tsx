import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronLeft, ChevronDown, ChevronUp, Mail, MessageCircle, Send, X } from 'lucide-react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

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
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [showLiveChat, setShowLiveChat] = useState(false);
  const [emailFormData, setEmailFormData] = useState({
    subject: '',
    message: ''
  });
  const [chatMessages, setChatMessages] = useState<{ type: 'user' | 'support'; text: string }[]>([
    { type: 'support', text: 'Welcome to PrimeMen Health Support! How can we help you today?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailFormData.subject.trim() || !emailFormData.message.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/support/email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(emailFormData),
        credentials: 'include'
      });

      if (response.ok) {
        toast.success('Email sent successfully! We\'ll respond within 24 hours');
        setEmailFormData({ subject: '', message: '' });
        setShowEmailForm(false);
      } else {
        toast.error('Failed to send email. Please try again.');
      }
    } catch (error) {
      toast.error('Error sending email');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    // Add user message
    const newMessages = [...chatMessages, { type: 'user' as const, text: chatInput }];
    setChatMessages(newMessages);
    setChatInput('');

    // Simulate support response
    setTimeout(() => {
      const responses = [
        'Thanks for your message! Our support team is looking into this.',
        'We\'re here to help. Can you provide more details?',
        'That\'s a great question! Let me check with our team.',
        'We appreciate your feedback. This helps us improve!',
        'You can also check our FAQ section for quick answers.',
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setChatMessages(prev => [...prev, { type: 'support', text: randomResponse }]);
    }, 500);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] pb-24">
      <div className="sticky top-0 z-20 bg-[#0A1A2F]/95 backdrop-blur-sm border-b border-[#F2B43B]/20">
        <div className="p-6 flex items-center gap-4">
          <button
            onClick={() => setLocation('/settings')}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            data-testid="button-back-help"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Help Center</h1>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Contact Options */}
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowEmailForm(true)}
            className="relative group"
            data-testid="button-email-support"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#F2B43B] to-[#FFC857] rounded-2xl blur opacity-30 group-hover:opacity-60 transition" />
            <Card className="relative bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border border-[#F2B43B]/30 p-6 flex flex-col items-center text-center h-full">
              <div className="w-14 h-14 rounded-xl bg-[#F2B43B]/20 flex items-center justify-center text-[#F2B43B] mb-3 text-2xl">
                <Mail size={24} />
              </div>
              <h3 className="font-bold text-white text-sm">Email Support</h3>
              <p className="text-xs text-[#B0C4DE] mt-2">Response within 24 hours</p>
            </Card>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowLiveChat(true)}
            className="relative group"
            data-testid="button-live-chat"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-[#1A66FF] rounded-2xl blur opacity-30 group-hover:opacity-60 transition" />
            <Card className="relative bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border border-green-500/30 p-6 flex flex-col items-center text-center h-full">
              <div className="w-14 h-14 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 mb-3 text-2xl">
                <MessageCircle size={24} />
              </div>
              <h3 className="font-bold text-white text-sm">Live Chat</h3>
              <p className="text-xs text-[#B0C4DE] mt-2">9am - 6pm IST</p>
            </Card>
          </motion.button>
        </div>

        {/* FAQs */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">📖 Frequently Asked Questions</h2>
          <div className="space-y-3">
            {FAQS.map((faq, index) => (
              <motion.div key={index} layout>
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full"
                  data-testid={`button-faq-${index}`}
                >
                  <Card
                    className={`bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border transition-all cursor-pointer ${
                      openFaq === index
                        ? 'border-[#F2B43B]/60 bg-[#0D2847]/80'
                        : 'border-[#F2B43B]/20 hover:border-[#F2B43B]/40'
                    }`}
                  >
                    <div className="p-4 flex items-center justify-between">
                      <h3 className="font-medium text-white text-sm pr-4 text-left">{faq.question}</h3>
                      {openFaq === index ? (
                        <ChevronUp size={18} className="text-[#F2B43B] shrink-0" />
                      ) : (
                        <ChevronDown size={18} className="text-[#B0C4DE] shrink-0" />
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
                          <div className="px-4 pb-4 text-sm text-[#B0C4DE] border-t border-[#F2B43B]/20 pt-3">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* EMAIL FORM MODAL */}
      <AnimatePresence>
        {showEmailForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="w-full max-w-md bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border border-[#F2B43B]/30 rounded-2xl shadow-2xl"
            >
              <div className="p-6 border-b border-[#F2B43B]/20 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Mail size={20} className="text-[#F2B43B]" />
                  Email Support
                </h2>
                <button
                  onClick={() => setShowEmailForm(false)}
                  className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                  data-testid="button-close-email"
                >
                  <X size={20} className="text-white" />
                </button>
              </div>

              <form onSubmit={handleEmailSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={emailFormData.subject}
                    onChange={(e) => setEmailFormData({ ...emailFormData, subject: e.target.value })}
                    placeholder="What is this about?"
                    className="w-full bg-white/5 border border-[#F2B43B]/20 rounded-lg px-4 py-2 text-white placeholder-[#B0C4DE] focus:outline-none focus:border-[#F2B43B]/60 transition-colors"
                    data-testid="input-email-subject"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Message
                  </label>
                  <textarea
                    value={emailFormData.message}
                    onChange={(e) => setEmailFormData({ ...emailFormData, message: e.target.value })}
                    placeholder="Tell us how we can help..."
                    rows={4}
                    className="w-full bg-white/5 border border-[#F2B43B]/20 rounded-lg px-4 py-2 text-white placeholder-[#B0C4DE] focus:outline-none focus:border-[#F2B43B]/60 transition-colors resize-none"
                    data-testid="input-email-message"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    onClick={() => setShowEmailForm(false)}
                    className="flex-1 bg-white/10 hover:bg-white/20 text-white border border-[#F2B43B]/20"
                    data-testid="button-cancel-email"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-gradient-to-r from-[#F2B43B] to-[#FFC857] hover:from-[#E5A82A] hover:to-[#FFB741] text-[#0A1A2F] font-bold"
                    data-testid="button-send-email"
                  >
                    <Send size={16} className="mr-2" />
                    Send Email
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIVE CHAT MODAL */}
      <AnimatePresence>
        {showLiveChat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="w-full max-w-md h-96 sm:h-96 bg-gradient-to-br from-[#0D2847] to-[#0A1A2F] border border-green-500/30 rounded-2xl shadow-2xl flex flex-col"
            >
              <div className="p-4 border-b border-green-500/20 flex items-center justify-between">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <MessageCircle size={18} className="text-green-400 animate-pulse" />
                  Live Chat Support
                </h2>
                <button
                  onClick={() => setShowLiveChat(false)}
                  className="p-1 hover:bg-white/10 rounded-lg transition-colors"
                  data-testid="button-close-chat"
                >
                  <X size={18} className="text-white" />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
                {chatMessages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                        msg.type === 'user'
                          ? 'bg-[#F2B43B]/30 border border-[#F2B43B]/60 text-white'
                          : 'bg-green-500/20 border border-green-500/40 text-[#B0C4DE]'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleChatSubmit} className="p-4 border-t border-green-500/20 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-white/5 border border-green-500/20 rounded-lg px-3 py-2 text-sm text-white placeholder-[#B0C4DE] focus:outline-none focus:border-green-500/60 transition-colors"
                  data-testid="input-chat-message"
                />
                <Button
                  type="submit"
                  size="icon"
                  className="bg-green-500 hover:bg-green-600 text-white"
                  data-testid="button-send-chat"
                >
                  <Send size={16} />
                </Button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
