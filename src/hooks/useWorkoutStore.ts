import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { WorkoutSession, SetLog, WorkoutDay } from '../types/workout';

interface WorkoutState {
  sessions: WorkoutSession[];
  currentSession: WorkoutSession | null;

  startSession: (day: WorkoutDay) => WorkoutSession;
  setCurrentSession: (session: WorkoutSession | null) => void;
  updateSetLog: (exerciseIndex: number, setIndex: number, updates: Partial<SetLog>) => void;
  toggleSetComplete: (exerciseIndex: number, setIndex: number) => void;
  saveCurrentSession: () => void;
  completeCurrentSession: () => void;
  clearAllData: () => void;
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      sessions: [],
      currentSession: null,

      startSession: (day) => {
        const date = new Date().toISOString().split('T')[0];

        // Check for existing incomplete session for today
        const existing = get().sessions.find(s => s.dayId === day.id && s.date === date && !s.isCompleted);
        if (existing) {
          set({ currentSession: existing });
          return existing;
        }

        const exerciseLogs = day.exercises.map((exercise) => ({
          id: crypto.randomUUID(),
          exerciseId: exercise.id,
          exerciseName: exercise.name,
          targetSets: exercise.sets,
          targetReps: parseInt(exercise.reps.split('-')[0]) || 0,
          sets: Array.from({ length: exercise.sets }, (_, i) => ({
            id: crypto.randomUUID(),
            setNumber: i + 1,
            targetReps: parseInt(exercise.reps.split('-')[0]) || 0,
            weight: 0,
            reps: 0,
            isCompleted: false,
            restTimeSeconds: 0,
          })),
          isCompleted: false,
        }));

        const session: WorkoutSession = {
          id: crypto.randomUUID(),
          dayId: day.id,
          dayName: day.name,
          date,
          startTime: Date.now(),
          endTime: null,
          exerciseLogs,
          isCompleted: false,
          notes: '',
          durationMinutes: 0,
        };

        set({ currentSession: session });
        return session;
      },

      setCurrentSession: (session) => set({ currentSession: session }),

      updateSetLog: (exerciseIndex, setIndex, updates) => set((state) => {
        if (!state.currentSession) return state;

        const exerciseLogs = [...state.currentSession.exerciseLogs];
        const exerciseLog = { ...exerciseLogs[exerciseIndex] };
        const sets = [...exerciseLog.sets];
        sets[setIndex] = { ...sets[setIndex], ...updates };
        exerciseLog.sets = sets;
        exerciseLog.isCompleted = sets.every(s => s.isCompleted);
        exerciseLogs[exerciseIndex] = exerciseLog;

        return {
          currentSession: {
            ...state.currentSession,
            exerciseLogs,
          },
        };
      }),

      toggleSetComplete: (exerciseIndex, setIndex) => set((state) => {
        if (!state.currentSession) return state;

        const exerciseLogs = [...state.currentSession.exerciseLogs];
        const exerciseLog = { ...exerciseLogs[exerciseIndex] };
        const sets = [...exerciseLog.sets];
        sets[setIndex] = { ...sets[setIndex], isCompleted: !sets[setIndex].isCompleted };
        exerciseLog.sets = sets;
        exerciseLog.isCompleted = sets.every(s => s.isCompleted);
        exerciseLogs[exerciseIndex] = exerciseLog;

        return {
          currentSession: {
            ...state.currentSession,
            exerciseLogs,
          },
        };
      }),

      saveCurrentSession: () => set((state) => {
        if (!state.currentSession) return state;

        const session = { ...state.currentSession };
        const existingIndex = state.sessions.findIndex(s => s.id === session.id);

        if (existingIndex >= 0) {
          const sessions = [...state.sessions];
          sessions[existingIndex] = session;
          return { sessions };
        }

        return { sessions: [session, ...state.sessions] };
      }),

      completeCurrentSession: () => set((state) => {
        if (!state.currentSession) return state;

        const completed = {
          ...state.currentSession,
          endTime: Date.now(),
          isCompleted: true,
          exerciseLogs: state.currentSession.exerciseLogs.map(el => ({
            ...el,
            isCompleted: el.sets.every(s => s.isCompleted),
          })),
          durationMinutes: Math.round((Date.now() - state.currentSession.startTime) / 60000),
        };

        return {
          sessions: [completed, ...state.sessions],
          currentSession: null,
        };
      }),

      clearAllData: () => set({
        sessions: [],
        currentSession: null,
      }),
    }),
    {
      name: 'workout-tracker-storage',
      version: 1,
    }
  )
);
