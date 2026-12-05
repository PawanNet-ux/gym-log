// src/App.jsx
import React, { useState } from 'react';
import './App.css';

/* ---------- Reusable Components ---------- */

// Bottom navigation with inline SVG icons
function BottomNav({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'log', label: 'Log', icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M5 12h14" />
      </svg>
    )},
    { id: 'exercises', label: 'Exercises', icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="4" height="12" rx="1" />
        <rect x="18" y="6" width="4" height="12" rx="1" />
        <path d="M6 10h12M6 14h12" />
      </svg>
    )},
    { id: 'progress', label: 'Progress', icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    )},
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.icon}
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}

// Header component
function ScreenHeader({ title, children }) {
  return (
    <header className="screen-header">
      <h1>{title}</h1>
      {children}
    </header>
  );
}

/* ---------- Screen 1: Log Workout ---------- */

function LogWorkoutScreen() {
  const [exercises, setExercises] = useState([
    { id: 1, name: '', sets: '', reps: '', weight: '' },
  ]);
  const [saved, setSaved] = useState(false);

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const addExercise = () => {
    setExercises((prev) => [
      ...prev,
      { id: Date.now(), name: '', sets: '', reps: '', weight: '' },
    ]);
    setSaved(false);
  };

  const updateExercise = (id, field, value) => {
    setExercises((prev) =>
      prev.map((ex) => (ex.id === id ? { ...ex, [field]: value } : ex))
    );
    setSaved(false);
  };

  const removeExercise = (id) => {
    setExercises((prev) => prev.filter((ex) => ex.id !== id));
    setSaved(false);
  };

  const saveWorkout = () => {
    const hasEmpty = exercises.some(
      (ex) => !ex.name.trim() || !ex.sets || !ex.reps || !ex.weight
    );
    if (hasEmpty) {
      alert('Please fill in all fields for every exercise.');
      return;
    }
    setSaved(true);
  };

  return (
    <div className="screen">
      <ScreenHeader title="Log Workout">
        <p className="subtitle">{today}</p>
      </ScreenHeader>

      <div className="screen-body">
        {exercises.map((ex) => (
          <div className="exercise-card" key={ex.id}>
            {exercises.length > 1 && (
              <button
                className="remove-btn"
                onClick={() => removeExercise(ex.id)}
                aria-label="Remove exercise"
              >
                ×
              </button>
            )}
            <input
              className="input-full"
              type="text"
              placeholder="Bench press"
              value={ex.name}
              onChange={(e) => updateExercise(ex.id, 'name', e.target.value)}
            />
            <div className="input-row">
              <input
                type="number"
                placeholder="Sets"
                value={ex.sets}
                onChange={(e) => updateExercise(ex.id, 'sets', e.target.value)}
              />
              <input
                type="number"
                placeholder="Reps"
                value={ex.reps}
                onChange={(e) => updateExercise(ex.id, 'reps', e.target.value)}
              />
              <input
                type="number"
                placeholder="Weight (kg)"
                value={ex.weight}
                onChange={(e) => updateExercise(ex.id, 'weight', e.target.value)}
              />
            </div>
          </div>
        ))}

        <button className="add-btn" onClick={addExercise}>
          + Add exercise
        </button>

        <button className="save-btn" onClick={saveWorkout}>
          Save workout
        </button>

        {saved && (
          <div className="saved-feedback">✓ Workout saved!</div>
        )}
      </div>
    </div>
  );
}

/* ---------- Screen 2: Exercises ---------- */

const EXERCISES = [
  { id: 1, name: 'Bench press', group: 'Chest' },
  { id: 2, name: 'Squat', group: 'Legs' },
  { id: 3, name: 'Deadlift', group: 'Back' },
  { id: 4, name: 'Shoulder press', group: 'Shoulders' },
  { id: 5, name: 'Bicep curl', group: 'Arms' },
];

const MUSCLE_GROUPS = ['All', 'Chest', 'Legs', 'Back', 'Shoulders', 'Arms'];

function ExercisesScreen() {
  const [search, setSearch] = useState('');
  const [muscleGroup, setMuscleGroup] = useState('All');

  const filtered = EXERCISES.filter((ex) => {
    const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase());
    const matchesGroup = muscleGroup === 'All' || ex.group === muscleGroup;
    return matchesSearch && matchesGroup;
  });

  return (
    <div className="screen">
      <ScreenHeader title="Exercises" />

      <div className="screen-body">
        <div className="search-wrapper">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            className="search-input"
            type="text"
            placeholder="Search exercises..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          className="dropdown"
          value={muscleGroup}
          onChange={(e) => setMuscleGroup(e.target.value)}
        >
          {MUSCLE_GROUPS.map((g) => (
            <option key={g} value={g}>
              Muscle group: {g}
            </option>
          ))}
        </select>

        <div className="exercise-list">
          {filtered.length === 0 && (
            <p className="empty-state">No exercises match your filters.</p>
          )}
          {filtered.map((ex) => (
            <div className="exercise-row" key={ex.id}>
              <div>
                <p className="exercise-name">{ex.name}</p>
                <p className="exercise-group">{ex.group}</p>
              </div>
              <svg className="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Screen 3: Progress ---------- */

const PROGRESS_DATA = [
  { date: 'Jan 1', weight: 50 },
  { date: 'Jan 15', weight: 55 },
  { date: 'Feb 1', weight: 60 },
  { date: 'Feb 15', weight: 65 },
  { date: 'Mar 1', weight: 72 },
  { date: 'Mar 15', weight: 80 },
];

function ProgressScreen() {
  const [selectedExercise, setSelectedExercise] = useState('Bench press');

  // Chart dimensions
  const W = 320;
  const H = 180;
  const PAD = 36;
  const chartW = W - PAD * 2;
  const chartH = H - PAD * 1.2;
  const maxWeight = 90;
  const minWeight = 40;

  const points = PROGRESS_DATA.map((d, i) => {
    const x = PAD + (i / (PROGRESS_DATA.length - 1)) * chartW;
    const y = PAD + (1 - (d.weight - minWeight) / (maxWeight - minWeight)) * chartH;
    return { ...d, x, y };
  });

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  // Grid lines
  const gridLines = [40, 60, 80].map((w) => {
    const y = PAD + (1 - (w - minWeight) / (maxWeight - minWeight)) * chartH;
    return (
      <g key={w}>
        <line x1={PAD} y1={y} x2={W - PAD} y2={y} stroke="#2a2a2e" strokeWidth="1" />
        <text x={PAD - 6} y={y + 4} textAnchor="end" fill="#666" fontSize="9">
          {w}
        </text>
      </g>
    );
  });

  return (
    <div className="screen">
      <ScreenHeader title="Progress" />

      <div className="screen-body">
        <select
          className="dropdown"
          value={selectedExercise}
          onChange={(e) => setSelectedExercise(e.target.value)}
        >
          <option value="Bench press">Choose exercise: Bench press</option>
          <option value="Squat">Choose exercise: Squat</option>
          <option value="Deadlift">Choose exercise: Deadlift</option>
        </select>

        <div className="chart-card">
          <svg viewBox={`0 0 ${W} ${H}`} className="line-chart">
            {gridLines}
            <path d={pathD} fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            {points.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="4" fill="#22c55e" stroke="#1c1c1f" strokeWidth="2" />
            ))}
            {points.map((p, i) => (
              <text key={`lbl-${i}`} x={p.x} y={H - 8} textAnchor="middle" fill="#666" fontSize="8">
                {p.date}
              </text>
            ))}
          </svg>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <p className="stat-label">Best</p>
            <p className="stat-value">80 kg</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">Total workouts</p>
            <p className="stat-value">12</p>
          </div>
          <div className="stat-card">
            <p className="stat-label">This week</p>
            <p className="stat-value">3</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Main App ---------- */

export default function App() {
  // Each screen has its own independent navigation state
  const [logTab, setLogTab] = useState('log');
  const [exTab, setExTab] = useState('log');
  const [progTab, setProgTab] = useState('log');

  // Actually we want each phone to show its own screen but the nav should switch content.
  // To meet the requirement "each phone screen must have its own independent bottom navigation bar"
  // and "make navigation buttons functional" — we'll render three phone frames.
  // Each frame shows its designated screen, but the nav within that frame can switch
  // which screen is displayed inside *that frame*.

  return (
    <div className="app-container">
      <div className="phones-row">
        {/* Phone 1 — defaults to Log */}
        <PhoneFrame>
          <PhoneContent initialScreen="log" />
        </PhoneFrame>

        {/* Phone 2 — defaults to Exercises */}
        <PhoneFrame>
          <PhoneContent initialScreen="exercises" />
        </PhoneFrame>

        {/* Phone 3 — defaults to Progress */}
        <PhoneFrame>
          <PhoneContent initialScreen="progress" />
        </PhoneFrame>
      </div>
    </div>
  );
}

// A phone frame wrapper
function PhoneFrame({ children }) {
  return <div className="phone-frame">{children}</div>;
}

// Each phone manages its own screen state independently
function PhoneContent({ initialScreen }) {
  const [activeTab, setActiveTab] = useState(initialScreen);

  const renderScreen = () => {
    switch (activeTab) {
      case 'log':
        return <LogWorkoutScreen />;
      case 'exercises':
        return <ExercisesScreen />;
      case 'progress':
        return <ProgressScreen />;
      default:
        return <LogWorkoutScreen />;
    }
  };

  return (
    <div className="phone-inner">
      {renderScreen()}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}