import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface LandingHeroProps {
  onSignUpClick: () => void;
  onBrowseTrainersClick: () => void;
  onCalorieCalculatorClick: () => void;
}

export function LandingHero({ onSignUpClick, onBrowseTrainersClick, onCalorieCalculatorClick }: LandingHeroProps) {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto text-center">
        <Badge variant="secondary" className="mb-4">
          Professional Fitness Coaching Platform
        </Badge>
        
        <h1 className="text-4xl md:text-6xl mb-6 max-w-4xl mx-auto">
          Transform Your Body with 
          <span className="text-primary"> Expert Coaches</span>
        </h1>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Connect with certified personal trainers specializing in powerlifting, fat loss, and muscle building. 
          Get personalized programs designed for your goals.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            size="lg" 
            className="w-full sm:w-auto"
            onClick={onSignUpClick}
          >
            Start Your Journey
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full sm:w-auto"
            onClick={onBrowseTrainersClick}
          >
            Browse Expert Trainers
          </Button>
        </div>

        <div className="bg-card border rounded-lg p-6 max-w-md mx-auto">
          <h3 className="mb-3">Not Ready to Commit?</h3>
          <p className="text-muted-foreground mb-4">
            Try our free calorie calculator to get instant, personalized nutrition insights.
          </p>
          <Button 
            variant="secondary" 
            className="w-full"
            onClick={onCalorieCalculatorClick}
          >
            Calculate My Calories - Free
          </Button>
        </div>
      </div>
    </section>
  );
}