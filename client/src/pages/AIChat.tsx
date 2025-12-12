import { useState } from 'react';
import { Send, Bot, User, Crown, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Card } from '@/components/ui/card';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const SAMPLE_RESPONSES = [
  "Based on your concerns, I recommend focusing on pelvic floor exercises. The Kegel exercises in your plan are specifically designed to strengthen the muscles that control erection quality.",
  "Stress and anxiety are common factors. Try the guided meditation sessions in your plan - they're designed to reduce performance anxiety and improve relaxation.",
  "Consistency is key! Even 10-15 minutes of daily exercise can show significant improvement within 2-3 weeks. Stay committed to your 30-day plan.",
  "Sleep quality directly impacts hormonal balance. Aim for 7-8 hours of quality sleep. Avoid screens 1 hour before bed for better results.",
  "Your progress looks good! Remember that improvement is gradual. Most users see noticeable results by week 2-3 of consistent practice.",
];

export default function AIChat() {
  const [, setLocation] = useLocation();
  const { user, condition, isSubscribed, chatMessagesRemaining, useChatMessage } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content: `Hello! I'm your PrimeMen AI Health Coach. I'm here to help you with questions about ${condition === 'ED' ? 'erectile health' : 'lasting longer'}, your personalized plan, exercises, and overall wellness. How can I help you today?`,
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showLimitReached, setShowLimitReached] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    if (!isSubscribed && chatMessagesRemaining <= 0) {
      setShowLimitReached(true);
      return;
    }

    const canSend = useChatMessage();
    if (!canSend) {
      setShowLimitReached(true);
      return;
    }

    const userMessage: Message = {
      id: messages.length + 1,
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = SAMPLE_RESPONSES[Math.floor(Math.random() * SAMPLE_RESPONSES.length)];
      const assistantMessage: Message = {
        id: messages.length + 2,
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-5 py-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <Bot size={24} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">AI Health Coach</h1>
              <p className="text-xs text-gray-500">Ask me anything about your plan</p>
            </div>
          </div>
          {!isSubscribed && (
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full text-sm font-medium border border-emerald-200">
              <MessageCircle size={14} />
              <span>{chatMessagesRemaining}/10</span>
            </div>
          )}
        </div>
      </div>

      {/* Warning Banner */}
      {!isSubscribed && chatMessagesRemaining <= 3 && chatMessagesRemaining > 0 && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2">
          <p className="text-xs text-amber-700 text-center font-medium">
            Only {chatMessagesRemaining} messages left today. Upgrade to Pro for unlimited access!
          </p>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.role === 'user' 
                ? 'bg-gradient-to-br from-blue-500 to-indigo-600' 
                : 'bg-gray-100'
            }`}>
              {message.role === 'user' ? (
                <User size={16} className="text-white" />
              ) : (
                <Bot size={16} className="text-blue-600" />
              )}
            </div>
            <Card className={`max-w-[75%] px-4 py-3 shadow-sm border-0 ${
              message.role === 'user' 
                ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-2xl rounded-br-sm' 
                : 'bg-white rounded-2xl rounded-bl-sm'
            }`}>
              <p className={`text-sm ${message.role === 'user' ? 'text-white' : 'text-gray-700'}`}>
                {message.content}
              </p>
              <p className={`text-xs mt-1.5 ${message.role === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </Card>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
              <Bot size={16} className="text-blue-600" />
            </div>
            <Card className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-sm border-0">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Limit Modal */}
      {showLimitReached && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="bg-white rounded-2xl p-6 max-w-sm w-full text-center shadow-xl border-0">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle size={32} className="text-amber-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Daily Limit Reached</h2>
            <p className="text-gray-500 mb-6">
              You've used all 10 free messages for today. Upgrade to Pro for unlimited AI chat access!
            </p>
            <div className="space-y-3">
              <Button 
                onClick={() => setLocation('/subscription')}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white h-12"
                data-testid="button-upgrade"
              >
                <Crown size={18} className="mr-2" />
                Upgrade to Pro - ₹29/month
              </Button>
              <Button 
                variant="outline"
                onClick={() => setShowLimitReached(false)}
                className="w-full h-11"
              >
                Continue Tomorrow
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Input Area */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 shadow-lg">
        <div className="flex gap-2 max-w-2xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={chatMessagesRemaining <= 0 && !isSubscribed ? "Daily limit reached..." : "Ask about your health plan..."}
            disabled={chatMessagesRemaining <= 0 && !isSubscribed}
            className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            data-testid="input-chat-message"
          />
          <Button 
            onClick={handleSend} 
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl px-4 h-11"
            disabled={!input.trim() || (chatMessagesRemaining <= 0 && !isSubscribed)}
            data-testid="button-send-message"
          >
            <Send size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
}
