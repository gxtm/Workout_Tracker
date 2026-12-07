import { useState, useEffect } from 'react';
import { useWorkoutStore } from './hooks/useWorkoutStore';
import { PROGRAM_DAYS, getCurrentDayNumber, getDayByNumber } from './data/program';

const EXERCISE_ICONS: Record<string, string> = {
  press: '🏋️',
  squat: '🦵',
  deadlift: '🏋️‍♂️',
  row: '🤸',
  pull: '🤸',
  curl: '💪',
  fly: '🦋',
  raise: '📐',
  dip: '🤸‍♂️',
  crunch: '🧘',
  leg: '🦵',
  calf: '🦶',
};

const getExerciseIcon = (name: string): string => {
  const lower = name.toLowerCase();
  for (const [key, icon] of Object.entries(EXERCISE_ICONS)) {
    if (lower.includes(key)) return icon;
  }
  return '⚡';
};

const RING_RADIUS = 22;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function App() {
  const {
    currentSession,
    startSession,
    updateSetLog,
    toggleSetComplete,
    saveCurrentSession,
    completeCurrentSession,
  } = useWorkoutStore();

  const [selectedDayNum, setSelectedDayNum] = useState<number>(() => getCurrentDayNumber());
  const activeDay = getDayByNumber(selectedDayNum) ?? PROGRAM_DAYS[0];

  const [isCompletedView, setIsCompletedView] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!isCompletedView && (!currentSession || currentSession.dayId !== activeDay.id)) {
      startSession(activeDay);
    }
  }, [activeDay, currentSession, isCompletedView, startSession]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 2000);
  };

  if (isCompletedView) {
    return (
      <>
        <div className="glass-bg" />
        <div className="center-state">
          <div className="complete-circle">✓</div>
          <h1 className="app-title">Workout Complete!</h1>
          <p className="subtitle-muted">{activeDay.name} saved to your history.</p>
          <button
            type="button"
            className="action-btn gradient"
            style={{ maxWidth: 260 }}
            onClick={() => {
              setIsCompletedView(false);
              startSession(activeDay);
            }}
          >
            Start New Session
          </button>
        </div>
      </>
    );
  }

  if (!currentSession) {
    return (
      <>
        <div className="glass-bg" />
        <div className="center-state">
          <div className="spinner" />
          <p className="subtitle-muted">Preparing workout...</p>
        </div>
      </>
    );
  }

  const totalSets = currentSession.exerciseLogs.reduce((sum, el) => sum + el.targetSets, 0);
  const completedSets = currentSession.exerciseLogs.reduce(
    (sum, el) => sum + el.sets.filter((s) => s.isCompleted).length,
    0
  );
  const totalVolume = currentSession.exerciseLogs.reduce(
    (sum, el) =>
      sum +
      el.sets.reduce((sSum, s) => (s.isCompleted ? sSum + s.weight * s.reps : sSum), 0),
    0
  );
  const progress = totalSets > 0 ? (completedSets / totalSets) * 100 : 0;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress / 100);

  const handleWeightChange = (exIndex: number, sIndex: number, value: string) => {
    const weight = parseInt(value, 10) || 0;
    updateSetLog(exIndex, sIndex, { weight });
  };

  const handleRepsChange = (exIndex: number, sIndex: number, value: string) => {
    const reps = parseInt(value, 10) || 0;
    updateSetLog(exIndex, sIndex, { reps });
  };

  const handleDaySelect = (dayNumber: number) => {
    setIsCompletedView(false);
    setSelectedDayNum(dayNumber);
    const nextDay = getDayByNumber(dayNumber);
    if (nextDay) {
      startSession(nextDay);
    }
  };

  const handleSave = () => {
    saveCurrentSession();
    showToast('Progress saved');
  };

  const handleComplete = () => {
    completeCurrentSession();
    setIsCompletedView(true);
  };

  return (
    <>
      <div className="glass-bg" />
      <div className="app-shell">
        {/* Sticky Top Header */}
        <header className="top-bar">
          <div className="header-main">
            <div className="header-text">
              <div className="program-eyebrow">6-Day PPL Program</div>
              <h1 className="app-title">{activeDay.name}</h1>
              <div className="focus-pills">
                {activeDay.focus.map((muscle) => (
                  <span key={muscle} className="focus-pill">
                    {muscle}
                  </span>
                ))}
              </div>
            </div>

            <div className={`progress-ring ${progress >= 100 ? 'complete' : ''}`}>
              <svg viewBox="0 0 54 54" aria-hidden="true">
                <circle className="ring-track" cx="27" cy="27" r={RING_RADIUS} />
                <circle
                  className="ring-fill"
                  cx="27"
                  cy="27"
                  r={RING_RADIUS}
                  strokeDasharray={RING_CIRCUMFERENCE}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <span className="ring-label">{Math.round(progress)}%</span>
            </div>
          </div>

          <div className="day-strip" role="tablist" aria-label="Workout days">
            {PROGRAM_DAYS.map((day) => (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={day.day === selectedDayNum}
                className={`day-chip ${day.day === selectedDayNum ? 'active' : ''}`}
                onClick={() => handleDaySelect(day.day)}
              >
                {day.name.replace(/^Day \d+:\s*/, '')}
              </button>
            ))}
          </div>

          <div className="summary-bar">
            <span>
              <strong>{completedSets}</strong> / {totalSets} sets done
            </span>
            <span>
              Volume: <strong>{totalVolume.toLocaleString()} kg</strong>
            </span>
          </div>
        </header>

        {/* Scrollable Exercise List */}
        <main className="app-scroll">
          {currentSession.exerciseLogs.map((exerciseLog, exIndex) => {
            const isCompleted = exerciseLog.isCompleted;
            const exCompletedSets = exerciseLog.sets.filter((s) => s.isCompleted).length;
            const exPercent =
              exerciseLog.targetSets > 0
                ? (exCompletedSets / exerciseLog.targetSets) * 100
                : 0;

            return (
              <section
                key={exerciseLog.id}
                className={`exercise-card animate-slide-up ${isCompleted ? 'complete' : ''}`}
              >
                <div className="exercise-header">
                  <div className="exercise-title-row">
                    <div className={`exercise-icon ${isCompleted ? 'complete' : ''}`}>
                      {getExerciseIcon(exerciseLog.exerciseName)}
                    </div>
                    <div className="exercise-meta">
                      <h2 className="exercise-name">{exerciseLog.exerciseName}</h2>
                      <p className="exercise-target">
                        {exerciseLog.targetSets} sets × {exerciseLog.targetReps} reps
                      </p>
                    </div>
                  </div>
                  <span className={`exercise-badge ${isCompleted ? 'complete' : ''}`}>
                    {exCompletedSets}/{exerciseLog.targetSets}
                  </span>
                </div>

                <div className="progress-bar">
                  <div
                    className={`progress-fill ${isCompleted ? 'complete' : ''}`}
                    style={{ width: `${exPercent}%` }}
                  />
                </div>

                <div className="sets-header">
                  <span>Set</span>
                  <span>Weight</span>
                  <span>Reps</span>
                  <span>Done</span>
                </div>

                <div className="sets-list">
                  {exerciseLog.sets.map((setLog, sIndex) => (
                    <div
                      key={setLog.id}
                      className={`set-row ${setLog.isCompleted ? 'complete' : ''}`}
                    >
                      <span className="set-number">{sIndex + 1}</span>

                      <div className="input-wrap">
                        <input
                          type="number"
                          value={setLog.weight || ''}
                          onChange={(e) => handleWeightChange(exIndex, sIndex, e.target.value)}
                          placeholder="0"
                          min="0"
                          className="set-input"
                          inputMode="numeric"
                          aria-label={`${exerciseLog.exerciseName} set ${sIndex + 1} weight in kg`}
                        />
                        <span className="input-unit">kg</span>
                      </div>

                      <div className="input-wrap">
                        <input
                          type="number"
                          value={setLog.reps || ''}
                          onChange={(e) => handleRepsChange(exIndex, sIndex, e.target.value)}
                          placeholder={String(setLog.targetReps)}
                          min="0"
                          className="set-input reps"
                          inputMode="numeric"
                          aria-label={`${exerciseLog.exerciseName} set ${sIndex + 1} reps`}
                        />
                        <span className="input-unit">reps</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSetComplete(exIndex, sIndex)}
                        className={`check-btn ${setLog.isCompleted ? 'complete' : ''}`}
                        aria-label={`Mark set ${sIndex + 1} of ${exerciseLog.exerciseName} ${
                          setLog.isCompleted ? 'incomplete' : 'complete'
                        }`}
                      >
                        ✓
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </main>

        {/* Sticky Bottom Action Bar */}
        <footer className="bottom-bar">
          {progress >= 100 ? (
            <button type="button" onClick={handleComplete} className="action-btn primary">
              ✓ Finish Workout
            </button>
          ) : (
            <button type="button" onClick={handleSave} className="action-btn gradient">
              Save Progress
            </button>
          )}
        </footer>
      </div>

      {toast && <div className="toast-banner">{toast}</div>}
    </>
  );
}

export default App;
