import { useApp } from '@/lib/app-context';
import { X } from 'lucide-react';
import { useState } from 'react';

interface AdBannerProps {
  variant?: 'inline' | 'fullscreen';
  onClose?: () => void;
}

export function AdBanner({ variant = 'inline', onClose }: AdBannerProps) {
  const { isSubscribed } = useApp();
  const [dismissed, setDismissed] = useState(false);

  if (isSubscribed || dismissed) return null;

  if (variant === 'fullscreen') {
    return (
      <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-6">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 max-w-sm w-full text-center border border-gray-700">
          <div className="w-full h-40 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl mb-6 flex items-center justify-center border border-white/10">
            <span className="text-gray-400 text-sm">Advertisement</span>
          </div>
          <p className="text-gray-400 text-sm mb-4">Ad will close in 5 seconds...</p>
          <button 
            onClick={() => {
              setDismissed(true);
              onClose?.();
            }}
            className="w-full py-3 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 transition-colors"
            data-testid="button-close-ad"
          >
            Skip Ad
          </button>
          <p className="text-xs text-gray-500 mt-4">
            Upgrade to Pro for ₹29/month to remove ads
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-4 border border-gray-700 relative">
      <button 
        onClick={() => setDismissed(true)} 
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-300"
        data-testid="button-dismiss-ad"
      >
        <X size={16} />
      </button>
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center border border-white/10 flex-shrink-0">
          <span className="text-gray-500 text-xs">AD</span>
        </div>
        <div className="flex-1">
          <p className="text-gray-400 text-xs mb-1">Sponsored</p>
          <p className="text-white text-sm font-medium">Upgrade to Pro for ad-free experience</p>
          <p className="text-gray-500 text-xs">Only ₹29/month</p>
        </div>
      </div>
    </div>
  );
}

export function InterstitialAd({ onComplete }: { onComplete: () => void }) {
  const { isSubscribed } = useApp();
  const [countdown, setCountdown] = useState(3);

  if (isSubscribed) {
    onComplete();
    return null;
  }

  useState(() => {
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  });

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-6">
      <div className="text-center max-w-sm">
        <div className="w-full h-48 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl mb-6 flex items-center justify-center border border-white/10">
          <span className="text-gray-500">Advertisement</span>
        </div>
        
        {countdown > 0 ? (
          <p className="text-gray-400 mb-4">Ad ends in {countdown} seconds...</p>
        ) : (
          <button 
            onClick={onComplete}
            className="w-full py-4 bg-blue-500 text-white rounded-xl font-bold text-lg hover:bg-blue-600 transition-colors"
            data-testid="button-continue-after-ad"
          >
            Continue to Exercise
          </button>
        )}
        
        <p className="text-xs text-gray-600 mt-6">
          Remove ads with Pro subscription - just ₹29/month
        </p>
      </div>
    </div>
  );
}
