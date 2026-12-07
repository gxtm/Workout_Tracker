export interface SetLog {
  id: string;
  setNumber: number;
  targetReps: number;
  weight: number;
  reps: number;
  isCompleted: boolean;
  restTimeSeconds: number;
}

export interface ExerciseLog {
  id: string;
  exerciseId: string;
  exerciseName: string;
  targetSets: number;
  targetReps: number;
  sets: SetLog[];
  isCompleted: boolean;
}

export interface WorkoutSession {
  id: string;
  dayId: string;
  dayName: string;
  date: string;
  startTime: number;
  endTime: number | null;
  exerciseLogs: ExerciseLog[];
  isCompleted: boolean;
  notes: string;
  durationMinutes: number;
}

export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
}

export interface WorkoutDay {
  id: string;
  day: number;
  name: string;
  focus: string[];
  exercises: Exercise[];
}

export interface WorkoutDayProgress {
  dayId: string;
  completedSessions: number;
  totalSessions: number;
  lastCompletedDate: string | null;
  currentStreak: number;
  bestStreak: number;
}

export interface OverallStats {
  totalWorkouts: number;
  totalVolume: number;
  totalTimeMinutes: number;
  uniqueDays: number;
  currentStreak: number;
}

export interface AppSettings {
  weightUnit: 'kg' | 'lbs';
  restTimerDefaultSeconds: number;
  enableHaptics: boolean;
  enableSounds: boolean;
  autoStartRestTimer: boolean;
  theme: 'dark' | 'light' | 'system';
}
