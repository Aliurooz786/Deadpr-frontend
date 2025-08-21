import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Calculator, User, Target, Activity } from "lucide-react";

interface CalorieCalculatorProps {
  onBackToHome: () => void;
}

interface FormData {
  age: string;
  gender: string;
  weight: string;
  height: string;
  activityLevel: string;
  goal: string;
}

interface CalorieResult {
  bmr: number;
  tdee: number;
  goalCalories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export function CalorieCalculator({ onBackToHome }: CalorieCalculatorProps) {
  const [formData, setFormData] = useState<FormData>({
    age: "",
    gender: "",
    weight: "",
    height: "",
    activityLevel: "",
    goal: ""
  });
  
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<CalorieResult | null>(null);
  const [showResult, setShowResult] = useState(false);

  const calculateCalories = () => {
    // Basic BMR calculation using Mifflin-St Jeor Equation
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);
    const age = parseFloat(formData.age);
    
    let bmr: number;
    if (formData.gender === "male") {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    // Activity level multipliers
    const activityMultipliers: { [key: string]: number } = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9
    };

    const tdee = bmr * activityMultipliers[formData.activityLevel];
    
    // Goal adjustments
    let goalCalories: number;
    switch (formData.goal) {
      case "fat_loss":
        goalCalories = tdee - 500; // 500 calorie deficit
        break;
      case "muscle_gain":
        goalCalories = tdee + 300; // 300 calorie surplus
        break;
      case "maintenance":
        goalCalories = tdee;
        break;
      default:
        goalCalories = tdee;
    }

    // Macro calculations (rough estimates)
    const protein = weight * 2.2; // 1g per lb
    const fats = goalCalories * 0.25 / 9; // 25% of calories from fat
    const carbs = (goalCalories - (protein * 4) - (fats * 9)) / 4;

    return {
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      goalCalories: Math.round(goalCalories),
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fats: Math.round(fats)
    };
  };

  const handleCalculate = () => {
    if (Object.values(formData).every(value => value !== "")) {
      setShowEmailModal(true);
    }
  };

  const handleEmailSubmit = () => {
    if (email) {
      const calculatedResult = calculateCalories();
      setResult(calculatedResult);
      setShowEmailModal(false);
      setShowResult(true);
    }
  };

  const isFormValid = Object.values(formData).every(value => value !== "");

  if (showResult && result) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button variant="ghost" onClick={onBackToHome} className="mb-4">
            ← Back to Home
          </Button>
          
          <div className="max-w-2xl mx-auto">
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="flex items-center gap-2 justify-center">
                  <Target className="h-6 w-6" />
                  Your Personalized Nutrition Plan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <h3 className="font-semibold">Daily Calories</h3>
                    <p className="text-2xl font-bold text-primary">{result.goalCalories}</p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <h3 className="font-semibold">Protein</h3>
                    <p className="text-2xl font-bold text-primary">{result.protein}g</p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <h3 className="font-semibold">BMR</h3>
                    <p className="text-2xl font-bold text-primary">{result.bmr}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <h3 className="font-semibold">Carbs</h3>
                    <p className="text-xl font-bold">{result.carbs}g</p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <h3 className="font-semibold">Fats</h3>
                    <p className="text-xl font-bold">{result.fats}g</p>
                  </div>
                </div>

                <div className="text-center space-y-4">
                  <p className="text-muted-foreground">
                    Ready to take your nutrition to the next level?
                  </p>
                  <Button size="lg" onClick={onBackToHome}>
                    Find a Personal Coach
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Button variant="ghost" onClick={onBackToHome} className="mb-4">
            ← Back to Home
          </Button>
          <div className="text-center">
            <Calculator className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h1 className="text-3xl mb-2">Free Calorie Calculator</h1>
            <p className="text-muted-foreground">
              Get personalized nutrition recommendations based on your goals
            </p>
          </div>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="25"
                  value={formData.age}
                  onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label>Gender</Label>
                <RadioGroup 
                  value={formData.gender}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, gender: value }))}
                  className="flex gap-4"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="male" id="male" />
                    <Label htmlFor="male">Male</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="female" id="female" />
                    <Label htmlFor="female">Female</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  placeholder="70"
                  value={formData.weight}
                  onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  placeholder="175"
                  value={formData.height}
                  onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Activity Level</Label>
              <Select 
                value={formData.activityLevel}
                onValueChange={(value) => setFormData(prev => ({ ...prev, activityLevel: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your activity level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary (desk job, no exercise)</SelectItem>
                  <SelectItem value="light">Light (light exercise 1-3 days/week)</SelectItem>
                  <SelectItem value="moderate">Moderate (moderate exercise 3-5 days/week)</SelectItem>
                  <SelectItem value="active">Active (heavy exercise 6-7 days/week)</SelectItem>
                  <SelectItem value="very_active">Very Active (very heavy exercise, physical job)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Primary Goal</Label>
              <Select 
                value={formData.goal}
                onValueChange={(value) => setFormData(prev => ({ ...prev, goal: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="What's your main goal?" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fat_loss">Fat Loss</SelectItem>
                  <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
                  <SelectItem value="maintenance">Maintain Weight</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              className="w-full" 
              size="lg"
              onClick={handleCalculate}
              disabled={!isFormValid}
            >
              Calculate My Calories
            </Button>
          </CardContent>
        </Card>

        <Dialog open={showEmailModal} onOpenChange={setShowEmailModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Get Your Results
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Enter your email to receive your personalized calorie and macro recommendations.
              </p>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Button 
                className="w-full"
                onClick={handleEmailSubmit}
                disabled={!email}
              >
                Show My Results
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}