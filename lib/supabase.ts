import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Type definitions for database tables
export type Profile = {
  id: string;
  full_name: string | null;
  height: number | null;
  starting_weight: number | null;
  current_weight: number | null;
  age: number | null;
  start_date: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type DailyChecklist = {
  id: string;
  user_id: string;
  date: string;
  // Morning
  morning_water: boolean;
  morning_sunlight: boolean;
  facial_exercises: boolean;
  posture_work: boolean;
  breakfast_protein: boolean;
  // Daytime
  workout_completed: boolean;
  workout_type: 'push' | 'pull' | 'legs' | 'rest' | null;
  steps_count: number;
  water_intake: number;
  mewing_practice: boolean;
  // Evening
  evening_walk: boolean;
  face_wash: boolean;
  no_heavy_food: boolean;
  screen_off_time: boolean;
  sleep_hours: number | null;
  // Grooming
  grooming_done: boolean;
  beard_trimmed: boolean;
  // Stress
  breathing_exercise: boolean;
  journaling_done: boolean;
  // Overall
  mood_rating: number | null;
  daily_notes: string | null;
  created_at: string;
  updated_at: string;
};

export type WorkoutLog = {
  id: string;
  user_id: string;
  date: string;
  workout_type: 'push' | 'pull' | 'legs';
  exercises: Array<{
    name: string;
    sets: number;
    reps: number;
    completed: boolean;
  }>;
  duration_minutes: number | null;
  intensity_rating: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type ProgressPhoto = {
  id: string;
  user_id: string;
  photo_url: string;
  photo_type: 'front' | 'side' | 'back' | 'other';
  week_number: number | null;
  weight: number | null;
  notes: string | null;
  taken_at: string;
  created_at: string;
};

export type Measurement = {
  id: string;
  user_id: string;
  date: string;
  weight: number | null;
  neck: number | null;
  shoulders: number | null;
  chest: number | null;
  waist: number | null;
  hips: number | null;
  biceps: number | null;
  body_fat_percentage: number | null;
  created_at: string;
  updated_at: string;
};

export type Goal = {
  id: string;
  user_id: string;
  category: 'weight' | 'strength' | 'habit' | 'aesthetic';
  title: string;
  description: string | null;
  target_value: number | null;
  current_value: number;
  unit: string | null;
  deadline: string | null;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
};

export type JournalEntry = {
  id: string;
  user_id: string;
  date: string;
  did_well: string | null;
  will_improve: string | null;
  grateful_for: string | null;
  mood: 'amazing' | 'good' | 'okay' | 'bad' | 'terrible' | null;
  created_at: string;
  updated_at: string;
};
