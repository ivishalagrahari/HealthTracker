import { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/lib/app-context';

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
  const { user, condition } = useApp();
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

  const handleSend = () => {
    if (!input.trim()) return;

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
    <div className="min-h-screen bg-background flex flex-col pb-20">
      <div className="bg-card border-b border-border px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-foreground">AI Health Coach</h1>
            <p className="text-xs text-muted-foreground">Ask me anything about your plan</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
              message.role === 'user' ? 'bg-primary' : 'bg-muted'
            }`}>
              {message.role === 'user' ? (
                <User size={16} className="text-white" />
              ) : (
                <Bot size={16} className="text-primary" />
              )}
            </div>
            <div className={`max-w-[75%] rounded-2xl px-4 py-3 ${
              message.role === 'user' 
                ? 'bg-primary text-white rounded-br-sm' 
                : 'bg-card border border-border rounded-bl-sm'
            }`}>
              <p className={`text-sm ${message.role === 'user' ? 'text-white' : 'text-foreground'}`}>
                {message.content}
              </p>
              <p className={`text-xs mt-1 ${message.role === 'user' ? 'text-white/70' : 'text-muted-foreground'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
              <Bot size={16} className="text-primary" />
            </div>
            <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="fixed bottom-16 left-0 right-0 bg-card border-t border-border px-4 py-3">
        <div className="flex gap-2 max-w-2xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about your health plan..."
            className="flex-1 bg-muted rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            data-testid="input-chat-message"
          />
          <Button 
            onClick={handleSend} 
            className="bg-primary text-white rounded-xl px-4"
            disabled={!input.trim()}
            data-testid="button-send-message"
          >
            <Send size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
}
