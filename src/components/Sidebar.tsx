"use client";

import { useEffect, useState } from "react";
import PomodoroTimer from "./PomodoroTimer";
import { FocusStats } from "@/types";

interface SidebarProps {
  stats: FocusStats;
  onSessionComplete: (durationSeconds: number) => void;
}

const QUOTES = [
  "Discipline today, freedom tomorrow.",
  "Focus on being productive instead of busy.",
  "The secret of your future is hidden in your daily routine.",
  "Do something today that your future self will thank you for.",
  "Little by little, a little becomes a lot."
];

export default function Sidebar({ stats, onSessionComplete }: SidebarProps) {
  const [quote, setQuote] = useState(QUOTES[0]);

  useEffect(() => {
    // Pick a random quote on mount
    const randomQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    setQuote(randomQuote);
  }, []);

  const formatHoursMinutes = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    if (hours === 0) return `${minutes}m`;
    return `${hours}h ${minutes}m`;
  };

  return (
    <aside className="flex flex-col gap-8">
      <PomodoroTimer onSessionComplete={onSessionComplete} />

      <div className="notebook-paper sketch-border p-6">
        <h3 className="text-xl font-bold handwritten mb-4 text-slate-800 marker-highlight inline-block">
          Focus Stats
        </h3>
        
        <div className="space-y-4 mt-2">
          <div>
            <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Today's Focus Time</p>
            <p className="text-3xl font-bold handwritten pen-blue">
              {formatHoursMinutes(stats.todayFocusTimeSeconds)}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Sessions Completed</p>
            <p className="text-3xl font-bold handwritten pen-green">
              {stats.sessionsCompleted}
            </p>
          </div>
          
          <div>
            <p className="text-sm text-slate-500 font-medium uppercase tracking-wider mb-1">Next Break</p>
            <p className="text-3xl font-bold handwritten pen-orange">
              5 Minutes
            </p>
          </div>
        </div>
      </div>

      <div className="sticky-note p-6 sketch-border relative mt-4">
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-red-400 rounded-full opacity-80 shadow-md"></div>
        <h4 className="text-lg font-bold handwritten text-slate-800 mb-2">
          Focus of the Day
        </h4>
        <p className="text-xl handwritten text-slate-700 italic">
          "{quote}"
        </p>
      </div>
    </aside>
  );
}
