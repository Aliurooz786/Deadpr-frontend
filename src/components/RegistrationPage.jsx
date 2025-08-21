import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { UserPlus, Target, User, Mail, Lock } from "lucide-react";

export function RegistrationPage({ onBackToHome, onRegistrationComplete, preSelectedTrainer }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Account Info
    email: "",
    password: "",
    confirmPassword: "",
    // Personal Info
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    // Fitness Info
    primaryGoal: "",
    experienceLevel: "",
    currentWeight: "",
    targetWeight: "",
    height: "",
    // Preferences
    workoutFrequency: "",
    hasInjuries: false,
    injuryDetails: "",
    agreeToTerms: false
  });

  const handleNext = () => {
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          firstName: formData.firstName,
          lastName: formData.lastName,
          age: formData.age,
          gender: formData.gender,
          primaryGoal: formData.primaryGoal,
          experienceLevel: formData.experienceLevel,
          currentWeight: formData.currentWeight,
          targetWeight: formData.targetWeight,
          height: formData.height,
          workoutFrequency: formData.workoutFrequency,
          hasInjuries: formData.hasInjuries,
          injuryDetails: formData.injuryDetails
        })
      });
      const data = await response.json();
      if (response.ok) {
        onRegistrationComplete();
      } else {
        alert(data.error || 'Registration failed.');
      }
    } catch (error) {
      alert('Network error. Please try again.');
    }
  };

  const isStep1Valid = formData.email && formData.password && formData.confirmPassword && 
                     formData.firstName && formData.lastName && formData.password === formData.confirmPassword;
  
  const isStep2Valid = formData.age && formData.gender && formData.height && formData.currentWeight;
  
  const isStep3Valid = formData.primaryGoal && formData.experienceLevel && formData.workoutFrequency && formData.agreeToTerms;

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <User className="h-12 w-12 mx-auto mb-4 text-primary" />
        <h2 className="text-2xl">Create Your Account</h2>
        <p className="text-muted-foreground">Let's start with your basic information</p>
        {preSelectedTrainer && (
          <p className="text-sm text-primary mt-2">You'll be connected with your selected trainer after registration</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => setFormData(prev => ({ ...prev, firstName: e.target.value }))}
            placeholder="John"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => setFormData(prev => ({ ...prev, lastName: e.target.value }))}
            placeholder="Doe"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          placeholder="john@example.com"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          value={formData.password}
          onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
          placeholder="Create a secure password"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <Input
          id="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
          placeholder="Confirm your password"
        />
      </div>

      <Button 
        className="w-full" 
        onClick={handleNext}
        disabled={!isStep1Valid}
      >
        Continue
      </Button>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <Target className="h-12 w-12 mx-auto mb-4 text-primary" />
        <h2 className="text-2xl">Personal Information</h2>
        <p className="text-muted-foreground">Help us understand your physical profile</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="age">Age</Label>
          <Input
            id="age"
            type="number"
            value={formData.age}
            onChange={(e) => setFormData(prev => ({ ...prev, age: e.target.value }))}
            placeholder="25"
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="height">Height (cm)</Label>
          <Input
            id="height"
            type="number"
            value={formData.height}
            onChange={(e) => setFormData(prev => ({ ...prev, height: e.target.value }))}
            placeholder="175"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="currentWeight">Current Weight (kg)</Label>
          <Input
            id="currentWeight"
            type="number"
            value={formData.currentWeight}
            onChange={(e) => setFormData(prev => ({ ...prev, currentWeight: e.target.value }))}
            placeholder="70"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="targetWeight">Target Weight (kg)</Label>
          <Input
            id="targetWeight"
            type="number"
            value={formData.targetWeight}
            onChange={(e) => setFormData(prev => ({ ...prev, targetWeight: e.target.value }))}
            placeholder="65"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" onClick={handleBack}>
          Back
        </Button>
        <Button 
          className="flex-1" 
          onClick={handleNext}
          disabled={!isStep2Valid}
        >
          Continue
        </Button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <Target className="h-12 w-12 mx-auto mb-4 text-primary" />
        <h2 className="text-2xl">Fitness Goals & Preferences</h2>
        <p className="text-muted-foreground">Let's personalize your coaching experience</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label>Primary Goal</Label>
          <Select 
            value={formData.primaryGoal}
            onValueChange={(value) => setFormData(prev => ({ ...prev, primaryGoal: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="What's your main fitness goal?" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fat_loss">Fat Loss</SelectItem>
              <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
              <SelectItem value="strength">Strength/Powerlifting</SelectItem>
              <SelectItem value="general_fitness">General Fitness</SelectItem>
              <SelectItem value="body_recomp">Body Recomposition</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Experience Level</Label>
          <Select 
            value={formData.experienceLevel}
            onValueChange={(value) => setFormData(prev => ({ ...prev, experienceLevel: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="How experienced are you with training?" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="beginner">Beginner (0-1 year)</SelectItem>
              <SelectItem value="intermediate">Intermediate (1-3 years)</SelectItem>
              <SelectItem value="advanced">Advanced (3+ years)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Preferred Workout Frequency</Label>
          <Select 
            value={formData.workoutFrequency}
            onValueChange={(value) => setFormData(prev => ({ ...prev, workoutFrequency: value }))}
          >
            <SelectTrigger>
              <SelectValue placeholder="How often do you want to train?" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3_days">3 days per week</SelectItem>
              <SelectItem value="4_days">4 days per week</SelectItem>
              <SelectItem value="5_days">5 days per week</SelectItem>
              <SelectItem value="6_days">6 days per week</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="injuries"
              checked={formData.hasInjuries}
              onCheckedChange={(checked) => setFormData(prev => ({ ...prev, hasInjuries: checked }))}
            />
            <Label htmlFor="injuries">I have current injuries or physical limitations</Label>
          </div>
          
          {formData.hasInjuries && (
            <Input
              placeholder="Please describe your injuries or limitations"
              value={formData.injuryDetails}
              onChange={(e) => setFormData(prev => ({ ...prev, injuryDetails: e.target.value }))}
            />
          )}
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox 
            id="terms"
            checked={formData.agreeToTerms}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, agreeToTerms: checked }))}
          />
          <Label htmlFor="terms" className="text-sm">
            I agree to the Terms of Service and Privacy Policy
          </Label>
        </div>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" onClick={handleBack}>
          Back
        </Button>
        <Button 
          className="flex-1" 
          onClick={handleSubmit}
          disabled={!isStep3Valid}
        >
          Complete Registration
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Button variant="ghost" onClick={onBackToHome} className="mb-4">
            ← Back to Home
          </Button>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserPlus className="h-6 w-6" />
              Join deadpr - Step {currentStep} of 3
            </CardTitle>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
          </CardHeader>
          <CardContent className="p-6">
            {currentStep === 1 && renderStep1()}
            {currentStep === 2 && renderStep2()}
            {currentStep === 3 && renderStep3()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}