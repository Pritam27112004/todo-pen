"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { Task } from "@/types";
import TaskCard from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  setTasks: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
}

export default function TaskList({ tasks, setTasks }: TaskListProps) {
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: newTaskTitle.trim(),
      completed: false,
      learningNote: "",
    };

    setTasks((prev) => [newTask, ...prev]);
    setNewTaskTitle("");
  };

  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === updatedTask.id ? updatedTask : t))
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="w-full">
      <form onSubmit={handleAddTask} className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 bg-transparent border-b-2 border-slate-300 focus:border-blue-500 outline-none px-2 py-2 text-xl handwritten pen-blue placeholder:text-slate-400 transition-colors"
          />
          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl p-2 sketch-border transition-transform active:scale-95"
            aria-label="Add Task"
          >
            <Plus size={24} />
          </button>
        </div>
      </form>

      <div className="space-y-4">
        <AnimatePresence>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          ))}
        </AnimatePresence>
        
        {tasks.length === 0 && (
          <div className="text-center py-12 handwritten text-slate-400 text-xl">
            No tasks yet. Let's make today productive!
          </div>
        )}
      </div>
    </div>
  );
}
