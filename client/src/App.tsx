import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { AppProvider } from "@/lib/app-context";
import { Layout } from "@/components/Layout";
import { useAuth } from "@/hooks/useAuth";
import NotFound from "@/pages/not-found";
import { useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";

// Pages
import Landing from "@/pages/Landing";
import ConditionSelection from "@/pages/ConditionSelection";
import Questionnaire from "@/pages/Questionnaire";
import Analysis from "@/pages/Analysis";
import Subscription from "@/pages/Subscription";
import Payment from "@/pages/Payment";
import Dashboard from "@/pages/Dashboard";
import PlanPage from "@/pages/PlanPage";
import DayDetail from "@/pages/DayDetail";
import DaysScreen from "@/pages/DaysScreen";
import ExerciseList from "@/pages/ExerciseList";
import ExercisePlayer from "@/pages/ExercisePlayer";
import Progress from "@/pages/Progress";
import Exercises from "@/pages/Exercises";
import MealPlan from "@/pages/MealPlan";
import Videos from "@/pages/Videos";
import Meditation from "@/pages/Meditation";
import Articles from "@/pages/Articles";
import Settings from "@/pages/Settings";
import Profile from "@/pages/Profile";
import HelpCenter from "@/pages/HelpCenter";
import Privacy from "@/pages/Privacy";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();
  const [location] = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={location}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <Switch>
            <Route path="/" component={Landing} />
            <Route path="/condition" component={ConditionSelection} />
            <Route path="/questionnaire" component={Questionnaire} />
            <Route path="/analysis" component={Analysis} />
            <Route path="/subscription" component={Subscription} />
            <Route path="/payment" component={Payment} />
            <Route path="/privacy" component={Privacy} />
            <Route component={NotFound} />
          </Switch>
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        <Switch>
          <Route path="/" component={ConditionSelection} />
          <Route path="/condition" component={ConditionSelection} />
          <Route path="/questionnaire" component={Questionnaire} />
          <Route path="/analysis" component={Analysis} />
          <Route path="/subscription" component={Subscription} />
          <Route path="/payment" component={Payment} />
          
          <Route path="/dashboard" component={() => (
            <Layout showNav={true}>
              <Dashboard />
            </Layout>
          )} />

          <Route path="/plan" component={() => (
            <Layout showNav={true}>
              <PlanPage />
            </Layout>
          )} />

          <Route path="/day" component={() => (
            <Layout showNav={false}>
              <DayDetail />
            </Layout>
          )} />

          <Route path="/days" component={() => (
            <Layout showNav={false}>
              <DaysScreen />
            </Layout>
          )} />

          <Route path="/exercise-list" component={() => (
            <Layout showNav={false}>
              <ExerciseList />
            </Layout>
          )} />

          <Route path="/exercise-player" component={() => (
            <Layout showNav={false}>
              <ExercisePlayer />
            </Layout>
          )} />

          <Route path="/progress" component={() => (
            <Layout showNav={true}>
              <Progress />
            </Layout>
          )} />
          
          <Route path="/exercises" component={() => (
            <Layout showNav={true}>
              <Exercises />
            </Layout>
          )} />

          <Route path="/meal-plan" component={() => (
            <Layout showNav={true}>
              <MealPlan />
            </Layout>
          )} />

          <Route path="/videos" component={() => (
            <Layout showNav={true}>
              <Videos />
            </Layout>
          )} />

          <Route path="/meditation" component={() => (
            <Layout showNav={true}>
              <Meditation />
            </Layout>
          )} />

          <Route path="/articles" component={() => (
            <Layout showNav={true}>
              <Articles />
            </Layout>
          )} />

          <Route path="/settings" component={() => (
            <Layout showNav={true}>
              <Settings />
            </Layout>
          )} />

          <Route path="/profile" component={() => (
            <Layout showNav={false}>
              <Profile />
            </Layout>
          )} />

          <Route path="/help" component={() => (
            <Layout showNav={true}>
              <HelpCenter />
            </Layout>
          )} />

          <Route path="/privacy" component={Privacy} />
          <Route component={NotFound} />
        </Switch>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <Router />
        <Toaster />
      </AppProvider>
    </QueryClientProvider>
  );
}
