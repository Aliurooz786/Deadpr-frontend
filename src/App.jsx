import { useState } from "react";
import { Navigation } from "./components/Navigation.jsx";
import { LandingHero } from "./components/LandingHero.jsx";
import { TrainerDirectory } from "./components/TrainerDirectory.jsx";
import { CalorieCalculator } from "./components/CalorieCalculator.jsx";
import { RegistrationPage } from "./components/RegistrationPage.jsx";
import { Dashboard } from "./components/Dashboard.jsx";

export default function App() {
  const [currentView, setCurrentView] = useState("landing");
  const [selectedTrainer, setSelectedTrainer] = useState();

  const handleSignUpClick = () => {
    setCurrentView("registration");
  };

  const handleBrowseTrainersClick = () => {
    setCurrentView("trainers");
  };

  const handleCalorieCalculatorClick = () => {
    setCurrentView("calculator");
  };

  const handleChooseTrainer = (trainerId) => {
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