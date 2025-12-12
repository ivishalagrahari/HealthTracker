import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Mail, CheckCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useApp } from '@/lib/app-context';

export default function EmailVerification() {
  const [, setLocation] = useLocation();
  const { signup, setSubscribed } = useApp();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const pendingSignup = JSON.parse(localStorage.getItem('primemen_pending_signup') || '{}');
  const email = pendingSignup.email || 'your@email.com';

  useEffect(() => {
    const existingOtp = localStorage.getItem('primemen_verification_otp');
    if (existingOtp) {
      setGeneratedOtp(existingOtp);
    } else {
      const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(newOtp);
      localStorage.setItem('primemen_verification_otp', newOtp);
    }
  }, []);

  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError('');

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    const newOtp = [...otp];
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i];
    }
    setOtp(newOtp);
    if (pastedData.length === 6) {
      inputRefs.current[5]?.focus();
    }
  };

  const handleVerify = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp.length !== 6) {
      setError('Please enter the complete 6-digit code');
      return;
    }

    setIsVerifying(true);
    
    setTimeout(() => {
      const storedOtp = localStorage.getItem('primemen_verification_otp');
      if (enteredOtp === storedOtp) {
        setIsVerified(true);
        localStorage.setItem('primemen_email_verified', 'true');
        
        const selectedPlan = localStorage.getItem('primemen_selected_plan') || 'free';
        const isPro = selectedPlan === 'pro';
        
        const success = signup(pendingSignup.name, pendingSignup.email, pendingSignup.password);
        if (success) {
          if (isPro) {
            setSubscribed(true);
          }
        }
        
        localStorage.removeItem('primemen_pending_signup');
        localStorage.removeItem('primemen_verification_otp');
        
        setTimeout(() => {
          setLocation('/dashboard');
        }, 1500);
      } else {
        setError('Invalid verification code. Please try again.');
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
      setIsVerifying(false);
    }, 1000);
  };

  const handleResend = () => {
    if (resendCooldown > 0) return;
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    localStorage.setItem('primemen_verification_otp', newOtp);
    setResendCooldown(30);
    setError('');
  };

  if (isVerified) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-6">
        <Card className="max-w-sm w-full text-center p-8 border-0 shadow-lg">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-emerald-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Email Verified!</h1>
          <p className="text-gray-500 mb-6">
            Your email has been successfully verified. Redirecting to dashboard...
          </p>
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="px-5 pt-5">
        <button 
          onClick={() => setLocation('/signup')}
          className="flex items-center gap-2 text-gray-500"
          data-testid="button-back"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </button>
      </div>

      <div className="px-6 pt-8 pb-10">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail size={36} className="text-blue-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Verify Your Email</h1>
          <p className="text-gray-500">
            We've sent a 6-digit code to
          </p>
          <p className="font-semibold text-gray-900">{email}</p>
        </div>

        <Card className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-amber-800 text-center">
            <strong>Demo Mode:</strong> Your verification code is <span className="font-mono font-bold text-lg">{generatedOtp}</span>
          </p>
        </Card>

        <div className="flex justify-center gap-2 mb-6" onPaste={handlePaste}>
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => { inputRefs.current[index] = el; }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className={`w-12 h-14 text-center text-2xl font-bold border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
                error ? 'border-red-300 bg-red-50' : digit ? 'border-blue-500 bg-blue-50' : 'border-gray-200 bg-gray-50'
              }`}
              data-testid={`input-otp-${index}`}
            />
          ))}
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm rounded-xl px-4 py-3 mb-4 text-center">
            {error}
          </div>
        )}

        <Button
          onClick={handleVerify}
          disabled={isVerifying || otp.join('').length !== 6}
          className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl mb-4"
          data-testid="button-verify"
        >
          {isVerifying ? 'Verifying...' : 'Verify Email'}
        </Button>

        <div className="text-center">
          <p className="text-gray-500 text-sm mb-2">Didn't receive the code?</p>
          <button
            onClick={handleResend}
            disabled={resendCooldown > 0}
            className={`flex items-center justify-center gap-2 mx-auto text-sm font-medium ${
              resendCooldown > 0 ? 'text-gray-400' : 'text-blue-600 hover:text-blue-700'
            }`}
            data-testid="button-resend"
          >
            <RefreshCw size={16} className={resendCooldown > 0 ? '' : 'hover:rotate-180 transition-transform'} />
            {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
          </button>
        </div>
      </div>
    </div>
  );
}
