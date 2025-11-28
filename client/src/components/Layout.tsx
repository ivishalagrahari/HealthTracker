import { ReactNode, useState } from 'react';
import { BottomNav } from './BottomNav';
import { useLocation } from 'wouter';
import { useAuth } from '@/hooks/useAuth';
import { User, Settings, LogOut, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LayoutProps {
  children: ReactNode;
  showNav?: boolean;
  className?: string;
}

export function Layout({ children, showNav = true, className = "" }: LayoutProps) {
  const [location, setLocation] = useLocation();
  const { user } = useAuth();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  // Hide nav on onboarding flow
  const isOnboarding = ['/', '/condition', '/questionnaire', '/analysis', '/subscription', '/payment'].includes(location);
  const shouldShowNav = showNav && !isOnboarding;

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
      setShowProfileMenu(false);
      setLocation('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div className={`h-screen bg-background text-foreground font-sans flex flex-col relative ${className}`}>
      {/* HEADER with Profile */}
      {shouldShowNav && (
        <div className="sticky top-0 z-40 bg-[#0A1A2F]/95 backdrop-blur-lg border-b border-[#F2B43B]/20 px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="text-3xl">🍌</div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-[#88A0BB]">PrimeMen</span>
              <span className="text-xs text-[#F2B43B] font-semibold">Health</span>
            </div>
          </div>
          
          {/* Profile Button - Top Right */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-gradient-to-r from-[#F2B43B]/20 to-[#1A66FF]/20 border border-[#F2B43B]/30 hover:border-[#F2B43B]/60 transition-all"
              data-testid="button-profile-menu"
            >
              <User size={18} className="text-[#F2B43B]" />
              <span className="text-sm font-semibold text-white">{(user as any)?.name?.split(' ')[0] || 'Profile'}</span>
            </button>

            {/* Dropdown Menu */}
            {showProfileMenu && (
              <div className="absolute right-0 top-12 w-48 bg-[#0D2847] border border-[#F2B43B]/30 rounded-xl shadow-xl backdrop-blur-xl z-50">
                <div className="p-3 border-b border-[#F2B43B]/20">
                  <p className="text-xs text-[#B0C4DE]">Logged in as</p>
                  <p className="text-sm font-bold text-white">{(user as any)?.name || 'User'}</p>
                </div>
                
                <button
                  onClick={() => {
                    setLocation('/settings');
                    setShowProfileMenu(false);
                  }}
                  className="w-full px-4 py-3 text-left text-sm text-white hover:bg-[#F2B43B]/10 flex items-center gap-2 border-b border-[#F2B43B]/20 transition-colors"
                  data-testid="button-settings"
                >
                  <Settings size={16} className="text-[#F2B43B]" />
                  Settings
                </button>

                <button
                  onClick={() => {
                    setLocation('/help');
                    setShowProfileMenu(false);
                  }}
                  className="w-full px-4 py-3 text-left text-sm text-white hover:bg-[#F2B43B]/10 flex items-center gap-2 border-b border-[#F2B43B]/20 transition-colors"
                  data-testid="button-help"
                >
                  <HelpCircle size={16} className="text-[#1A66FF]" />
                  Help Center
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-3 text-left text-sm text-red-400 hover:bg-red-400/10 flex items-center gap-2 transition-colors"
                  data-testid="button-logout"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto w-full">
        {children}
      </div>
      {shouldShowNav && <BottomNav />}
    </div>
  );
}
