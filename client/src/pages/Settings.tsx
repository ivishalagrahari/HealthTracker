import { useApp } from '@/lib/app-context';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Bell, Shield, LogOut, HelpCircle, ChevronRight, Edit, RefreshCw } from 'lucide-react';
import { Link, useLocation } from 'wouter';

export default function Settings() {
  const { user, logout, isSubscribed } = useApp();
  const [, setLocation] = useLocation();
  const userName = user?.name || 'User';
  const userBio = '';
  const userPhoto = '';

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  const handleRetakeAssessment = () => {
    logout();
    setLocation('/assessment');
  };

  return (
    <div className="min-h-screen bg-background pb-24 pt-6 px-6">
      <h1 className="text-2xl font-bold text-white mb-6">Settings</h1>

      <button
        onClick={() => setLocation('/profile')}
        className="w-full bg-gradient-to-br from-[#1A66FF]/20 to-[#0E4B91]/10 border border-[#1A66FF]/30 rounded-3xl p-4 flex items-center gap-4 mb-8 hover:border-[#1A66FF]/60 transition-all group"
        data-testid="button-edit-profile"
      >
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold shadow-lg flex-shrink-0 overflow-hidden bg-gradient-to-br from-[#F2B43B] to-[#1A66FF]">
          {userPhoto ? (
            <img src={userPhoto} alt={userName} className="w-full h-full object-cover" />
          ) : (
            <span className="text-white">{userName.charAt(0)}</span>
          )}
        </div>
        <div className="flex-1 text-left">
          <h2 className="text-lg font-bold text-white">{userName}</h2>
          <p className={`text-xs font-medium ${isSubscribed ? 'text-[#F2B43B]' : 'text-muted-foreground'}`}>
            {isSubscribed ? 'Premium Member' : 'Free Plan'}
          </p>
          {userBio && <p className="text-xs text-[#88A0BB] mt-1">{userBio}</p>}
        </div>
        <div className="group-hover:bg-[#1A66FF]/20 p-2 rounded-lg transition-colors">
          <Edit className="text-[#1A66FF] group-hover:text-[#F2B43B]" size={20} />
        </div>
      </button>

      <div className="space-y-6">
        <SettingsGroup title="Preferences">
          <SettingsItem icon={Bell} label="Notifications" action={<Switch defaultChecked />} />
          <SettingsItem icon={Shield} label="Privacy Mode" action={<Switch />} />
        </SettingsGroup>

        <SettingsGroup title="Assessment">
          <div onClick={handleRetakeAssessment}>
            <SettingsItem icon={RefreshCw} label="Retake Assessment" />
          </div>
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