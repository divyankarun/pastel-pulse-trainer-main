import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Play, Pause } from "lucide-react";

// Complete workout flow structure
const workoutFlow = [
  // Set 1
  { type: 'exercise', name: 'Jumping Jack', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 2
  { type: 'exercise', name: 'Jumping Jack', duration: 30 },
  { type: 'exercise', name: 'Run in Place', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 3
  { type: 'exercise', name: 'Jumping Jack', duration: 30 },
  { type: 'exercise', name: 'Run in Place', duration: 30 },
  { type: 'exercise', name: 'Side to Side Squat', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 4
  { type: 'exercise', name: 'Jumping Jack', duration: 30 },
  { type: 'exercise', name: 'Run in Place', duration: 30 },
  { type: 'exercise', name: 'Side to Side Squat', duration: 30 },
  { type: 'exercise', name: 'Butt Kicker', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 5
  { type: 'exercise', name: 'Jumping Jack', duration: 30 },
  { type: 'exercise', name: 'Run in Place', duration: 30 },
  { type: 'exercise', name: 'Side to Side Squat', duration: 30 },
  { type: 'exercise', name: 'Butt Kicker', duration: 30 },
  { type: 'exercise', name: 'High Knees', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 6
  { type: 'exercise', name: 'Jumping Jack', duration: 30 },
  { type: 'exercise', name: 'Run in Place', duration: 30 },
  { type: 'exercise', name: 'Side to Side Squat', duration: 30 },
  { type: 'exercise', name: 'Butt Kicker', duration: 30 },
  { type: 'exercise', name: 'High Knees', duration: 30 },
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'rest', duration: 240 }, // 4 minute rest
  
  // Set 1 - Running Plank focus
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 2 - Running Plank focus
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'exercise', name: 'High Knees', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 3 - Running Plank focus
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'exercise', name: 'High Knees', duration: 30 },
  { type: 'exercise', name: 'Butt Kicker', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 4 - Running Plank focus
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'exercise', name: 'High Knees', duration: 30 },
  { type: 'exercise', name: 'Butt Kicker', duration: 30 },
  { type: 'exercise', name: 'Side to Side Squat', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 5 - Running Plank focus
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'exercise', name: 'High Knees', duration: 30 },
  { type: 'exercise', name: 'Butt Kicker', duration: 30 },
  { type: 'exercise', name: 'Side to Side Squat', duration: 30 },
  { type: 'exercise', name: 'Run in Place', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 6 - Final set
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'exercise', name: 'High Knees', duration: 30 },
  { type: 'exercise', name: 'Butt Kicker', duration: 30 },
  { type: 'exercise', name: 'Side to Side Squat', duration: 30 },
  { type: 'exercise', name: 'Run in Place', duration: 30 },
  { type: 'exercise', name: 'Jumping Jack', duration: 30 },
];

const WorkoutTimer = () => {
  const navigate = useNavigate();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(workoutFlow[0]?.duration || 30);
  const [isRunning, setIsRunning] = useState(true);
  const [workoutComplete, setWorkoutComplete] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);

  const currentStep = workoutFlow[currentStepIndex];
  const isResting = currentStep?.type === 'rest';
  const progress = (currentStepIndex / workoutFlow.length) * 100;

  // Initialize audio context
  const initAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  };

  // Play sound effect
  const playSound = (isRestSound: boolean) => {
    try {
      initAudioContext();
      const audioContext = audioContextRef.current;
      if (!audioContext) return;

      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      // Different frequencies for exercise vs rest
      oscillator.frequency.setValueAtTime(isRestSound ? 400 : 800, audioContext.currentTime);
      oscillator.type = 'sine';
      
      // Sound envelope
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (error) {
      console.log('Audio not supported:', error);
    }
  };

  // Format time for long rest periods (4 minute rest)
  const formatTime = (seconds: number) => {
    if (seconds >= 60) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    return seconds.toString().padStart(2, '0');
  };

  useEffect(() => {
    if (!isRunning || workoutComplete) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === 1) {
          // Move to next step
          if (currentStepIndex === workoutFlow.length - 1) {
            setWorkoutComplete(true);
            return 0;
          }
          const nextStepIndex = currentStepIndex + 1;
          const nextStep = workoutFlow[nextStepIndex];
          
          // Play sound for the new step
          playSound(nextStep?.type === 'rest');
          
          setCurrentStepIndex(nextStepIndex);
          return nextStep?.duration || 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, currentStepIndex, workoutComplete]);

  const toggleTimer = () => setIsRunning(!isRunning);
  const resetWorkout = () => {
    setCurrentStepIndex(0);
    setTimeLeft(workoutFlow[0]?.duration || 30);
    setIsRunning(true);
    setWorkoutComplete(false);
  };

  if (workoutComplete) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 space-y-8">
        <div className="text-center space-y-6 animate-bounce-in">
          <h1 className="text-7xl font-black text-heading-blue">
            COMPLETE!
          </h1>
          <p className="text-xl text-exercise-green font-bold">
            Amazing work! You've finished the full workout flow.
          </p>
          <div className="flex gap-4 pt-4">
            <Button variant="gradient-start" size="lg" onClick={resetWorkout}>
              WORKOUT AGAIN
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/')}>
              BACK TO HOME
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border/50">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate('/')}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-6 w-6" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTimer}
          className="text-muted-foreground hover:text-foreground"
        >
          {isRunning ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
        </Button>
      </div>

      {/* Main Timer Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 space-y-12">
        {/* Exercise Name */}
        <div className="text-center animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-black text-heading-blue leading-tight">
            {isResting ? "REST NOW" : currentStep?.name?.toUpperCase() || "EXERCISE"}
          </h1>
          {!isResting && (
            <p className="text-lg text-muted-foreground mt-2 font-medium">
              Step {currentStepIndex + 1} of {workoutFlow.length}
            </p>
          )}
          {isResting && timeLeft >= 60 && (
            <p className="text-lg text-muted-foreground mt-2 font-medium">
              Extended Rest Period
            </p>
          )}
        </div>

        {/* Timer Display */}
        <div className="relative">
          <div 
            className={`${timeLeft >= 60 ? 'text-7xl md:text-8xl' : 'text-9xl md:text-[12rem]'} font-black leading-none transition-all duration-500 ${
              isResting 
                ? 'text-rest-orange animate-pulse-slow' 
                : 'text-exercise-green animate-pulse-slow'
            }`}
          >
            {formatTime(timeLeft)}
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className={`absolute inset-0 rounded-full border-4 transition-all duration-300 ${
                isResting 
                  ? 'border-rest-orange/20 shadow-lg shadow-rest-orange/10' 
                  : 'border-exercise-green/20 shadow-lg shadow-exercise-green/10'
              }`}
            />
          </div>
        </div>

        {/* Status Text */}
        <div className="text-center">
          <p className={`text-xl font-bold ${isResting ? 'text-rest-orange' : 'text-exercise-green'}`}>
            {isResting 
              ? (timeLeft >= 60 ? 'Long rest - hydrate & recover' : 'Take a breath') 
              : 'Push yourself!'}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="p-6 space-y-3">
        <div className="flex justify-between text-sm text-muted-foreground font-medium">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div 
            className="h-full bg-progress-pink rounded-full transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-center space-x-1 pt-2 flex-wrap">
          {workoutFlow.map((step, index) => (
            <div
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                index < currentStepIndex 
                  ? (step.type === 'rest' ? 'bg-rest-orange' : 'bg-exercise-green')
                  : index === currentStepIndex
                  ? (step.type === 'rest' ? 'bg-rest-orange/60' : 'bg-exercise-green/60')
                  : 'bg-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkoutTimer;