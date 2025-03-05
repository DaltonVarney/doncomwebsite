import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import Navbar from "@/components/layout/Navbar";
import { Home, Timeline, Evidence, FAQ } from "@/pages";
import AbuseOfPower from "@/pages/evidence/AbuseOfPower";
import ObstructionOfJustice from "@/pages/evidence/ObstructionOfJustice";
import FinancialMisconduct from "@/pages/evidence/FinancialMisconduct";
import January6th from "@/pages/evidence/January6th";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/timeline" component={Timeline} />
      <Route path="/evidence" component={Evidence} />
      <Route path="/evidence/abuse-of-power" component={AbuseOfPower} />
      <Route path="/evidence/obstruction" component={ObstructionOfJustice} />
      <Route path="/evidence/financial" component={FinancialMisconduct} />
      <Route path="/evidence/jan6" component={January6th} />
      <Route path="/faq" component={FAQ} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <Router />
        </main>
        <Toaster />
      </div>
    </QueryClientProvider>
  );
}