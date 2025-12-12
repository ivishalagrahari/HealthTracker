import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Bell, Shield, LogOut, HelpCircle, ChevronRight, RefreshCw, Crown, User, ShieldCheck } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export default function Settings() {
  const { user, logout, isSubscribed } = useApp();
  const [, setLocation] = useLocation();
  const userName = user?.name || 'User';

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  const handleRetakeAssessment = () => {
    logout();
    setLocation('/assessment');
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-5">
      <h1 className="text-2xl font-bold text-foreground mb-6">Settings</h1>

      <div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-xl font-bold text-white">
          {userName.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <h2 className="font-bold text-foreground">{userName}</h2>
          <div className="flex items-center gap-1">
            <Crown size={14} className={isSubscribed ? 'text-primary' : 'text-muted-foreground'} />
            <span className={`text-sm ${isSubscribed ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
              {isSubscribed ? 'Pro Member' : 'Free Plan'}
            </span>
          </div>
        </div>
        {!isSubscribed && (
          <Button 
            size="sm" 
            onClick={() => setLocation('/subscription')}
            className="bg-primary text-white"
          >
            Upgrade
          </Button>
        )}
      </div>

      <div className="space-y-6">
        <SettingsGroup title="Preferences">
          <SettingsItem icon={Bell} label="Notifications" action={<Switch defaultChecked />} />
          <SettingsItem icon={Shield} label="Privacy Mode" action={<Switch />} />
        </SettingsGroup>

        <SettingsGroup title="Account">
          <Link href="/profile">
            <SettingsItem icon={User} label="Edit Profile" />
          </Link>
          <div onClick={handleRetakeAssessment}>
            <SettingsItem icon={RefreshCw} label="Retake Assessment" />
          </div>
        </SettingsGroup>

        <SettingsGroup title="Admin">
          <Link href="/admin">
            <SettingsItem icon={ShieldCheck} label="Manage Products" />
          </Link>
          <p className="text-xs text-muted-foreground px-4 py-2">
            Product management is available to all users in demo mode
          </p>
        </SettingsGroup>

        <SettingsGroup title="Support">
          <Link href="/help">
            <SettingsItem icon={HelpCircle} label="Help Center" />
          </Link>
          <Link href="/privacy">
            <SettingsItem icon={Shield} label="Terms & Privacy" />
          </Link>
        </SettingsGroup>

        <Button variant="outline" className="w-full mt-6 gap-2 text-destructive border-destructive/30 hover:bg-destructive/10" onClick={handleLogout}>
          <LogOut size={16} /> Sign Out
        </Button>
        
        <p className="text-center text-xs text-muted-foreground mt-4">
          PrimeMen Health v1.0.0
        </p>
      </div>
    </div>
  );
}

function SettingsGroup({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">{title}</h3>
      <div className="bg-card border border-border rounded-xl overflow-hidden divide-y divide-border">
        {children}
      </div>
    </div>
  );
}

function SettingsItem({ icon: Icon, label, action }: any) {
  return (
    <div className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors cursor-pointer">
      <div className="flex items-center gap-3">
        <Icon size={18} className="text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">{label}</span>
      </div>
      {action ? action : <ChevronRight size={16} className="text-muted-foreground" />}
    </div>
  );
}
