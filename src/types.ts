export interface Task {
  id: string;
  title: string;
  completed: boolean;
  timeSlot?: string;
  learningNote: string;
}

export interface FocusStats {
  todayFocusTimeSeconds: number;
  sessionsCompleted: number;
}
