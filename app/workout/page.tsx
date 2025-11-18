'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Check,
  ChevronRight,
  ChevronLeft,
  Timer,
  Zap,
  Calendar,
} from 'lucide-react';
import { getWorkoutTypeForDay, calculateDayNumber } from '@/lib/utils';

// Workout program data
const workoutProgram = {
  push: [
    { name: 'Normal Push-ups', sets: 3, reps: 12, rest: 90 },
    { name: 'Wide Push-ups', sets: 3, reps: 10, rest: 90 },
    { name: 'Diamond Push-ups', sets: 3, reps: 8, rest: 90 },
    { name: 'Decline Push-ups', sets: 3, reps: 10, rest: 90 },
    { name: 'Pike Push-ups', sets: 3, reps: 12, rest: 90 },
    { name: 'Dips (chair/parallel bars)', sets: 3, reps: 12, rest: 90 },
  ],
  pull: [
    { name: 'Pull-ups/Chin-ups', sets: 3, reps: 8, rest: 120 },
    { name: 'Australian Pull-ups', sets: 3, reps: 12, rest: 90 },
    { name: 'Dead Hang', sets: 3, reps: 30, rest: 60 },
    { name: 'Bodyweight Rows', sets: 3, reps: 12, rest: 90 },
    { name: 'Towel Pull-ups', sets: 3, reps: 8, rest: 120 },
  ],
  legs: [
    { name: 'Squats', sets: 4, reps: 15, rest: 90 },
    { name: 'Bulgarian Split Squats', sets: 3, reps: 12, rest: 90 },
    { name: 'Jump Squats', sets: 3, reps: 10, rest: 90 },
    { name: 'Walking Lunges', sets: 3, reps: 20, rest: 90 },
    { name: 'Calf Raises', sets: 4, reps: 20, rest: 60 },
    { name: 'Wall Sit', sets: 3, reps: 60, rest: 90 },
  ],
};

type WorkoutType = 'push' | 'pull' | 'legs' | 'rest';

export default function WorkoutPage() {
  const [dayNumber, setDayNumber] = useState(1);
  const [workoutType, setWorkoutType] = useState<WorkoutType>('push');
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [restTime, setRestTime] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);

  useEffect(() => {
    // Calculate today's workout
    const startDate = '2025-01-01'; // Example start date
    const day = calculateDayNumber(startDate);
    const todayWorkout = getWorkoutTypeForDay(day);

    setDayNumber(day);
    setWorkoutType(todayWorkout);
  }, []);

  useEffect(() => {
    // Rest timer countdown
    let interval: NodeJS.Timeout;
    if (isResting && restTime > 0) {
      interval = setInterval(() => {
        setRestTime((prev) => {
          if (prev <= 1) {
            setIsResting(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTime]);

  if (workoutType === 'rest') {
    return (
      <div className="min-h-screen px-4 py-6 max-w-lg mx-auto flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-8 text-center"
        >
          <div className="text-6xl mb-4">😴</div>
          <h1 className="text-2xl font-bold gradient-text mb-2">Rest Day</h1>
          <p className="text-slate-400">
            Your body needs recovery! Take it easy today and prepare for tomorrow's workout.
          </p>
        </motion.div>
      </div>
    );
  }

  const exercises = workoutProgram[workoutType];
  const currentExercise = exercises[currentExerciseIndex];

  const startWorkout = () => {
    setIsWorkoutActive(true);
    setCurrentExerciseIndex(0);
    setCurrentSet(1);
  };

  const completeSet = () => {
    if (currentSet < currentExercise.sets) {
      // Start rest period
      setIsResting(true);
      setRestTime(currentExercise.rest);
      setCurrentSet(currentSet + 1);
    } else {
      // Exercise complete, move to next
      setCompletedExercises([...completedExercises, currentExerciseIndex]);

      if (currentExerciseIndex < exercises.length - 1) {
        setCurrentExerciseIndex(currentExerciseIndex + 1);
        setCurrentSet(1);
        setIsResting(true);
        setRestTime(currentExercise.rest);
      } else {
        // Workout complete!
        setIsWorkoutActive(false);
      }
    }
  };

  const skipExercise = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setCurrentSet(1);
      setIsResting(false);
    }
  };

  const previousExercise = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setCurrentSet(1);
      setIsResting(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const workoutTypeColors = {
    push: 'from-orange-600/20 to-red-600/20',
    pull: 'from-blue-600/20 to-cyan-600/20',
    legs: 'from-green-600/20 to-emerald-600/20',
  };

  if (!isWorkoutActive) {
    // Workout Overview Screen
    return (
      <div className="min-h-screen px-4 py-6 max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 mb-2 text-slate-400">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">Day {dayNumber}/90</span>
          </div>
          <h1 className="text-3xl font-bold gradient-text capitalize mb-2">
            {workoutType} Day
          </h1>
          <p className="text-slate-400">
            {exercises.length} exercises • {exercises.reduce((acc, ex) => acc + ex.sets, 0)} total sets
          </p>
        </motion.div>

        {/* Exercise List */}
        <div className="space-y-3 mb-6">
          {exercises.map((exercise, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card p-4 bg-gradient-to-br ${workoutTypeColors[workoutType]}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">
                    {exercise.name}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {exercise.sets} sets × {exercise.reps} {exercise.reps <= 60 ? 'reps' : 'sec'}
                  </p>
                </div>
                {completedExercises.includes(index) && (
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Start Workout Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={startWorkout}
          className="gradient-button w-full py-4 text-lg font-bold flex items-center justify-center gap-2"
        >
          <Play className="w-6 h-6" />
          Start Workout
        </motion.button>
      </div>
    );
  }

  // Active Workout Screen
  return (
    <div className="min-h-screen px-4 py-6 max-w-lg mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-slate-400 mb-2">
          <span>Exercise {currentExerciseIndex + 1} of {exercises.length}</span>
          <span>Set {currentSet} of {currentExercise.sets}</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-blue-500"
            initial={{ width: 0 }}
            animate={{
              width: `${((currentExerciseIndex * 100 + (currentSet / currentExercise.sets) * 100) / exercises.length)}%`,
            }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isResting ? (
          // Rest Screen
          <motion.div
            key="rest"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass-card p-8 text-center mb-6"
          >
            <Timer className="w-16 h-16 text-purple-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Rest</h2>
            <div className="text-6xl font-bold gradient-text mb-4">
              {formatTime(restTime)}
            </div>
            <p className="text-slate-400">
              Next: Set {currentSet} of {currentExercise.name}
            </p>
            <button
              onClick={() => {
                setIsResting(false);
                setRestTime(0);
              }}
              className="mt-4 text-sm text-purple-400 hover:text-purple-300"
            >
              Skip Rest
            </button>
          </motion.div>
        ) : (
          // Exercise Screen
          <motion.div
            key={`exercise-${currentExerciseIndex}`}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            className="mb-6"
          >
            <div className={`glass-card p-8 text-center bg-gradient-to-br ${workoutTypeColors[workoutType]}`}>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-purple-500/20 rounded-full text-sm text-purple-300 mb-4">
                  Set {currentSet} of {currentExercise.sets}
                </span>
              </div>

              <h2 className="text-3xl font-bold text-white mb-4">
                {currentExercise.name}
              </h2>

              <div className="mb-6">
                <div className="text-6xl font-bold gradient-text mb-2">
                  {currentExercise.reps}
                </div>
                <p className="text-slate-400">
                  {currentExercise.reps <= 60 ? 'repetitions' : 'seconds'}
                </p>
              </div>

              {/* Set Counter Dots */}
              <div className="flex justify-center gap-2 mb-6">
                {Array.from({ length: currentExercise.sets }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      i < currentSet - 1
                        ? 'bg-green-500'
                        : i === currentSet - 1
                        ? 'bg-purple-500'
                        : 'bg-slate-700'
                    }`}
                  />
                ))}
              </div>

              {/* Complete Set Button */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={completeSet}
                className="gradient-button w-full py-4 text-lg font-bold flex items-center justify-center gap-2"
              >
                <Check className="w-6 h-6" />
                {currentSet < currentExercise.sets ? 'Complete Set' : 'Complete Exercise'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Buttons */}
      {!isResting && (
        <div className="flex gap-3">
          <button
            onClick={previousExercise}
            disabled={currentExerciseIndex === 0}
            className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl font-semibold text-white transition-colors flex items-center justify-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>
          <button
            onClick={skipExercise}
            disabled={currentExerciseIndex === exercises.length - 1}
            className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-2xl font-semibold text-white transition-colors flex items-center justify-center gap-2"
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Workout Complete */}
      {completedExercises.length === exercises.length && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 px-4"
        >
          <div className="glass-card p-8 text-center max-w-md">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-3xl font-bold gradient-text mb-2">
              Workout Complete!
            </h2>
            <p className="text-slate-400 mb-6">
              Great job! You've completed all {exercises.length} exercises.
            </p>
            <button
              onClick={() => {
                setIsWorkoutActive(false);
                setCompletedExercises([]);
                setCurrentExerciseIndex(0);
                setCurrentSet(1);
              }}
              className="gradient-button w-full py-4 text-lg font-bold"
            >
              Finish
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
