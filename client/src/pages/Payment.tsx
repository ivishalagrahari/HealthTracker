import { useState } from 'react';
import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ChevronLeft, CreditCard, Lock, Check, Shield, Smartphone } from 'lucide-react';
import { motion } from 'framer-motion';
import { queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

type PaymentMethod = 'card' | 'googlepay' | 'phonepe' | 'paypal' | 'upi';

export default function Payment() {
  const { updateSubscription } = useApp();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('card');
  
  // Card state
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');
  
  // UPI state
  const [upiId, setUpiId] = useState('');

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

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await updateSubscription(true);
      
      // Clear cache and refetch user data with retry
      await queryClient.resetQueries({ queryKey: ["/api/auth/user"] });
      const refetchResult = await queryClient.refetchQueries({ queryKey: ["/api/auth/user"], type: 'active' });
      
      if (!refetchResult || refetchResult.length === 0) {
        // Force a direct fetch to ensure user is authenticated
        const userRes = await fetch('/api/auth/user', { credentials: 'include' });
        if (!userRes.ok) {
          throw new Error('Failed to verify subscription. Please try again.');
        }
      }
      
      // Brief delay to ensure state updates
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setLocation('/dashboard');
    } catch (error: any) {
      toast({
        title: "Payment Failed",
        description: error?.message || "Failed to process payment. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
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

        {/* Payment Method Selection */}
        <div className="mb-8">
          <h2 className="text-white font-bold mb-4 text-sm">Choose Payment Method</h2>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { id: 'card', label: 'Card', icon: '💳' },
              { id: 'googlepay', label: 'Google Pay', icon: '🔵' },
              { id: 'phonepe', label: 'PhonePe', icon: '🟣' },
              { id: 'paypal', label: 'PayPal', icon: '🌐' },
              { id: 'upi', label: 'UPI', icon: '₹' },
            ].map((method) => (
              <motion.button
                key={method.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedMethod(method.id as PaymentMethod)}
                className={`p-3 rounded-xl border-2 transition-all text-center font-medium text-sm ${
                  selectedMethod === method.id
                    ? 'border-primary bg-primary/10 text-primary'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/50'
                }`}
              >
                <span className="text-xl block mb-1">{method.icon}</span>
                {method.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Forms based on selected method */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Card Payment */}
          {selectedMethod === 'card' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-muted-foreground text-sm mb-2 block">Cardholder Name</Label>
                <Input
                  id="name"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-12 bg-card border-border text-white"
                  required
                />
              </div>

              <div>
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
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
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
                </div>
                <div>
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
                </div>
              </div>
            </motion.div>
          )}

          {/* Google Pay */}
          {selectedMethod === 'googlepay' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="bg-card border-2 border-blue-500/20 rounded-xl p-6 text-center py-8">
                <div className="text-4xl mb-4">🔵</div>
                <h3 className="text-white font-bold mb-2">Google Pay</h3>
                <p className="text-muted-foreground text-sm mb-4">You'll be redirected to Google Pay to complete payment</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 rounded-full text-blue-400 text-xs font-medium">
                  <Shield size={12} />
                  Secure & Fast
                </div>
              </div>
            </motion.div>
          )}

          {/* PhonePe */}
          {selectedMethod === 'phonepe' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="bg-card border-2 border-purple-500/20 rounded-xl p-6 text-center py-8">
                <div className="text-4xl mb-4">🟣</div>
                <h3 className="text-white font-bold mb-2">PhonePe</h3>
                <p className="text-muted-foreground text-sm mb-4">You'll be redirected to PhonePe to complete payment</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 rounded-full text-purple-400 text-xs font-medium">
                  <Smartphone size={12} />
                  Mobile Payment
                </div>
              </div>
            </motion.div>
          )}

          {/* PayPal */}
          {selectedMethod === 'paypal' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="bg-card border-2 border-blue-600/20 rounded-xl p-6 text-center py-8">
                <div className="text-4xl mb-4">🌐</div>
                <h3 className="text-white font-bold mb-2">PayPal</h3>
                <p className="text-muted-foreground text-sm mb-4">You'll be redirected to PayPal to complete payment</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/10 rounded-full text-blue-300 text-xs font-medium">
                  <Shield size={12} />
                  Buyer Protection
                </div>
              </div>
            </motion.div>
          )}

          {/* UPI */}
          {selectedMethod === 'upi' && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div>
                <Label htmlFor="upi" className="text-muted-foreground text-sm mb-2 block">UPI ID</Label>
                <Input
                  id="upi"
                  placeholder="yourname@upi"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="h-12 bg-card border-border text-white"
                  required
                />
              </div>
              <div className="bg-card/50 border border-border/50 rounded-lg p-3 text-xs text-muted-foreground">
                <p>UPI payment will open your default UPI app to complete the transaction</p>
              </div>
            </motion.div>
          )}

          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 py-4 text-muted-foreground text-sm">
            <Lock size={14} />
            <span>256-bit SSL Encrypted</span>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isProcessing || (selectedMethod === 'card' && (!cardNumber || !expiry || !cvv || !name)) || (selectedMethod === 'upi' && !upiId)}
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