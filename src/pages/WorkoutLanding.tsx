import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const WorkoutLanding = () => {
  const navigate = useNavigate();

  const startWorkout = () => {
    navigate('/workout');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Subtle background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-exercise-green/5 via-transparent to-rest-orange/5" />
      
      {/* Main content */}
      <div className="relative z-10 text-center space-y-8 animate-slide-up">
        <div className="space-y-4">
          <h1 className="text-6xl md:text-7xl font-black text-heading-blue leading-tight tracking-tight">
            WORKOUT
          </h1>
          <p className="text-xl text-muted-foreground font-medium max-w-md mx-auto leading-relaxed">
            Transform your body with focused, timed workouts. Every second counts.
          </p>
        </div>

        <div className="pt-8">
          <Button 
            variant="gradient-start" 
            size="xl" 
            onClick={startWorkout}
            className="animate-pulse-slow"
          >
            START WORKOUT
          </Button>
        </div>

        <div className="pt-4 space-y-2 text-sm text-muted-foreground">
          <p>30-second exercises • 10-second rest</p>
          <p>Minimal • Focused • Effective</p>
        </div>
      </div>

      {/* Floating accent elements */}
      <div className="absolute top-20 left-10 w-3 h-3 bg-exercise-green rounded-full animate-pulse-slow opacity-60" />
      <div className="absolute bottom-32 right-16 w-2 h-2 bg-rest-orange rounded-full animate-pulse-slow opacity-40" />
      <div className="absolute top-1/3 right-10 w-4 h-4 bg-progress-pink rounded-full animate-pulse-slow opacity-30" />
    </div>
  );
};

export default WorkoutLanding;