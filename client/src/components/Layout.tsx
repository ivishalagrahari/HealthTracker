import { ReactNode } from 'react';
import { BottomNav } from './BottomNav';
import { useLocation } from 'wouter';

interface LayoutProps {
  children: ReactNode;
  showNav?: boolean;
  className?: string;
}

export function Layout({ children, showNav = true, className = "" }: LayoutProps) {
  const [location] = useLocation();
  
  // Hide nav on onboarding flow
  const isOnboarding = ['/', '/condition', '/questionnaire', '/analysis', '/subscription', '/payment'].includes(location);
  const shouldShowNav = showNav && !isOnboarding;

  return (
    <div className={`h-screen bg-background text-foreground font-sans flex flex-col overflow-hidden relative ${className}`}>
      <div className="flex-1 overflow-y-auto no-scrollbar w-full">
        <div className="min-w-full">
          {children}
        </div>
      </div>
      {shouldShowNav && <BottomNav />}
    </div>
  );
}