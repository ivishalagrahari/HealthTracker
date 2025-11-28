import { useApp } from '@/lib/app-context';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PlayCircle, BookOpen, Activity, Calendar, ChevronRight, Trophy } from 'lucide-react';

export default function Dashboard() {
  const { userName, condition } = useApp();

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="bg-card/50 border-b border-border p-6 pt-12 sticky top-0 z-20 backdrop-blur-md">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Welcome back</p>
            <h1 className="text-2xl font-bold text-white">{userName}</h1>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
            {userName.charAt(0)}
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Daily Progress */}
        <section>
          <div className="flex justify-between items-end mb-3">
            <h2 className="text-lg font-bold text-white">Today's Progress</h2>
            <span className="text-sm text-primary font-medium">30% Complete</span>
          </div>
          <Card className="p-5 bg-gradient-to-br from-card to-card/50 border-border/50 shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <Activity size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-white">Daily Kegel Training</h3>
                <p className="text-xs text-muted-foreground">Level 2 • 5 mins remaining</p>
              </div>
            </div>
            <Progress value={30} className="h-2 bg-muted mb-2" />
            <p className="text-xs text-muted-foreground text-right">Keep your streak alive! 🔥 3 Days</p>
          </Card>
        </section>

        {/* Quick Actions Grid */}
        <section className="grid grid-cols-2 gap-4">
          <DashboardCard 
            icon={PlayCircle} 
            title="Video Tutorials" 
            subtitle="Technique guides" 
            color="text-blue-400"
            bg="bg-blue-400/10"
          />
          <DashboardCard 
            icon={BookOpen} 
            title="Articles" 
            subtitle="Expert advice" 
            color="text-purple-400"
            bg="bg-purple-400/10"
          />
          <DashboardCard 
            icon={Trophy} 
            title="Reports" 
            subtitle="See your growth" 
            color="text-yellow-400"
            bg="bg-yellow-400/10"
          />
          <DashboardCard 
            icon={Calendar} 
            title="Plan" 
            subtitle="Weekly Schedule" 
            color="text-green-400"
            bg="bg-green-400/10"
          />
        </section>

        {/* Pelvic Floor Strength */}
        <section>
           <h2 className="text-lg font-bold text-white mb-3">Pelvic Floor Strength</h2>
           <Card className="p-6 bg-card border-border/50">
             <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted-foreground">Current Level</span>
                <span className="text-sm font-bold text-primary">Level 2 (Beginner)</span>
             </div>
             <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
               <div className="bg-primary h-full rounded-full" style={{ width: '40%' }} />
             </div>
             <p className="text-xs text-muted-foreground mt-3">
               You are 40% towards Level 3. Complete 3 more sessions to level up.
             </p>
           </Card>
        </section>

        {/* Recommended Article */}
        <section>
          <h2 className="text-lg font-bold text-white mb-3">Recommended for You</h2>
          <Card className="overflow-hidden border-border/50 group cursor-pointer">
            <div className="h-32 bg-muted relative">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-4">
                <h3 className="font-bold text-white text-lg leading-tight">
                  {condition === 'PE' ? "Mastering the 'Stop-Start' Technique" : "Nutrition for Better Blood Flow"}
                </h3>
              </div>
            </div>
            <div className="p-4 bg-card flex justify-between items-center">
               <span className="text-xs text-muted-foreground">5 min read • Dr. Smith</span>
               <ChevronRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </Card>
        </section>
      </div>
    </div>
  );
}

function DashboardCard({ icon: Icon, title, subtitle, color, bg }: any) {
  return (
    <Card className="p-4 bg-card border-border/50 hover:bg-card/80 transition-colors cursor-pointer flex flex-col justify-between aspect-square">
      <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center ${color} mb-3`}>
        <Icon size={20} />
      </div>
      <div>
        <h3 className="font-bold text-white text-sm">{title}</h3>
        <p className="text-[10px] text-muted-foreground">{subtitle}</p>
      </div>
    </Card>
  );
}