import { format } from "date-fns";

export default function Header() {
  const today = new Date();
  
  return (
    <header className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex flex-col items-center md:items-start">
        <h1 className="text-4xl md:text-5xl font-bold handwritten text-slate-800 tracking-wide">
          TodoPen ✏️
        </h1>
        <p className="text-lg font-medium text-slate-500 mt-1 handwritten pen-blue">
          {format(today, "MMMM d, yyyy")}
        </p>
      </div>
      
      <div className="flex items-center text-center">
        <p className="text-xl handwritten pen-purple italic bg-white/50 px-4 py-2 rounded-lg sketch-border">
          "Small steps every day lead to big results."
        </p>
      </div>
    </header>
  );
}
