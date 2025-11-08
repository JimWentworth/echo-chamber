import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import ModeSelect from "./pages/ModeSelect";
import Terminal from "./pages/Terminal";
import Scroll from "./pages/Scroll";
import Timeline from "./pages/Timeline";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={ModeSelect} />
      <Route path={"/terminal"} component={Terminal} />
      <Route path={"/scroll"} component={Scroll} />
      <Route path={"/timeline"} component={Timeline} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="dark">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
