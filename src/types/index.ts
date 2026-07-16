export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
}

export type TaskStatus = 'todo' | 'in_progress' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskCategory = 'work' | 'personal' | 'health' | 'finance' | 'learning';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  category: TaskCategory;
  dueDate: string; // YYYY-MM-DD
  dueTime?: string; // HH:MM
  subTasks: SubTask[];
  xpReward: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  conditionType: 'tasks_completed' | 'streak_reached' | 'xp_earned' | 'high_priority_completed' | 'early_bird';
  conditionValue: number;
}

export interface DailyHistoryEntry {
  date: string; // YYYY-MM-DD
  tasksCompleted: number;
  xpEarned: number;
}

export interface UserState {
  username: string;
  level: number;
  xp: number;
  xpNeeded: number;
  streak: number;
  lastActiveDate?: string; // YYYY-MM-DD
  completedTasksCount: number;
  totalXpEarned: number;
  badges: string[]; // unlocked achievement IDs
  history: DailyHistoryEntry[];
}
