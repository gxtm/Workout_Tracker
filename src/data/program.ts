import { WorkoutDay } from '../types/workout';

export const PROGRAM_DAYS: WorkoutDay[] = [
  {
    id: 'day_1',
    day: 1,
    name: 'Day 1: Push A',
    focus: ['Chest', 'Shoulders', 'Triceps'],
    exercises: [
      { id: 'ex_1_1', name: 'Incline Smith Press', sets: 3, reps: '8-10' },
      { id: 'ex_1_2', name: 'Smith Shoulder Press', sets: 3, reps: '8-10' },
      { id: 'ex_1_3', name: 'Cable Fly', sets: 3, reps: '12-15' },
      { id: 'ex_1_4', name: 'Lateral Raise', sets: 4, reps: '12-15' },
      { id: 'ex_1_5', name: 'Rope Pushdown', sets: 3, reps: '10-12' },
      { id: 'ex_1_6', name: 'Overhead Extension', sets: 3, reps: '10-12' },
    ],
  },
  {
    id: 'day_2',
    day: 2,
    name: 'Day 2: Pull A',
    focus: ['Back', 'Rear Delts', 'Biceps'],
    exercises: [
      { id: 'ex_2_1', name: 'Barbell Row', sets: 3, reps: '6-8' },
      { id: 'ex_2_2', name: 'Lat Pulldown', sets: 3, reps: '8-12' },
      { id: 'ex_2_3', name: 'Seated Cable Row', sets: 3, reps: '10-12' },
      { id: 'ex_2_4', name: 'Rear Delt Fly', sets: 3, reps: '12-15' },
      { id: 'ex_2_5', name: 'Preacher Curl', sets: 3, reps: '8-12' },
      { id: 'ex_2_6', name: 'Hammer Curl', sets: 3, reps: '10-12' },
    ],
  },
  {
    id: 'day_3',
    day: 3,
    name: 'Day 3: Legs A',
    focus: ['Quads', 'Hamstrings', 'Calves', 'Abs'],
    exercises: [
      { id: 'ex_3_1', name: 'Barbell Squat', sets: 3, reps: '6-8' },
      { id: 'ex_3_2', name: 'Romanian Deadlift', sets: 3, reps: '8-10' },
      { id: 'ex_3_3', name: 'Leg Press', sets: 3, reps: '10-12' },
      { id: 'ex_3_4', name: 'Leg Curl', sets: 3, reps: '10-12' },
      { id: 'ex_3_5', name: 'Calf Raise', sets: 4, reps: '10-15' },
      { id: 'ex_3_6', name: 'Cable Crunch', sets: 3, reps: '12-15' },
    ],
  },
  {
    id: 'day_4',
    day: 4,
    name: 'Day 4: Push B',
    focus: ['Shoulders', 'Chest', 'Triceps'],
    exercises: [
      { id: 'ex_4_1', name: 'Smith Overhead Press', sets: 3, reps: '6-8' },
      { id: 'ex_4_2', name: 'Flat Smith/Barbell Press', sets: 3, reps: '8-10' },
      { id: 'ex_4_3', name: 'Dips', sets: 3, reps: '8-12' },
      { id: 'ex_4_4', name: 'Cable Lat Raise', sets: 4, reps: '12-15' },
      { id: 'ex_4_5', name: 'Skull Crushers', sets: 3, reps: '10-12' },
      { id: 'ex_4_6', name: '1-Arm Pushdown', sets: 2, reps: '12-15' },
    ],
  },
  {
    id: 'day_5',
    day: 5,
    name: 'Day 5: Pull B',
    focus: ['Back', 'Rear Delts', 'Biceps', 'Forearms'],
    exercises: [
      { id: 'ex_5_1', name: 'Pull-Ups', sets: 3, reps: '6-10' },
      { id: 'ex_5_2', name: '1-Arm DB Row', sets: 3, reps: '8-10' },
      { id: 'ex_5_3', name: 'Wide Cable Row', sets: 3, reps: '10-12' },
      { id: 'ex_5_4', name: 'Face Pulls', sets: 3, reps: '15-20' },
      { id: 'ex_5_5', name: 'Incline DB Curl', sets: 3, reps: '10-12' },
      { id: 'ex_5_6', name: 'Reverse Curl', sets: 2, reps: '15' },
    ],
  },
  {
    id: 'day_6',
    day: 6,
    name: 'Day 6: Legs B',
    focus: ['Hamstrings', 'Glutes', 'Quads', 'Calves', 'Abs'],
    exercises: [
      { id: 'ex_6_1', name: 'Romanian Deadlift', sets: 3, reps: '6-8' },
      { id: 'ex_6_2', name: 'Hack Squat', sets: 3, reps: '8-10' },
      { id: 'ex_6_3', name: 'Lying Leg Curl', sets: 3, reps: '10-12' },
      { id: 'ex_6_3b', name: 'Leg Extension', sets: 3, reps: '12-15' },
      { id: 'ex_6_4', name: 'Seated Calf Raise', sets: 4, reps: '12-15' },
      { id: 'ex_6_5', name: 'Hanging Leg Raise', sets: 3, reps: '10-15' },
    ],
  },
];

export const getCurrentDayNumber = (): number => {
  const daysSinceEpoch = Math.floor(Date.now() / 86400000);
  return (daysSinceEpoch % 6) + 1;
};

export const getDayByNumber = (dayNumber: number): WorkoutDay | undefined => {
  return PROGRAM_DAYS.find(d => d.day === dayNumber);
};
