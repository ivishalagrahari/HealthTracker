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
  
  const onboardingPaths = ['/condition', '/questionnaire', '/analysis', '/subscription', '/payment', '/assessment', '/login', '/signup', '/landing'];
  const isOnboarding = onboardingPaths.includes(location);
  const shouldShowNav = showNav && !isOnboarding;

  return (
    <div className={`min-h-screen bg-background text-foreground font-sans flex flex-col ${className}`}>
      <div className="flex-1 overflow-y-auto w-full">
        {children}
      </div>
      {shouldShowNav && <BottomNav />}
    </div>
  );
}
