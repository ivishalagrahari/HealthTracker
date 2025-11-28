import { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, CreditCard, Lock, Check, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Payment() {
  const { updateSubscription } = useApp();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    await updateSubscription(true);
    setLocation('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="p-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => setLocation('/subscription')}>
            <ChevronLeft />
          </Button>
          <h1 className="text-lg font-bold text-white">Secure Payment</h1>
        </div>
      </div>

      <div className="p-6">
        {/* Order Summary */}
        <Card className="bg-card border-primary/20 p-4 mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-muted-foreground">PrimeMen Pro Plan</span>
            <span className="text-white font-bold">₹99/month</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-green-400">
            <Check size={14} />
            <span>Cancel anytime</span>
          </div>
        </Card>

        {/* Payment Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Label htmlFor="name" className="text-muted-foreground text-sm mb-2 block">Cardholder Name</Label>
            <Input
              id="name"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 bg-card border-border text-white"
              required
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Label htmlFor="card" className="text-muted-foreground text-sm mb-2 block">Card Number</Label>
            <div className="relative">
              <Input
                id="card"
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                maxLength={19}
                className="h-12 bg-card border-border text-white pr-12"
                required
              />
              <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Label htmlFor="expiry" className="text-muted-foreground text-sm mb-2 block">Expiry Date</Label>
              <Input
                id="expiry"
                placeholder="MM/YY"
                value={expiry}
                onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                maxLength={5}
                className="h-12 bg-card border-border text-white"
                required
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Label htmlFor="cvv" className="text-muted-foreground text-sm mb-2 block">CVV</Label>
              <Input
                id="cvv"
                placeholder="123"
                type="password"
                value={cvv}
                onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                maxLength={3}
                className="h-12 bg-card border-border text-white"
                required
              />
            </motion.div>
          </div>

          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 py-4 text-muted-foreground text-sm">
            <Lock size={14} />
            <span>256-bit SSL Encrypted</span>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isProcessing || !cardNumber || !expiry || !cvv || !name}
            className="w-full h-14 text-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shadow-lg"
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                Processing...
              </div>
            ) : (
              <>Pay ₹99</>
            )}
          </Button>
        </form>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="flex items-center gap-4 text-muted-foreground">
            <Shield size={24} />
            <div className="text-xs">
              <p className="font-medium text-white">Secure Payment</p>
              <p>Your data is protected</p>
            </div>
          </div>
          
          <div className="flex gap-3 opacity-50">
            <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold text-white">VISA</div>
            <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold text-white">MC</div>
            <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold text-white">AMEX</div>
          </div>
        </div>
      </div>
    </div>
  );
}