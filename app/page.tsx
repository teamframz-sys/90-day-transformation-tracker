'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Flame,
  TrendingUp,
  Footprints,
  Weight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import ChecklistItem from '@/components/ChecklistItem';
import ProgressRing from '@/components/ProgressRing';
import StatsCard from '@/components/StatsCard';
import {
  calculateDayNumber,
  calculatePhase,
  getPhaseInfo,
  getMotivationalQuote,
  calculateChecklistCompletion,
  getTodayDate,
} from '@/lib/utils';

export default function Home() {
  const [dayNumber, setDayNumber] = useState(1);
  const [phase, setPhase] = useState(1);
  const [streak, setStreak] = useState(0);
  const [expandedSections, setExpandedSections] = useState({
    morning: true,
    daytime: true,
    evening: true,
    grooming: true,
  });

  // Checklist state
  const [checklist, setChecklist] = useState({
    // Morning
    morning_water: false,
    morning_sunlight: false,
    facial_exercises: false,
    posture_work: false,
    breakfast_protein: false,
    // Daytime
    workout_completed: false,
    steps_count: 0,
    water_intake: 0,
    mewing_practice: false,
    // Evening
    evening_walk: false,
    face_wash: false,
    no_heavy_food: false,
    screen_off_time: false,
    // Grooming
    grooming_done: false,
    // Stress
    breathing_exercise: false,
  });

  useEffect(() => {
    // In a real app, fetch user's start date from Supabase
    const startDate = '2025-01-01'; // Example start date
    const day = calculateDayNumber(startDate);
    const currentPhase = calculatePhase(day);

    setDayNumber(day);
    setPhase(currentPhase);
    setStreak(7); // Example streak, fetch from Supabase
  }, []);

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const toggleChecklistItem = (key: keyof typeof checklist) => {
    setChecklist((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const updateChecklistValue = (key: keyof typeof checklist, value: string) => {
    setChecklist((prev) => ({
      ...prev,
      [key]: parseInt(value) || 0,
    }));
  };

  const completion = calculateChecklistCompletion(checklist);
  const phaseInfo = getPhaseInfo(phase);
  const quote = getMotivationalQuote(dayNumber);

  return (
    <div className="min-h-screen px-4 py-6 max-w-lg mx-auto">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Day {dayNumber}/90</h1>
            <p className="text-slate-400 text-sm mt-1">
              Phase {phase}: {phaseInfo.name}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-400">Current Streak</p>
            <p className="text-2xl font-bold text-orange-400 flex items-center gap-1">
              <Flame className="w-6 h-6" />
              {streak}
            </p>
          </div>
        </div>

        {/* Story-style progress indicators */}
        <div className="flex gap-1 mb-4">
          {Array.from({ length: 12 }).map((_, i) => {
            const weekNumber = Math.floor(dayNumber / 7.5);
            return (
              <div key={i} className="story-progress flex-1">
                <div
                  className="story-progress-fill"
                  style={{
                    width: i < weekNumber ? '100%' : i === weekNumber ? '50%' : '0%',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Motivational quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4"
        >
          <p className="text-sm text-slate-300 italic">"{quote}"</p>
        </motion.div>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6"
      >
        <h2 className="text-lg font-semibold text-white mb-3">Today's Stats</h2>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex-shrink-0">
            <ProgressRing
              progress={completion}
              size={100}
              label="Complete"
            />
          </div>
          <StatsCard
            icon={Footprints}
            label="Steps Today"
            value={checklist.steps_count.toLocaleString()}
            gradient="from-blue-600/20 to-cyan-600/20"
          />
          <StatsCard
            icon={Weight}
            label="Current Weight"
            value={75}
            unit="kg"
            trend="down"
            trendValue="2kg"
            gradient="from-green-600/20 to-emerald-600/20"
          />
          <StatsCard
            icon={TrendingUp}
            label="Water Intake"
            value={checklist.water_intake}
            unit="ml"
            gradient="from-purple-600/20 to-pink-600/20"
          />
        </div>
      </motion.div>

      {/* Daily Checklist */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-lg font-semibold text-white mb-4">Today's Checklist</h2>

        {/* Morning Section */}
        <div className="glass-card p-4 mb-4">
          <button
            onClick={() => toggleSection('morning')}
            className="w-full flex items-center justify-between mb-2"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">☀️</span>
              <h3 className="text-lg font-semibold text-white">Morning Routine</h3>
              <span className="text-sm text-slate-400">
                ({Object.values(checklist).slice(0, 5).filter(Boolean).length}/5)
              </span>
            </div>
            {expandedSections.morning ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {expandedSections.morning && (
            <div className="space-y-1 mt-2">
              <ChecklistItem
                label="500ml water immediately"
                time="Upon waking"
                checked={checklist.morning_water}
                onToggle={() => toggleChecklistItem('morning_water')}
              />
              <ChecklistItem
                label="Sunlight exposure"
                time="10-20 minutes"
                checked={checklist.morning_sunlight}
                onToggle={() => toggleChecklistItem('morning_sunlight')}
              />
              <ChecklistItem
                label="Facial exercises"
                time="5 minutes"
                checked={checklist.facial_exercises}
                onToggle={() => toggleChecklistItem('facial_exercises')}
              />
              <ChecklistItem
                label="Posture work"
                time="5 minutes"
                checked={checklist.posture_work}
                onToggle={() => toggleChecklistItem('posture_work')}
              />
              <ChecklistItem
                label="Protein-rich breakfast"
                checked={checklist.breakfast_protein}
                onToggle={() => toggleChecklistItem('breakfast_protein')}
              />
            </div>
          )}
        </div>

        {/* Daytime Section */}
        <div className="glass-card p-4 mb-4">
          <button
            onClick={() => toggleSection('daytime')}
            className="w-full flex items-center justify-between mb-2"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <h3 className="text-lg font-semibold text-white">Daytime Routine</h3>
              <span className="text-sm text-slate-400">
                ({[checklist.workout_completed, checklist.mewing_practice].filter(Boolean).length}/2)
              </span>
            </div>
            {expandedSections.daytime ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {expandedSections.daytime && (
            <div className="space-y-1 mt-2">
              <ChecklistItem
                label="Workout completed"
                checked={checklist.workout_completed}
                onToggle={() => toggleChecklistItem('workout_completed')}
              />
              <ChecklistItem
                label="Steps count"
                checked={checklist.steps_count > 0}
                onToggle={() => {}}
                value={checklist.steps_count}
                onValueChange={(v) => updateChecklistValue('steps_count', v)}
              />
              <ChecklistItem
                label="Water intake (ml)"
                checked={checklist.water_intake >= 3000}
                onToggle={() => {}}
                value={checklist.water_intake}
                onValueChange={(v) => updateChecklistValue('water_intake', v)}
              />
              <ChecklistItem
                label="Mewing practice"
                time="Throughout day"
                checked={checklist.mewing_practice}
                onToggle={() => toggleChecklistItem('mewing_practice')}
              />
            </div>
          )}
        </div>

        {/* Evening Section */}
        <div className="glass-card p-4 mb-4">
          <button
            onClick={() => toggleSection('evening')}
            className="w-full flex items-center justify-between mb-2"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌙</span>
              <h3 className="text-lg font-semibold text-white">Evening Routine</h3>
              <span className="text-sm text-slate-400">
                ({[checklist.evening_walk, checklist.face_wash, checklist.no_heavy_food, checklist.screen_off_time].filter(Boolean).length}/4)
              </span>
            </div>
            {expandedSections.evening ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {expandedSections.evening && (
            <div className="space-y-1 mt-2">
              <ChecklistItem
                label="Evening walk"
                time="After meal"
                checked={checklist.evening_walk}
                onToggle={() => toggleChecklistItem('evening_walk')}
              />
              <ChecklistItem
                label="Face wash routine"
                checked={checklist.face_wash}
                onToggle={() => toggleChecklistItem('face_wash')}
              />
              <ChecklistItem
                label="No heavy food after 8 PM"
                checked={checklist.no_heavy_food}
                onToggle={() => toggleChecklistItem('no_heavy_food')}
              />
              <ChecklistItem
                label="Screen off 30 min before bed"
                checked={checklist.screen_off_time}
                onToggle={() => toggleChecklistItem('screen_off_time')}
              />
            </div>
          )}
        </div>

        {/* Grooming & Stress Section */}
        <div className="glass-card p-4 mb-4">
          <button
            onClick={() => toggleSection('grooming')}
            className="w-full flex items-center justify-between mb-2"
          >
            <div className="flex items-center gap-2">
              <span className="text-2xl">✨</span>
              <h3 className="text-lg font-semibold text-white">Grooming & Wellness</h3>
              <span className="text-sm text-slate-400">
                ({[checklist.grooming_done, checklist.breathing_exercise].filter(Boolean).length}/2)
              </span>
            </div>
            {expandedSections.grooming ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {expandedSections.grooming && (
            <div className="space-y-1 mt-2">
              <ChecklistItem
                label="Grooming routine"
                checked={checklist.grooming_done}
                onToggle={() => toggleChecklistItem('grooming_done')}
              />
              <ChecklistItem
                label="Breathing exercise"
                time="5 minutes"
                checked={checklist.breathing_exercise}
                onToggle={() => toggleChecklistItem('breathing_exercise')}
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* Completion celebration */}
      {completion === 100 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed inset-0 flex items-center justify-center pointer-events-none z-50"
        >
          <div className="text-8xl animate-pulse-slow">🎉</div>
        </motion.div>
      )}
    </div>
  );
}
