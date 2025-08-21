import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Star, MapPin, DollarSign } from "lucide-react";

interface Trainer {
  id: string;
  name: string;
  avatar: string;
  specialties: string[];
  location: string;
  rating: number;
  reviewCount: number;
  priceRange: string;
  bio: string;
  experience: string;
}

interface TrainerDirectoryProps {
  onChooseTrainer: (trainerId: string) => void;
  onBackToHome: () => void;
}

// Mock data for trainers
const mockTrainers: Trainer[] = [
  {
    id: "1",
    name: "Mike Rodriguez",
    avatar: "",
    specialties: ["Powerlifting", "Strength Training"],
    location: "Los Angeles, CA",
    rating: 4.9,
    reviewCount: 127,
    priceRange: "$80-120/week",
    bio: "Former competitive powerlifter with 8+ years coaching experience. Specialized in developing maximum strength and proper lifting technique.",
    experience: "8 years"
  },
  {
    id: "2", 
    name: "Sarah Chen",
    avatar: "",
    specialties: ["Fat Loss", "Body Recomposition"],
    location: "New York, NY",
    rating: 4.8,
    reviewCount: 93,
    priceRange: "$70-100/week",
    bio: "Certified nutritionist and trainer focused on sustainable fat loss and lifestyle change. Helped 200+ clients achieve their goals.",
    experience: "6 years"
  },
  {
    id: "3",
    name: "David Thompson", 
    avatar: "",
    specialties: ["Muscle Building", "Hypertrophy"],
    location: "Austin, TX",
    rating: 4.9,
    reviewCount: 156,
    priceRange: "$90-130/week",
    bio: "Former bodybuilder specializing in muscle hypertrophy and advanced training techniques. Expert in program periodization.",
    experience: "10 years"
  },
  {
    id: "4",
    name: "Emma Wilson",
    avatar: "",
    specialties: ["Fat Loss", "Functional Training"],
    location: "Seattle, WA", 
    rating: 4.7,
    reviewCount: 81,
    priceRange: "$75-110/week",
    bio: "Holistic approach to fitness combining strength training, cardio, and mobility work. Specializes in working with busy professionals.",
    experience: "5 years"
  }
];

export function TrainerDirectory({ onChooseTrainer, onBackToHome }: TrainerDirectoryProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Button variant="ghost" onClick={onBackToHome} className="mb-4">
            ← Back to Home
          </Button>
          <h1 className="text-3xl mb-2">Browse Expert Trainers</h1>
          <p className="text-muted-foreground">
            Find the perfect coach for your fitness goals. All trainers are verified professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockTrainers.map((trainer) => (
            <Card key={trainer.id} className="h-full flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={trainer.avatar} alt={trainer.name} />
                    <AvatarFallback>{trainer.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{trainer.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      {trainer.rating} ({trainer.reviewCount} reviews)
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {trainer.specialties.map((specialty, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground mb-3">
                  {trainer.bio}
                </p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {trainer.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                    {trainer.priceRange}
                  </div>
                </div>
              </CardContent>

              <CardFooter>
                <Button 
                  className="w-full"
                  onClick={() => onChooseTrainer(trainer.id)}
                >
                  Choose {trainer.name.split(' ')[0]} & Sign Up
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}