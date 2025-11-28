import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Bell, Shield, LogOut, HelpCircle, ChevronRight, User } from 'lucide-react';
import { Link } from 'wouter';

export default function Settings() {
  const { user } = useAuth();
  const userName = (user as any)?.name || 'User';
  const isSubscribed = (user as any)?.isSubscribed || false;

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-6">
      <h1 className="text-2xl font-bold text-white mb-6">Settings</h1>

      <div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-yellow-500 flex items-center justify-center text-primary-foreground text-xl font-bold shadow-lg">
          {userName.charAt(0)}
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-bold text-white">{userName}</h2>
          <p className={`text-xs font-medium ${isSubscribed ? 'text-primary' : 'text-muted-foreground'}`}>
            {isSubscribed ? 'Premium Member' : 'Free Plan'}
          </p>
        </div>
        <ChevronRight className="text-muted-foreground" />
      </div>

      <div className="space-y-6">
        <SettingsGroup title="Preferences">
          <SettingsItem icon={Bell} label="Notifications" action={<Switch defaultChecked />} />
          <SettingsItem icon={Shield} label="Privacy Mode" action={<Switch />} />
        </SettingsGroup>

        <SettingsGroup title="Support">
          <Link href="/help">
            <SettingsItem icon={HelpCircle} label="Help Center" />
          </Link>
          <Link href="/privacy">
            <SettingsItem icon={Shield} label="Terms & Privacy" />
          </Link>
        </SettingsGroup>

        <Button variant="destructive" className="w-full mt-8 gap-2" onClick={handleLogout}>
          <LogOut size={16} /> Sign Out
        </Button>
        
        <p className="text-center text-xs text-muted-foreground mt-6">
          PrimeMen Health v1.0.0
        </p>
      </div>
    </div>
  );
}

function SettingsGroup({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider mb-3 px-1">{title}</h3>
      <div className="bg-card border border-border rounded-xl overflow-hidden divide-y divide-border/50">
        {children}
      </div>
    </div>
  );
}

function SettingsItem({ icon: Icon, label, action }: any) {
  return (
    <div className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <Icon size={18} className="text-muted-foreground" />
        <span className="text-sm font-medium text-white">{label}</span>
      </div>
      {action ? action : <ChevronRight size={16} className="text-muted-foreground/50" />}
    </div>
  );
}