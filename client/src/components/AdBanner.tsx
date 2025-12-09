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
      <div className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-6">
        <div className="bg-card rounded-2xl p-6 max-w-sm w-full text-center border border-border shadow-lg">
          <div className="w-full h-32 bg-muted rounded-xl mb-4 flex items-center justify-center">
            <span className="text-muted-foreground text-sm">Advertisement</span>
          </div>
          <button 
            onClick={() => {
              setDismissed(true);
              onClose?.();
            }}
            className="w-full py-3 bg-primary text-white rounded-xl font-semibold"
            data-testid="button-close-ad"
          >
            Continue
          </button>
          <p className="text-xs text-muted-foreground mt-3">
            Upgrade to Pro for ₹29/month to remove ads
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl p-4 border border-border relative">
      <button 
        onClick={() => setDismissed(true)} 
        className="absolute top-2 right-2 text-muted-foreground hover:text-foreground"
        data-testid="button-dismiss-ad"
      >
        <X size={16} />
      </button>
      <div className="flex items-center gap-3">
        <div className="w-14 h-14 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-muted-foreground text-xs">AD</span>
        </div>
        <div className="flex-1">
          <p className="text-xs text-muted-foreground mb-0.5">Sponsored</p>
          <p className="text-sm font-medium text-foreground">Remove ads with Pro</p>
          <p className="text-xs text-muted-foreground">Only ₹29/month</p>
        </div>
      </div>
    </div>
  );
}
