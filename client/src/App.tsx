import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RewardsProvider } from "@/context/RewardsContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { LoginProvider, useLogin } from "@/context/LoginContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LoginModal } from "@/components/LoginModal";
import { useEffect, useState } from "react";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import HomeEnglish from "@/pages/HomeEnglish";
import About from "@/pages/About";
import AboutEnglish from "@/pages/AboutEnglish";
import FAQ from "@/pages/FAQ";
import FAQEnglish from "@/pages/FAQEnglish";
import Info from "@/pages/Info";
import InfoEnglish from "@/pages/InfoEnglish";
import Map from "@/pages/Map";
import MapEnglish from "@/pages/MapEnglish";
import Calculator from "@/pages/Calculator";
import CalculatorEnglish from "@/pages/CalculatorEnglish";
import Challenge from "@/pages/Challenge";
import ChallengeEnglish from "@/pages/ChallengeEnglish";
import Quiz from "@/pages/Quiz";
import QuizEnglish from "@/pages/QuizEnglish";
import Games from "@/pages/Games";
import GamesEnglish from "@/pages/GamesEnglish";
import Contact from "@/pages/Contact";
import ContactEnglish from "@/pages/ContactEnglish";
import Rewards from "@/pages/Rewards";
import RewardsEnglish from "@/pages/RewardsEnglish";
import GreenGardenPage, { GreenGardenPageEnglish } from "@/pages/GreenGardenPage";
import GameHub, { GameHubEnglish } from "@/pages/GameHub";
import RewardsShopPage, { RewardsShopEnglish } from "@/pages/RewardsShop";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/en" component={HomeEnglish} />
      <Route path="/garden" component={GreenGardenPage} />
      <Route path="/en/garden" component={GreenGardenPageEnglish} />
      <Route path="/gamehub" component={GameHub} />
      <Route path="/en/gamehub" component={GameHubEnglish} />
      <Route path="/rewards" component={RewardsShopPage} />
      <Route path="/en/rewards" component={RewardsShopEnglish} />
      <Route path="/info" component={Info} />
      <Route path="/en/info" component={InfoEnglish} />
      <Route path="/calculator" component={Calculator} />
      <Route path="/en/calculator" component={CalculatorEnglish} />
      <Route path="/challenge" component={Challenge} />
      <Route path="/en/challenge" component={ChallengeEnglish} />
      <Route path="/quiz" component={Quiz} />
      <Route path="/en/quiz" component={QuizEnglish} />
      <Route path="/games" component={Games} />
      <Route path="/en/games" component={GamesEnglish} />
      <Route path="/map" component={Map} />
      <Route path="/en/map" component={MapEnglish} />
      <Route path="/contact" component={Contact} />
      <Route path="/en/contact" component={ContactEnglish} />
      <Route path="/rewards" component={Rewards} />
      <Route path="/en/rewards" component={RewardsEnglish} />
      <Route path="/about" component={About} />
      <Route path="/en/about" component={AboutEnglish} />
      <Route path="/faq" component={FAQ} />
      <Route path="/en/faq" component={FAQEnglish} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const { isLoginOpen, setIsLoginOpen } = useLogin();

  useEffect(() => {
    // Check if user is logged in on first load
    const user = localStorage.getItem("user");
    if (!user) {
      // Show login modal on first visit
      setTimeout(() => setIsLoginOpen(true), 500);
    } else {
      // Identify user with Chatbase
      try {
        const userData = JSON.parse(user);
        const chatbase = (window as any).chatbase;
        if (chatbase && typeof chatbase === 'function') {
          chatbase('identify', {
            email: userData.email,
            name: userData.name,
            user_id: userData.id || userData.email,
          });
        }
      } catch (err) {
        console.log("Chatbase identification setup");
      }
    }
  }, [setIsLoginOpen]);

  return (
    <>
      <LoginModal 
        isOpen={isLoginOpen} 
        onClose={() => setIsLoginOpen(false)}
        language="az"
      />
      <Router />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <RewardsProvider>
            <LoginProvider>
              <AppContent />
            </LoginProvider>
          </RewardsProvider>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
