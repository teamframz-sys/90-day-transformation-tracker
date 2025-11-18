import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// Calculate day number from start date
export function calculateDayNumber(startDate: string): number {
  const start = new Date(startDate);
  const today = new Date();
  const diffTime = Math.abs(today.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return Math.min(diffDays, 90);
}

// Calculate current phase (1, 2, or 3)
export function calculatePhase(dayNumber: number): number {
  if (dayNumber <= 30) return 1;
  if (dayNumber <= 60) return 2;
  return 3;
}

// Calculate week number
export function calculateWeekNumber(dayNumber: number): number {
  return Math.ceil(dayNumber / 7);
}

// Get today's date in YYYY-MM-DD format
export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

// Calculate completion percentage for checklist
export function calculateChecklistCompletion(checklist: any): number {
  const fields = [
    // Morning
    'morning_water',
    'morning_sunlight',
    'facial_exercises',
    'posture_work',
    'breakfast_protein',
    // Daytime
    'workout_completed',
    'mewing_practice',
    // Evening
    'evening_walk',
    'face_wash',
    'no_heavy_food',
    'screen_off_time',
    // Grooming
    'grooming_done',
    // Stress
    'breathing_exercise',
  ];

  const completed = fields.filter(field => checklist[field] === true).length;
  return Math.round((completed / fields.length) * 100);
}

// Format date for display
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

// Get workout type for the day based on rotation
export function getWorkoutTypeForDay(dayNumber: number): 'push' | 'pull' | 'legs' | 'rest' {
  const rotation = ['push', 'pull', 'legs', 'push', 'pull', 'rest'] as const;
  return rotation[(dayNumber - 1) % 6];
}

// Calculate streak from checklist data
export function calculateStreak(checklists: any[]): number {
  if (checklists.length === 0) return 0;

  let streak = 0;
  const sortedChecklists = checklists.sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  for (let i = 0; i < sortedChecklists.length; i++) {
    const completion = calculateChecklistCompletion(sortedChecklists[i]);
    if (completion >= 70) { // Consider 70% completion as a successful day
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

// Get motivational quote based on day number
export function getMotivationalQuote(dayNumber: number): string {
  const quotes = [
    "Your transformation begins today. Stay consistent!",
    "Every day is a step closer to your best self.",
    "Discipline is choosing between what you want now and what you want most.",
    "The pain you feel today will be the strength you feel tomorrow.",
    "Success is the sum of small efforts repeated day in and day out.",
    "Your only limit is you.",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Don't stop when you're tired. Stop when you're done.",
    "The hard days are what make you stronger.",
  ];

  return quotes[dayNumber % quotes.length];
}

// Phase names and descriptions
export function getPhaseInfo(phase: number): { name: string; description: string } {
  const phases = {
    1: {
      name: 'Base Building',
      description: 'Laying the foundation for transformation'
    },
    2: {
      name: 'Acceleration',
      description: 'Pushing boundaries and building momentum'
    },
    3: {
      name: 'Refinement',
      description: 'Perfecting your transformation'
    }
  };

  return phases[phase as 1 | 2 | 3] || phases[1];
}
