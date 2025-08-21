import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { LandingHero } from "./components/LandingHero";
import { TrainerDirectory } from "./components/TrainerDirectory";
import { CalorieCalculator } from "./components/CalorieCalculator";
import { RegistrationPage } from "./components/RegistrationPage";
import { Dashboard } from "./components/Dashboard";

type AppView = "landing" | "trainers" | "calculator" | "registration" | "dashboard";

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>("landing");
  const [selectedTrainer, setSelectedTrainer] = useState<string | undefined>();

  const handleSignUpClick = () => {
    setCurrentView("registration");
  };

  const handleBrowseTrainersClick = () => {
    setCurrentView("trainers");
  };

  const handleCalorieCalculatorClick = () => {
    setCurrentView("calculator");
  };

  const handleChooseTrainer = (trainerId: string) => {
    setSelectedTrainer(trainerId);
    setCurrentView("registration");
  };

  const handleBackToHome = () => {
    setCurrentView("landing");
    setSelectedTrainer(undefined);
  };

  const handleRegistrationComplete = () => {
    setCurrentView("dashboard");
  };

  const handleLogout = () => {
    setCurrentView("landing");
    setSelectedTrainer(undefined);
  };

  if (currentView === "dashboard") {
    return <Dashboard onLogout={handleLogout} />;
  }

  if (currentView === "registration") {
    return (
      <RegistrationPage
        onBackToHome={handleBackToHome}
        onRegistrationComplete={handleRegistrationComplete}
        preSelectedTrainer={selectedTrainer}
      />
    );
  }

  if (currentView === "trainers") {
    return (
      <TrainerDirectory
        onChooseTrainer={handleChooseTrainer}
        onBackToHome={handleBackToHome}
      />
    );
  }

  if (currentView === "calculator") {
    return (
      <CalorieCalculator
        onBackToHome={handleBackToHome}
      />
    );
  }

  // Landing page view
  return (
    <div className="min-h-screen bg-background">
      <Navigation
        onSignUpClick={handleSignUpClick}
        onBrowseTrainersClick={handleBrowseTrainersClick}
        onCalorieCalculatorClick={handleCalorieCalculatorClick}
      />
      <LandingHero
        onSignUpClick={handleSignUpClick}
        onBrowseTrainersClick={handleBrowseTrainersClick}
        onCalorieCalculatorClick={handleCalorieCalculatorClick}
      />
    </div>
  );
}