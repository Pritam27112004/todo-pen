import { motion } from "framer-motion";
import { Check, X, Clock } from "lucide-react";
import { Task } from "@/types";

interface TaskCardProps {
  task: Task;
  onUpdate: (task: Task) => void;
  onDelete: (id: string) => void;
}

export default function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ scale: 1.01 }}
      className={`notebook-paper sketch-border p-4 mb-4 transition-all ${
        task.completed ? "opacity-75" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onUpdate({ ...task, completed: !task.completed })}
          className={`mt-1 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${
            task.completed
              ? "bg-green-500 border-green-600 text-white"
              : "border-slate-400 hover:border-blue-500"
          }`}
        >
          {task.completed && <Check size={16} strokeWidth={3} />}
        </button>
        
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3
              className={`text-xl font-medium handwritten ${
                task.completed ? "line-through text-slate-500" : "pen-blue"
              }`}
            >
              {task.title}
            </h3>
            
            <button
              onClick={() => onDelete(task.id)}
              className="text-slate-400 hover:text-red-500 transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          {task.timeSlot && (
            <div className="flex items-center text-sm text-slate-500 mt-1 mb-2 handwritten">
              <Clock size={14} className="mr-1" />
              {task.timeSlot}
            </div>
          )}
          
          <div className="mt-3">
            <label className="text-sm font-semibold handwritten text-orange-600 block mb-1">
              What I Learned:
            </label>
            <textarea
              value={task.learningNote}
              onChange={(e) =>
                onUpdate({ ...task, learningNote: e.target.value })
              }
              placeholder="Jot down insights here..."
              className="w-full bg-transparent border-none resize-none focus:outline-none focus:ring-0 handwritten text-slate-700 min-h-[60px]"
              rows={2}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
