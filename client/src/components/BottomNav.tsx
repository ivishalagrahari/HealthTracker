import { Link, useLocation } from 'wouter';
import { Home, MessageCircle, ShoppingBag, Users, Apple } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { href: '/dashboard', icon: Home, label: 'Today' },
    { href: '/ai-chat', icon: MessageCircle, label: 'AI Chat' },
    { href: '/meal-plan', icon: Apple, label: 'Nutrition' },
    { href: '/community', icon: Users, label: 'Community' },
    { href: '/store', icon: ShoppingBag, label: 'Store' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-lg border-t border-border pb-safe overflow-x-auto">
      <div className="flex justify-around items-center h-16 px-2 min-w-max md:min-w-full">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "flex flex-col items-center justify-center w-20 h-full space-y-1 transition-colors duration-200 cursor-pointer",
                isActive ? "text-primary" : "text-muted-foreground hover:text-primary/70"
              )}>
                <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium text-center">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
