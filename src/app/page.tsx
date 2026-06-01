"use client";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import Header from "@/components/Header";
import TaskList from "@/components/TaskList";
import Sidebar from "@/components/Sidebar";
import { Task, FocusStats } from "@/types";

export default function Home() {
  const [tasks, setTasks, isTasksLoaded] = useLocalStorage<Task[]>("todopen_tasks", []);
  const [stats, setStats, isStatsLoaded] = useLocalStorage<FocusStats>("todopen_stats", {
    todayFocusTimeSeconds: 0,
    sessionsCompleted: 0,
  });

  const handleSessionComplete = (durationSeconds: number) => {
    setStats((prev) => ({
      todayFocusTimeSeconds: prev.todayFocusTimeSeconds + durationSeconds,
      sessionsCompleted: prev.sessionsCompleted + 1,
    }));
  };

  // Prevent hydration mismatch by only rendering once client is loaded
  if (!isTasksLoaded || !isStatsLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center notebook-bg">
        <p className="text-2xl handwritten pen-blue animate-pulse">Loading your notebook...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen notebook-bg p-4 md:p-8 lg:p-12 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">
        <Header />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold handwritten marker-highlight inline-block text-slate-800">
                Today's Tasks
              </h2>
            </div>
            <TaskList tasks={tasks} setTasks={setTasks} />
          </div>
          
          <div className="lg:col-span-1">
            <Sidebar stats={stats} onSessionComplete={handleSessionComplete} />
          </div>
        </div>
      </div>
    </div>
  );
}
