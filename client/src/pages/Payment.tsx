import { useState, useEffect } from 'react';
import { useApp } from '@/lib/app-context';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ChevronLeft, Lock, Check, Shield, CreditCard, Smartphone, Wallet } from 'lucide-react';
import { queryClient } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const PLAN_AMOUNT = 99;

export default function Payment() {
  const { updateSubscription } = useApp();
  const { isAuthenticated, isLoading: authLoading, user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (authLoading) return;
    
    if (!isAuthenticated) {
      localStorage.setItem('subscription_intent', JSON.stringify({ plan: 'pro' }));
      window.location.href = '/api/login';
    } else {
      localStorage.removeItem('subscription_intent');
    }
  }, [isAuthenticated, authLoading]);

  const handlePayment = async () => {
    setIsProcessing(true);

    try {
      const orderResponse = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ 
          planType: 'monthly'
        })
      });

      const orderData = await orderResponse.json();

      if (!orderData.success) {
        throw new Error(orderData.message || 'Failed to create order');
      }

      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'PrimeMen Health',
        description: 'Pro Plan - Monthly Subscription',
        order_id: orderData.orderId,
        handler: async function (response: any) {
          try {
            const verifyResponse = await fetch('/api/payment/verify', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              credentials: 'include',
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                planType: 'monthly'
              })
            });

            const verifyData = await verifyResponse.json();

            if (verifyData.success) {
              await updateSubscription(true);
              await queryClient.refetchQueries({ queryKey: ["/api/auth/user"] });
              
              try {
                await fetch('/api/plan/generate', {
                  method: 'POST',
                  credentials: 'include',
                  headers: { 'Content-Type': 'application/json' }
                });
              } catch (planError) {
                console.warn("Plan generation initiated:", planError);
              }
              
              toast({
                title: "Payment Successful!",
                description: "Welcome to PrimeMen Pro. Your personalized plan is ready.",
              });
              
              setLocation('/dashboard');
            } else {
              throw new Error(verifyData.message || 'Payment verification failed');
            }
          } catch (error: any) {
            toast({
              title: "Payment Verification Failed",
              description: error.message || "Please contact support if amount was deducted.",
              variant: "destructive",
            });
          }
          setIsProcessing(false);
        },
        prefill: {
          name: user?.name || '',
          email: user?.email || '',
        },
        theme: {
          color: '#1A66FF',
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false);
          }
        }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.on('payment.failed', function (response: any) {
        toast({
          title: "Payment Failed",
          description: response.error.description || "Payment could not be completed. Please try again.",
          variant: "destructive",
        });
        setIsProcessing(false);
      });
      razorpay.open();
    } catch (error: any) {
      toast({
        title: "Payment Error",
        description: error.message || "Unable to initiate payment. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0A1A2F] via-[#0D2847] to-[#0A1A2F]">
      <div className="sticky top-0 z-20 bg-[#0A1A2F]/95 backdrop-blur-sm border-b border-white/10">
        <div className="p-4 flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setLocation('/subscription')}
            className="text-white hover:bg-white/10"
            data-testid="button-back"
          >
            <ChevronLeft />
          </Button>
          <h1 className="text-lg font-bold text-white">Secure Payment</h1>
        </div>
      </div>

      <div className="p-6 max-w-md mx-auto">
        <Card className="bg-[#0D2847]/60 border-primary/30 p-5 mb-6">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[#B0C4DE]">PrimeMen Pro Plan</span>
            <span className="text-white font-bold text-xl">₹{PLAN_AMOUNT}/month</span>
          </div>
          <div className="space-y-2">
            {[
              'Full 30-Day Personalized Program',
              'Exercise Videos & Guided Workouts',
              'Meditation Sessions',
              'Progress Analytics',
              'Cancel anytime'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-green-400">
                <Check size={14} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </Card>

        <div className="mb-8">
          <h2 className="text-white font-bold mb-4 text-sm">Payment Options</h2>
          <div className="bg-[#0D2847]/40 border border-white/10 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <CreditCard className="text-primary" size={20} />
              </div>
              <div>
                <p className="text-white font-medium">Razorpay Secure Checkout</p>
                <p className="text-[#88A0BB] text-xs">Cards, UPI, Net Banking & Wallets</p>
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-2 mt-4">
              <div className="flex flex-col items-center gap-1 p-2 bg-white/5 rounded-lg">
                <CreditCard size={18} className="text-[#B0C4DE]" />
                <span className="text-[10px] text-[#88A0BB]">Cards</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 bg-white/5 rounded-lg">
                <span className="text-lg">₹</span>
                <span className="text-[10px] text-[#88A0BB]">UPI</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 bg-white/5 rounded-lg">
                <Smartphone size={18} className="text-[#B0C4DE]" />
                <span className="text-[10px] text-[#88A0BB]">PhonePe</span>
              </div>
              <div className="flex flex-col items-center gap-1 p-2 bg-white/5 rounded-lg">
                <Wallet size={18} className="text-[#B0C4DE]" />
                <span className="text-[10px] text-[#88A0BB]">Wallets</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-[#88A0BB] text-sm mb-6">
            <Lock size={14} />
            <span>256-bit SSL Encrypted & PCI DSS Compliant</span>
          </div>

          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full h-14 text-lg font-bold bg-primary text-white hover:bg-primary/90 rounded-xl shadow-lg"
            data-testid="button-pay"
          >
            {isProcessing ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </div>
            ) : (
              <>Pay ₹{PLAN_AMOUNT} Securely</>
            )}
          </Button>
        </div>

        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-4 text-[#88A0BB]">
            <Shield size={24} className="text-primary" />
            <div className="text-xs">
              <p className="font-medium text-white">100% Secure Payment</p>
              <p>Powered by Razorpay</p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold text-white">VISA</div>
            <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold text-white">MC</div>
            <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold text-white">RuPay</div>
            <div className="w-12 h-8 bg-white/10 rounded flex items-center justify-center text-[10px] font-bold text-white">UPI</div>
          </div>
        </div>
      </div>
    </div>
  );
}
