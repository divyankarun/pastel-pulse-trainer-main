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
  { type: 'exercise', name: 'Plank', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 3 - Running Plank focus
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'exercise', name: 'Plank', duration: 30 },
  { type: 'exercise', name: 'Side Plank (Left)', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 4 - Running Plank focus
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'exercise', name: 'Plank', duration: 30 },
  { type: 'exercise', name: 'Side Plank (Left)', duration: 30 },
  { type: 'exercise', name: 'Side Plank (Right)', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 5 - Running Plank focus
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'exercise', name: 'Plank', duration: 30 },
  { type: 'exercise', name: 'Side Plank (Left)', duration: 30 },
  { type: 'exercise', name: 'Side Plank (Right)', duration: 30 },
  { type: 'exercise', name: 'Plank Jacks', duration: 30 },
  { type: 'rest', duration: 30 },
  
  // Set 6 - Running Plank focus
  { type: 'exercise', name: 'Running Plank', duration: 30 },
  { type: 'exercise', name: 'Plank', duration: 30 },
  { type: 'exercise', name: 'Side Plank (Left)', duration: 30 },
  { type: 'exercise', name: 'Side Plank (Right)', duration: 30 },
  { type: 'exercise', name: 'Plank Jacks', duration: 30 },
  { type: 'exercise', name: 'Mountain Climbers', duration: 30 },
  { type: 'rest', duration: 240 }, // 4 minute rest
  
  // Cooldown
  { type: 'exercise', name: 'Cooldown Stretch', duration: 60 },
  { type: 'complete', duration: 0 }
];

const WorkoutTimer = () => {
  const navigate = useNavigate();
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(workoutFlow[0].duration);
  const [isActive, setIsActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [totalWorkoutTime, setTotalWorkoutTime] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [overallProgress, setOverallProgress] = useState(0);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  
  // Calculate total workout time
  useEffect(() => {
    const total = workoutFlow.reduce((acc, step) => acc + step.duration, 0);
    setTotalWorkoutTime(total);
  }, []);
  
  // Timer logic
  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            // Play sound when timer completes
            if (audioRef.current) {
              audioRef.current.play().catch(e => console.error("Audio play failed:", e));
            }
            
            // Move to next step
            const nextIndex = currentStepIndex + 1;
            if (nextIndex < workoutFlow.length) {
              setCurrentStepIndex(nextIndex);
              setTimeRemaining(workoutFlow[nextIndex].duration);
              setProgress(0);
              
              // If the next step is 'complete', pause the timer
              if (workoutFlow[nextIndex].type === 'complete') {
                setIsActive(false);
              }
              
              return 0;
            } else {
              setIsActive(false);
              return 0;
            }
          }
          return prev - 1;
        });
        
        // Update progress for current step
        const currentDuration = workoutFlow[currentStepIndex].duration;
        const newProgress = ((currentDuration - timeRemaining + 1) / currentDuration) * 100;
        setProgress(newProgress);
        
        // Update overall progress
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    
    return () => clearInterval(intervalRef.current);
  }, [isActive, currentStepIndex, timeRemaining]);
  
  // Calculate overall progress
  useEffect(() => {
    if (totalWorkoutTime > 0) {
      setOverallProgress((elapsedTime / totalWorkoutTime) * 100);
    }
  }, [elapsedTime, totalWorkoutTime]);
  
  const toggleTimer = () => {
    setIsActive(!isActive);
    try {
      if (!audioCtxRef.current && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new Ctx();
      }
      audioCtxRef.current?.resume?.();
    } catch {}
  };
  
  const resetWorkout = () => {
    clearInterval(intervalRef.current);
    setIsActive(false);
    setCurrentStepIndex(0);
    setTimeRemaining(workoutFlow[0].duration);
    setProgress(0);
    setElapsedTime(0);
    setOverallProgress(0);
  };
  
  const goBack = () => {
    navigate('/');
  };
  
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };
  
  const currentStep = workoutFlow[currentStepIndex];

  // Play a short tick sound for the last 10 seconds of any step
  const playTick = (frequency = 880) => {
    try {
      if (!audioCtxRef.current && (window.AudioContext || window.webkitAudioContext)) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } catch {}
  };

  // Tick during the last 10 seconds of exercise/rest
  useEffect(() => {
    if (!isActive) return;
    if (!currentStep || currentStep.type === 'complete') return;
    if (timeRemaining <= 10 && timeRemaining > 0) {
      // Make the final 3 seconds slightly higher pitch
      const freq = timeRemaining <= 3 ? 1200 : 880;
      playTick(freq);
    }
  }, [timeRemaining, isActive, currentStep]);
  
  // Determine background color based on current step type
  const getBgColor = () => {
    if (!currentStep) return 'bg-background';
    
    switch (currentStep.type) {
      case 'exercise':
        return 'bg-gradient-to-br from-background to-exercise-green/20';
      case 'rest':
        return 'bg-gradient-to-br from-background to-rest-orange/20';
      case 'complete':
        return 'bg-gradient-to-br from-background to-progress-pink/20';
      default:
        return 'bg-background';
    }
  };
  
  // Determine progress bar color based on current step type
  const getProgressColor = () => {
    if (!currentStep) return 'bg-primary';
    
    switch (currentStep.type) {
      case 'exercise':
        return 'bg-exercise-green';
      case 'rest':
        return 'bg-rest-orange';
      case 'complete':
        return 'bg-progress-pink';
      default:
        return 'bg-primary';
    }
  };
  
  // Determine text for the current phase
  const getPhaseText = () => {
    if (!currentStep) return '';
    
    switch (currentStep.type) {
      case 'exercise':
        return currentStep.name;
      case 'rest':
        return 'Rest';
      case 'complete':
        return 'Workout Complete!';
      default:
        return '';
    }
  };
  
  return (
    <div className={`min-h-screen ${getBgColor()} flex flex-col items-center justify-center px-6 transition-colors duration-300`}>
      {/* Audio element for timer completion sound */}
      <audio ref={audioRef} preload="auto">
        <source src="/beep.mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      
      {/* Back button */}
      <div className="absolute top-6 left-6">
        <Button variant="secondary" size="icon" onClick={goBack} className="shadow-md">
          <ArrowLeft className="h-6 w-6" />
        </Button>
      </div>
      
      {/* Main content */}
      <div className="w-full max-w-xl mx-auto space-y-10 bg-card/40 backdrop-blur-sm p-8 rounded-2xl shadow-lg border border-border/30">
        {/* Overall progress */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm font-medium text-foreground">
            <span>Overall Progress</span>
            <span>{Math.round(overallProgress)}%</span>
          </div>
          <div className="h-2 w-full bg-muted rounded-full overflow-hidden shadow-inner">
            <div 
              className="h-full bg-heading-blue transition-all duration-300 ease-in-out" 
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
        
        {/* Current phase display */}
        <div className="text-center space-y-3 py-2">
          <h2 className="text-lg font-bold text-muted-foreground uppercase tracking-wider">
            {currentStep?.type === 'exercise' ? 'EXERCISE' : currentStep?.type.toUpperCase()}
          </h2>
          <h1 className="text-4xl font-black text-foreground">{getPhaseText()}</h1>
        </div>
        
        {/* Timer display */}
        <div className="relative pt-4">
          <div className="text-8xl font-black text-center tabular-nums py-4">
            {formatTime(timeRemaining)}
          </div>
          
          {/* Progress bar for current step */}
          <div className="mt-6 h-3 w-full bg-muted rounded-full overflow-hidden shadow-inner">
            <div 
              className={`h-full ${getProgressColor()} transition-all duration-300 ease-in-out`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        
        {/* Controls */}
        <div className="flex justify-center pt-6">
          <Button 
            variant={isActive ? "outline" : "gradient-start"}
            size="lg"
            onClick={toggleTimer}
            className="w-48 h-16 rounded-full shadow-lg"
          >
            {isActive ? (
              <>
                <Pause className="mr-2 h-5 w-5" />
                Pause
              </>
            ) : (
              <>
                <Play className="mr-2 h-5 w-5" />
                {elapsedTime === 0 ? 'Start' : 'Resume'}
              </>
            )}
          </Button>
        </div>
        
        {/* Reset button - only show if workout has started */}
        {elapsedTime > 0 && (
          <div className="flex justify-center pt-2">
            <Button 
              variant="secondary" 
              size="sm"
              onClick={resetWorkout}
              className="text-muted-foreground shadow-sm"
            >
              Reset Workout
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorkoutTimer;