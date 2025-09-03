import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const WorkoutLanding = () => {
  const navigate = useNavigate();

  const startWorkout = () => {
    navigate('/workout');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Enhanced background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/60 dark:from-black/60 dark:to-black/80" />
      
      {/* Main content with improved spacing */}
      <div className="relative z-10 text-center space-y-10 animate-slide-up max-w-2xl w-full bg-card/30 backdrop-blur-sm p-10 rounded-2xl shadow-lg border border-border/20">
        <div className="space-y-6">
          <h1 className="text-6xl md:text-7xl font-black text-heading-blue leading-tight tracking-tight">
            WORKOUT
          </h1>
          <p className="text-xl text-muted-foreground font-medium max-w-md mx-auto leading-relaxed">
            Transform your body with focused, timed workouts. Every second counts.
          </p>
        </div>

        <div className="pt-6">
          <Button 
            variant="gradient-start" 
            size="xl" 
            onClick={startWorkout}
            className="animate-pulse-slow shadow-lg"
          >
            START WORKOUT
          </Button>
        </div>

        <div className="pt-4 space-y-2 text-sm text-muted-foreground">
          <p>30-second exercises • 10-second rest</p>
          <p>Minimal • Focused • Effective</p>
        </div>
      </div>

      {/* Enhanced floating accent elements */}
      <div className="absolute top-20 left-10 w-6 h-6 bg-exercise-green rounded-full animate-pulse-slow opacity-60 blur-sm" />
      <div className="absolute bottom-32 right-16 w-8 h-8 bg-rest-orange rounded-full animate-pulse-slow opacity-40 blur-sm" />
      <div className="absolute top-1/3 right-10 w-10 h-10 bg-progress-pink rounded-full animate-pulse-slow opacity-30 blur-sm" />
    </div>
  );
};

export default WorkoutLanding;