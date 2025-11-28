import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { AppProvider } from "@/lib/app-context";
import { Layout } from "@/components/Layout";
import NotFound from "@/pages/not-found";

// Pages
import Welcome from "@/pages/Welcome";
import ConditionSelection from "@/pages/ConditionSelection";
import Questionnaire from "@/pages/Questionnaire";
import Analysis from "@/pages/Analysis";
import Subscription from "@/pages/Subscription";
import Dashboard from "@/pages/Dashboard";
import Exercises from "@/pages/Exercises";
import Videos from "@/pages/Videos";
import Articles from "@/pages/Articles";
import Settings from "@/pages/Settings";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Welcome} />
      <Route path="/condition" component={ConditionSelection} />
      <Route path="/questionnaire" component={Questionnaire} />
      <Route path="/analysis" component={Analysis} />
      <Route path="/subscription" component={Subscription} />
      
      {/* Protected-ish Routes */}
      <Route path="/dashboard">
        <Layout showNav={true}>
          <Dashboard />
        </Layout>
      </Route>
      
      <Route path="/exercises">
        <Layout showNav={true}>
          <Exercises />
        </Layout>
      </Route>

      <Route path="/videos">
        <Layout showNav={true}>
          <Videos />
        </Layout>
      </Route>

      <Route path="/articles">
        <Layout showNav={true}>
          <Articles />
        </Layout>
      </Route>

      <Route path="/settings">
        <Layout showNav={true}>
          <Settings />
        </Layout>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <Router />
        <Toaster />
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;