import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  User, 
  Target, 
  Calendar, 
  MessageCircle, 
  TrendingUp, 
  Dumbbell,
  Apple,
  Clock,
  CheckCircle
} from "lucide-react";

interface DashboardProps {
  onLogout: () => void;
}

export function Dashboard({ onLogout }: DashboardProps) {
  // Mock user data
  const userData = {
    firstName: "John",
    lastName: "Doe",
    currentWeight: 75,
    targetWeight: 70,
    startWeight: 80,
    coach: {
      name: "Mike Rodriguez",
      avatar: "",
      specialty: "Powerlifting & Strength"
    },
    currentProgram: "Intermediate Powerlifting Phase 1",
    weekProgress: 3,
    totalWeeks: 12
  };

  const progressPercentage = ((userData.startWeight - userData.currentWeight) / (userData.startWeight - userData.targetWeight)) * 100;

  const upcomingWorkouts = [
    { id: 1, name: "Upper Body Strength", date: "Today", time: "6:00 PM", completed: false },
    { id: 2, name: "Lower Body Power", date: "Tomorrow", time: "6:00 PM", completed: false },
    { id: 3, name: "Upper Body Hypertrophy", date: "Friday", time: "6:00 PM", completed: false }
  ];

  const recentMessages = [
    { id: 1, from: "Mike Rodriguez", message: "Great job on today's session! Form is improving.", time: "2h ago" },
    { id: 2, from: "Mike Rodriguez", message: "Remember to increase your protein intake this week", time: "1d ago" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-primary">deadpr</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Welcome back, {userData.firstName}!</span>
              <Button variant="ghost" onClick={onLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Content - Left Column */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Progress Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Progress Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Current Weight</p>
                    <p className="text-2xl font-bold">{userData.currentWeight}kg</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Target Weight</p>
                    <p className="text-2xl font-bold">{userData.targetWeight}kg</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground">Progress</p>
                    <p className="text-2xl font-bold">{Math.round(progressPercentage)}%</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Weight Loss Progress</span>
                    <span>{userData.startWeight - userData.currentWeight}kg / {userData.startWeight - userData.targetWeight}kg</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Current Program */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Dumbbell className="h-5 w-5" />
                  Current Program
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold">{userData.currentProgram}</h3>
                    <p className="text-sm text-muted-foreground">
                      Week {userData.weekProgress} of {userData.totalWeeks}
                    </p>
                  </div>
                  <Badge variant="secondary">Active</Badge>
                </div>
                <Progress 
                  value={(userData.weekProgress / userData.totalWeeks) * 100} 
                  className="mb-4" 
                />
                <Button className="w-full">View Full Program</Button>
              </CardContent>
            </Card>

            {/* Upcoming Workouts */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Workouts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingWorkouts.map((workout) => (
                    <div key={workout.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-2 bg-primary rounded-full" />
                        <div>
                          <p className="font-medium">{workout.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {workout.date} at {workout.time}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        Start Workout
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Right Column */}
          <div className="space-y-6">
            
            {/* Coach Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Your Coach
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3 mb-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={userData.coach.avatar} alt={userData.coach.name} />
                    <AvatarFallback>{userData.coach.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{userData.coach.name}</h3>
                    <p className="text-sm text-muted-foreground">{userData.coach.specialty}</p>
                  </div>
                </div>
                <Button className="w-full mb-2">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Message Coach
                </Button>
                <Button variant="outline" className="w-full">
                  Schedule Check-in
                </Button>
              </CardContent>
            </Card>

            {/* Recent Messages */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  Recent Messages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentMessages.map((message) => (
                    <div key={message.id} className="p-3 bg-muted rounded-lg">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-medium text-sm">{message.from}</p>
                        <p className="text-xs text-muted-foreground">{message.time}</p>
                      </div>
                      <p className="text-sm">{message.message}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Apple className="h-4 w-4 mr-2" />
                  Log Meal
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Update Weight
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  View Schedule
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}