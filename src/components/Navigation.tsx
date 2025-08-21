import { Button } from "./ui/button";

interface NavigationProps {
  onSignUpClick: () => void;
  onBrowseTrainersClick: () => void;
  onCalorieCalculatorClick: () => void;
}

export function Navigation({ onSignUpClick, onBrowseTrainersClick, onCalorieCalculatorClick }: NavigationProps) {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">deadpr</h1>
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="ghost" 
              onClick={onBrowseTrainersClick}
            >
              Browse Trainers
            </Button>
            <Button 
              variant="ghost" 
              onClick={onCalorieCalculatorClick}
            >
              Free Calorie Tool
            </Button>
            <Button 
              onClick={onSignUpClick}
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile menu button - simplified for now */}
          <div className="md:hidden">
            <Button 
              variant="outline" 
              size="sm"
              onClick={onSignUpClick}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}