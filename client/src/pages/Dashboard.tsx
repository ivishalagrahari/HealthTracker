import { useAuth } from '@/hooks/useAuth';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PlayCircle, BookOpen, Activity, Calendar, ChevronRight, Trophy, Flame, Target, Clock } from 'lucide-react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { user } = useAuth();
  const userName = (user as any)?.name || 'User';
  const condition = (user as any)?.condition || 'ED';

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Header */}
      <header className="relative bg-gradient-to-br from-secondary/40 via-card to-background p-6 pt-12 pb-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-xs font-medium text-primary uppercase tracking-wider mb-1">Welcome back</p>
              <h1 className="text-3xl font-bold text-white">{userName}</h1>
            </div>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-yellow-500 flex items-center justify-center text-primary-foreground font-bold text-lg shadow-lg">
              {userName.charAt(0)}
            </div>
          </div>
          
          {/* Streak Card */}
          <Card className="bg-card/80 backdrop-blur-sm border-primary/20 p-4 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg">
              <Flame className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white font-bold text-xl">3 Day Streak!</p>
              <p className="text-muted-foreground text-sm">Keep it up! You're doing great.</p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-primary">🔥</span>
            </div>
          </Card>
        </div>
      </header>

      <div className="p-6 space-y-6 -mt-2">
        {/* Today's Training Card */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Link href="/exercises">
            <Card className="p-5 bg-gradient-to-br from-primary/20 to-primary/5 border-primary/30 shadow-lg cursor-pointer group hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                    <Target size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">Today's Training</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock size={12} /> ~15 min • Level 2
                    </p>
                  </div>
                </div>
                <ChevronRight className="text-primary group-hover:translate-x-1 transition-transform" />
              </div>
              <Progress value={30} className="h-3 bg-background/50 mb-2" />
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">1 of 4 exercises complete</span>
                <span className="text-primary font-semibold">30%</span>
              </div>
            </Card>
          </Link>
        </motion.section>

        {/* Quick Actions Grid */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          <Link href="/videos">
            <DashboardCard 
              icon={PlayCircle} 
              title="Video Tutorials" 
              subtitle="Watch & learn" 
              color="text-blue-400"
              bg="bg-blue-500/10"
              border="border-blue-500/20"
            />
          </Link>
          <Link href="/articles">
            <DashboardCard 
              icon={BookOpen} 
              title="Articles" 
              subtitle="Expert advice" 
              color="text-purple-400"
              bg="bg-purple-500/10"
              border="border-purple-500/20"
            />
          </Link>
          <Link href="/exercises">
            <DashboardCard 
              icon={Trophy} 
              title="My Progress" 
              subtitle="Track results" 
              color="text-yellow-400"
              bg="bg-yellow-500/10"
              border="border-yellow-500/20"
            />
          </Link>
          <Link href="/exercises">
            <DashboardCard 
              icon={Calendar} 
              title="Weekly Plan" 
              subtitle="Your schedule" 
              color="text-green-400"
              bg="bg-green-500/10"
              border="border-green-500/20"
            />
          </Link>
        </motion.section>

        {/* Pelvic Floor Strength */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-lg font-bold text-white mb-3">Pelvic Floor Strength</h2>
          <Card className="p-6 bg-card border-border/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl" />
            <div className="flex justify-between items-center mb-4 relative">
              <div>
                <span className="text-sm text-muted-foreground">Current Level</span>
                <p className="text-2xl font-bold text-white">Level 2</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-muted-foreground">Status</span>
                <p className="text-sm font-bold text-primary">Beginner</p>
              </div>
            </div>
            <div className="relative">
              <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
                <div className="bg-gradient-to-r from-primary to-yellow-400 h-full rounded-full transition-all duration-500" style={{ width: '40%' }} />
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>0%</span>
                <span className="text-primary font-medium">40% to Level 3</span>
                <span>100%</span>
              </div>
            </div>
          </Card>
        </motion.section>

        {/* Recommended Article */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-lg font-bold text-white mb-3">Featured Content</h2>
          <Link href="/articles">
            <Card className="overflow-hidden border-border/50 group cursor-pointer hover:border-primary/30 transition-all">
              <div className="h-36 bg-gradient-to-br from-secondary/50 to-primary/20 relative flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-primary/50" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="px-2 py-1 bg-primary/20 text-primary text-[10px] font-bold rounded uppercase">Featured</span>
                </div>
              </div>
              <div className="p-4 bg-card">
                <h3 className="font-bold text-white leading-tight mb-1">
                  {condition === 'PE' ? "Mastering the 'Stop-Start' Technique" : "10 Foods That Boost Blood Flow"}
                </h3>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-muted-foreground">5 min read</span>
                  <ChevronRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            </Card>
          </Link>
        </motion.section>
      </div>
    </div>
  );
}

function DashboardCard({ icon: Icon, title, subtitle, color, bg, border }: any) {
  return (
    <Card className={`p-4 bg-card ${border} hover:bg-card/80 transition-all cursor-pointer flex flex-col justify-between h-28 group`}>
      <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center ${color}`}>
        <Icon size={20} />
      </div>
      <div>
        <h3 className="font-bold text-white text-sm group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-[10px] text-muted-foreground">{subtitle}</p>
      </div>
    </Card>
  );
}