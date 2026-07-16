'use client';

import React, { useState, useEffect } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { Task, TaskStatus, TaskPriority, TaskCategory, UserState } from '@/types';
import KanbanBoard from '@/components/KanbanBoard';
import AnalyticsDashboard from '@/components/AnalyticsDashboard';
import GamificationPanel from '@/components/GamificationPanel';
import MotivationalCoach from '@/components/MotivationalCoach';
import TaskModal from '@/components/TaskModal';
import { LayoutDashboard, BarChart3, BrainCircuit, Settings, Flame, Trophy, Award, Palette, CheckSquare } from 'lucide-react';
import confetti from 'canvas-confetti';

// -------------------------------------------------------------
// Helper: Generate Relative Dates
// -------------------------------------------------------------
const getRelativeDateStr = (offsetDays: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - offsetDays);
  return d.toISOString().split('T')[0];
};

// -------------------------------------------------------------
// Default Mock Data
// -------------------------------------------------------------
const defaultTasks: Task[] = [
  {
    id: 'task_1',
    title: 'Daily Planner loyihasini rejalashtirish',
    description: 'Loyihaning toʻliq arxitekturasini chizish va sahifalar dizayn tizimini belgilash.',
    status: 'completed',
    priority: 'high',
    category: 'work',
    dueDate: getRelativeDateStr(0),
    dueTime: '10:00',
    subTasks: [
      { id: 'sub_1_1', title: 'Loyiha tahlili', completed: true },
      { id: 'sub_1_2', title: 'Dizayn tizimi (CSS variables)', completed: true },
    ],
    xpReward: 80,
  },
  {
    id: 'task_2',
    title: 'Silliq sudrash mexanizmini ulash (Drag-and-Drop)',
    description: 'HTML5 Drag and Drop API yordamida ishonchli Kanban yaratish.',
    status: 'in_progress',
    priority: 'medium',
    category: 'work',
    dueDate: getRelativeDateStr(0),
    dueTime: '14:30',
    subTasks: [
      { id: 'sub_2_1', title: 'Drag eventlarni boshqarish', completed: true },
      { id: 'sub_2_2', title: 'Sudrash vaqtidagi animatsiyalar', completed: false },
    ],
    xpReward: 60,
  },
  {
    id: 'task_3',
    title: 'Mahsuldorlik hisobotlarini chizish',
    description: 'SVG yordamida haftalik mahsuldorlik egri chizigʻini yaratish va unga gradient ulash.',
    status: 'todo',
    priority: 'high',
    category: 'learning',
    dueDate: getRelativeDateStr(0),
    dueTime: '18:00',
    subTasks: [
      { id: 'sub_3_1', title: 'Haftalik hisobot hisobi', completed: false },
      { id: 'sub_3_2', title: 'SVG egri chiziq yasash', completed: false },
    ],
    xpReward: 70,
  },
  {
    id: 'task_4',
    title: 'Sport zaliga borish va yugurish',
    description: 'Salomatlik uchun kunlik 5km kardio mashgʻulotlari.',
    status: 'todo',
    priority: 'low',
    category: 'health',
    dueDate: getRelativeDateStr(0),
    dueTime: '20:00',
    subTasks: [],
    xpReward: 40,
  },
  {
    id: 'task_5',
    title: 'Kitob oʻqish va notlar yozish',
    description: 'Mahsuldorlik haqida "Atom Odatlar" kitobidan 20 bet oʻqish.',
    status: 'completed',
    priority: 'medium',
    category: 'learning',
    dueDate: getRelativeDateStr(1),
    dueTime: '21:00',
    subTasks: [],
    xpReward: 50,
  },
  {
    id: 'task_6',
    title: 'Moliyaviy byudjet tahlili',
    description: 'Oylik daromad va xarajatlarni hisob-kitob qilish.',
    status: 'completed',
    priority: 'low',
    category: 'finance',
    dueDate: getRelativeDateStr(2),
    dueTime: '12:00',
    subTasks: [],
    xpReward: 30,
  },
];

const defaultUserState: UserState = {
  username: 'Mahsuldor Rejachi',
  level: 2,
  xp: 40,
  xpNeeded: 100,
  streak: 3,
  lastActiveDate: getRelativeDateStr(1),
  completedTasksCount: 8,
  totalXpEarned: 240,
  badges: ['first_task'],
  history: [
    { date: getRelativeDateStr(6), tasksCompleted: 1, xpEarned: 40 },
    { date: getRelativeDateStr(5), tasksCompleted: 2, xpEarned: 70 },
    { date: getRelativeDateStr(4), tasksCompleted: 0, xpEarned: 0 },
    { date: getRelativeDateStr(3), tasksCompleted: 2, xpEarned: 50 },
    { date: getRelativeDateStr(2), tasksCompleted: 1, xpEarned: 30 },
    { date: getRelativeDateStr(1), tasksCompleted: 1, xpEarned: 50 },
  ],
};

// -------------------------------------------------------------
// Web Audio API Synthesizer (Bulletproof Sounds)
// -------------------------------------------------------------
const playCompletionSound = () => {
  if (typeof window === 'undefined') return;
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    // Quick success high pitch beep chime
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
    
    setTimeout(() => {
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(659.25, ctx.currentTime); // E5
      gain2.gain.setValueAtTime(0.08, ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.22);
      osc2.start();
      osc2.stop(ctx.currentTime + 0.22);
    }, 80);
  } catch (e) {
    console.warn('Audio feedback failed to play:', e);
  }
};

const playLevelUpSound = () => {
  if (typeof window === 'undefined') return;
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25]; // C4, E4, G4, C5, E5 arpeggio
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.08);
      gain.gain.setValueAtTime(0.12, ctx.currentTime + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.08 + 0.25);
      osc.start(ctx.currentTime + index * 0.08);
      osc.stop(ctx.currentTime + index * 0.08 + 0.25);
    });
  } catch (e) {
    console.warn('Audio feedback failed to play:', e);
  }
};

// -------------------------------------------------------------
// MAIN PAGE COMPONENT
// -------------------------------------------------------------
export default function DailyPlanner() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('aura_tasks_list', defaultTasks);
  const [userState, setUserState] = useLocalStorage<UserState>('aura_user_state', defaultUserState);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'analytics' | 'coach' | 'settings'>('dashboard');
  const [theme, setTheme] = useLocalStorage<'cyberpunk' | 'obsidian' | 'emerald' | 'sunset'>('aura_active_theme', 'obsidian');

  // Modal control
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [modalDefaultStatus, setModalDefaultStatus] = useState<TaskStatus>('todo');

  // Set Theme HTML attribute on change
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // -------------------------------------------------------------
  // XP, Streak, Leveling, and Badge Logic
  // -------------------------------------------------------------
  const handleTaskStatusChange = (taskId: string, newStatus: TaskStatus) => {
    const todayStr = new Date().toISOString().split('T')[0];
    let xpDiff = 0;
    let completedDiff = 0;
    let highPriorityCompleted = false;

    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        if (task.status !== 'completed' && newStatus === 'completed') {
          // Completed task!
          xpDiff = task.xpReward;
          completedDiff = 1;
          if (task.priority === 'high') {
            highPriorityCompleted = true;
          }
          
          // Celebratory effects
          setTimeout(() => {
            playCompletionSound();
            confetti({
              particleCount: 80,
              spread: 60,
              origin: { y: 0.75 },
              colors: ['#10b981', '#059669', '#3b82f6', '#ec4899'],
            });
          }, 50);
        } else if (task.status === 'completed' && newStatus !== 'completed') {
          // Uncompleted task!
          xpDiff = -task.xpReward;
          completedDiff = -1;
        }
        return { ...task, status: newStatus };
      }
      return task;
    });

    setTasks(updatedTasks);

    if (xpDiff !== 0 || completedDiff !== 0) {
      setUserState((prev) => {
        // Calculate new XP
        let newXp = prev.xp + xpDiff;
        let newLevel = prev.level;
        let newXpNeeded = prev.xpNeeded;
        let leveledUp = false;

        // Level Up calculation
        if (newXp >= newXpNeeded) {
          while (newXp >= newXpNeeded) {
            newXp -= newXpNeeded;
            newLevel += 1;
            newXpNeeded = Math.round(newXpNeeded * 1.3);
          }
          leveledUp = true;
        } else if (newXp < 0) {
          newXp = 0; // Cap at 0
        }

        if (leveledUp) {
          setTimeout(() => {
            playLevelUpSound();
            confetti({
              particleCount: 150,
              spread: 80,
              origin: { y: 0.5 },
              colors: ['#ffd700', '#f97316', '#10b981', '#ec4899', '#00f0ff'],
            });
          }, 200);
        }

        // Streak check
        let newStreak = prev.streak;
        let newLastActiveDate = prev.lastActiveDate;

        if (completedDiff > 0) {
          const yesterdayStr = getRelativeDateStr(1);
          if (!newLastActiveDate) {
            newStreak = 1;
            newLastActiveDate = todayStr;
          } else if (newLastActiveDate === yesterdayStr) {
            newStreak += 1;
            newLastActiveDate = todayStr;
          } else if (newLastActiveDate !== todayStr) {
            // Streak broken, reset to 1
            newStreak = 1;
            newLastActiveDate = todayStr;
          }
        }

        // History entry update
        const updatedHistory = [...(prev.history || [])];
        const todayEntryIndex = updatedHistory.findIndex((h) => h.date === todayStr);

        if (todayEntryIndex >= 0) {
          updatedHistory[todayEntryIndex] = {
            ...updatedHistory[todayEntryIndex],
            tasksCompleted: Math.max(0, updatedHistory[todayEntryIndex].tasksCompleted + completedDiff),
            xpEarned: Math.max(0, updatedHistory[todayEntryIndex].xpEarned + xpDiff),
          };
        } else {
          updatedHistory.push({
            date: todayStr,
            tasksCompleted: Math.max(0, completedDiff),
            xpEarned: Math.max(0, xpDiff),
          });
        }

        // Badges check
        const newBadges = [...(prev.badges || [])];
        const newCompletedTasksCount = Math.max(0, prev.completedTasksCount + completedDiff);
        const newTotalXp = Math.max(0, prev.totalXpEarned + xpDiff);

        const checkBadge = (id: string, condition: boolean) => {
          if (condition && !newBadges.includes(id)) {
            newBadges.push(id);
            // Extra badge confetti
            setTimeout(() => {
              confetti({
                particleCount: 100,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
              });
              confetti({
                particleCount: 100,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
              });
            }, 500);
          }
        };

        checkBadge('first_task', newCompletedTasksCount >= 1);
        checkBadge('high_priority', highPriorityCompleted);
        checkBadge('streak_3', newStreak >= 3);
        checkBadge('streak_7', newStreak >= 7);
        checkBadge('xp_500', newTotalXp >= 500);
        
        // Perfect day check (All today's tasks completed, at least 2 tasks today)
        const todayTasksList = updatedTasks.filter((t) => t.dueDate === todayStr);
        const todayCompletedList = todayTasksList.filter((t) => t.status === 'completed');
        const isPerfectDay = todayTasksList.length >= 2 && todayTasksList.length === todayCompletedList.length;
        checkBadge('perfect_day', isPerfectDay);

        return {
          ...prev,
          level: newLevel,
          xp: newXp,
          xpNeeded: newXpNeeded,
          streak: newStreak,
          lastActiveDate: newLastActiveDate,
          completedTasksCount: newCompletedTasksCount,
          totalXpEarned: newTotalXp,
          badges: newBadges,
          history: updatedHistory,
        };
      });
    }
  };

  // -------------------------------------------------------------
  // Task Operations: CRUD
  // -------------------------------------------------------------
  const handleDeleteTask = (taskId: string) => {
    const taskToDelete = tasks.find((t) => t.id === taskId);
    setTasks(tasks.filter((t) => t.id !== taskId));

    if (taskToDelete && taskToDelete.status === 'completed') {
      // Deduct XP and count if completed task is deleted
      const todayStr = new Date().toISOString().split('T')[0];
      setUserState((prev) => {
        const newXp = Math.max(0, prev.xp - taskToDelete.xpReward);
        const newCompletedTasksCount = Math.max(0, prev.completedTasksCount - 1);
        const newTotalXp = Math.max(0, prev.totalXpEarned - taskToDelete.xpReward);

        const updatedHistory = [...(prev.history || [])];
        const todayEntryIndex = updatedHistory.findIndex((h) => h.date === todayStr);
        if (todayEntryIndex >= 0) {
          updatedHistory[todayEntryIndex] = {
            ...updatedHistory[todayEntryIndex],
            tasksCompleted: Math.max(0, updatedHistory[todayEntryIndex].tasksCompleted - 1),
            xpEarned: Math.max(0, updatedHistory[todayEntryIndex].xpEarned - taskToDelete.xpReward),
          };
        }

        return {
          ...prev,
          xp: newXp,
          completedTasksCount: newCompletedTasksCount,
          totalXpEarned: newTotalXp,
          history: updatedHistory,
        };
      });
    }
  };

  const handleToggleSubtask = (taskId: string, subtaskId: string) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) {
        const updatedSubtasks = task.subTasks.map((sub) => {
          if (sub.id === subtaskId) {
            return { ...sub, completed: !sub.completed };
          }
          return sub;
        });

        // Calculate if all subtasks are complete. If they all become completed, do we move task to completed?
        // Let's leave that to the user via drag-and-drop to keep full status control, but we update the subtask array.
        return { ...task, subTasks: updatedSubtasks };
      }
      return task;
    });
    setTasks(updatedTasks);
  };

  const handleOpenCreateModal = (status?: TaskStatus) => {
    setTaskToEdit(null);
    setModalDefaultStatus(status || 'todo');
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task: Task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = (taskData: Omit<Task, 'id' | 'xpReward'> & { id?: string }) => {
    // XP Calculation based on priority and subtasks count
    const priorityXp = { high: 70, medium: 50, low: 30 };
    const subtaskBonus = taskData.subTasks.length * 10;
    const computedXp = priorityXp[taskData.priority] + subtaskBonus;

    if (taskData.id) {
      // Edit mode
      const updatedTasks = tasks.map((task) => {
        if (task.id === taskData.id) {
          // If task status changes, we route it through our standard status changer to ensure proper XP/streak evaluation!
          const statusChanged = task.status !== taskData.status;
          const updated = {
            ...task,
            title: taskData.title,
            description: taskData.description,
            priority: taskData.priority,
            category: taskData.category,
            dueDate: taskData.dueDate,
            dueTime: taskData.dueTime,
            subTasks: taskData.subTasks,
            xpReward: computedXp,
          };
          
          if (statusChanged) {
            // Delay status change briefly so the modal closes cleanly
            setTimeout(() => {
              handleTaskStatusChange(task.id, taskData.status);
            }, 50);
          }
          
          return updated;
        }
        return task;
      });
      setTasks(updatedTasks);
    } else {
      // Create mode
      const newTask: Task = {
        id: `task_${Date.now()}`,
        title: taskData.title,
        description: taskData.description,
        status: taskData.status,
        priority: taskData.priority,
        category: taskData.category,
        dueDate: taskData.dueDate,
        dueTime: taskData.dueTime,
        subTasks: taskData.subTasks,
        xpReward: computedXp,
      };

      setTasks([...tasks, newTask]);

      // If created as completed, trigger completion logic
      if (newTask.status === 'completed') {
        setTimeout(() => {
          handleTaskStatusChange(newTask.id, 'completed');
        }, 100);
      }
    }
    setIsModalOpen(false);
  };

  return (
    <div className="app-container">
      {/* -------------------------------------------------------------
          SIDEBAR NAVIGATION
          ------------------------------------------------------------- */}
      <aside className="sidebar">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="sidebar-logo">
            <Trophy style={{ color: 'var(--accent-primary)' }} size={26} className="streak-pulse" />
            <span className="gradient-text">AuraPlanner</span>
          </div>

          <nav className="sidebar-nav">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            >
              <LayoutDashboard size={20} />
              <span>Planner Board</span>
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
            >
              <BarChart3 size={20} />
              <span>Tahlillar</span>
            </button>
            <button
              onClick={() => setActiveTab('coach')}
              className={`nav-item ${activeTab === 'coach' ? 'active' : ''}`}
            >
              <BrainCircuit size={20} />
              <span>AI Coach</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            >
              <Settings size={20} />
              <span>Sozlamalar</span>
            </button>
          </nav>
        </div>

        {/* User Mini status at bottom */}
        <div className="glass-panel sidebar-profile">
          <div className="sidebar-profile-avatar">
            {userState.username ? userState.username[0].toUpperCase() : 'U'}
          </div>
          <div className="sidebar-profile-info">
            <span className="sidebar-profile-name">{userState.username}</span>
            <span className="sidebar-profile-level">
              Level {userState.level} • {userState.xp} XP
            </span>
          </div>
        </div>
      </aside>

      {/* -------------------------------------------------------------
          MAIN CONTENT AREA
          ------------------------------------------------------------- */}
      <main className="main-content">
        {/* Header Section */}
        <header className="header">
          <div>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--text-muted)', fontWeight: 700 }}>
              {activeTab === 'dashboard' ? 'Daily Planner' : activeTab === 'analytics' ? 'Hisobotlar' : activeTab === 'coach' ? 'AI Coach' : 'Sozlamalar'}
            </span>
            <h1 style={{ fontSize: '1.85rem', fontWeight: 800, fontFamily: 'var(--font-title)' }}>
              {activeTab === 'dashboard'
                ? 'Kreativ Rejalar Taxtasi'
                : activeTab === 'analytics'
                ? 'Mahsuldorlik Hisobotlari'
                : activeTab === 'coach'
                ? 'AI Murabbiy Tahlili'
                : 'Ilova Sozlamalari'}
            </h1>
          </div>

          {/* Quick Stats Widget */}
          <div className="header-actions">
            <div
              className="glass-panel"
              style={{
                padding: '0.5rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.88rem',
                fontWeight: 700,
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <Flame size={16} style={{ color: '#f97316' }} className="streak-pulse" />
              <span>{userState.streak} kun</span>
            </div>

            <div
              className="glass-panel"
              style={{
                padding: '0.5rem 1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.88rem',
                fontWeight: 700,
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <Award size={16} style={{ color: 'var(--accent-primary)' }} />
              <span>Lvl {userState.level}</span>
            </div>

            {/* Quick Create Button */}
            {activeTab === 'dashboard' && (
              <button className="btn btn-primary" onClick={() => handleOpenCreateModal('todo')}>
                Reja qoʻshish
              </button>
            )}
          </div>
        </header>

        {/* -------------------------------------------------------------
            TAB CONTENT RENDERING
            ------------------------------------------------------------- */}

        {/* TAB 1: DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="dashboard-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <KanbanBoard
                tasks={tasks}
                onTaskStatusChange={handleTaskStatusChange}
                onDeleteTask={handleDeleteTask}
                onEditTask={handleOpenEditModal}
                onToggleSubtask={handleToggleSubtask}
                onOpenCreateModal={handleOpenCreateModal}
              />
            </div>

            {/* Side Widgets */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <GamificationPanel userState={userState} />
              <MotivationalCoach tasks={tasks} userState={userState} />
            </div>
          </div>
        )}

        {/* TAB 2: ANALYTICS */}
        {activeTab === 'analytics' && <AnalyticsDashboard tasks={tasks} userState={userState} />}

        {/* TAB 3: AI COACH */}
        {activeTab === 'coach' && (
          <div style={{ maxWidth: '800px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <MotivationalCoach tasks={tasks} userState={userState} />
            
            <div className="glass-panel analytics-card">
              <h3 className="column-title">
                <Trophy size={18} style={{ color: 'var(--accent-primary)' }} />
                AI Murabbiyning Haftalik Tavsiyalari
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem', fontSize: '0.92rem', lineHeight: '1.6' }}>
                <p>
                  Sizning haftalik tahlillaringizga koʻra, faolligingiz juda yaxshi darajada. Rejalaringizni muvaffaqiyatli yakunlayotganingiz sizda doimiy odat shakllanayotganidan dalolat beradi.
                </p>
                <div style={{ borderLeft: '3px solid var(--accent-primary)', paddingLeft: '1rem', color: 'var(--text-secondary)' }}>
                  <strong>Strategik Maslahat:</strong> Ish (Work) kategoriyasidagi vazifalarni ertalab soat 10:00 gacha, yaʼni kun boshida bajarishga harakat qiling. Bu miyangizning eng yuqori diqqat qilish nuqtasidan samarali foydalanishga yordam beradi.
                </div>
                <p>
                  Siz oʻtgan 7 kun ichida jami <strong>{userState.totalXpEarned} XP</strong> va <strong>{userState.completedTasksCount} ta vazifani</strong> yakunladingiz. Bu jamoamizdagi oʻrtacha koʻrsatkichdan 23% yuqoriroq! Olovni yoqishda davom eting!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: SETTINGS */}
        {activeTab === 'settings' && (
          <div className="glass-panel analytics-card" style={{ maxWidth: '700px', margin: '0 auto', width: '100%' }}>
            <h3 className="column-title">
              <Settings size={18} style={{ color: 'var(--accent-primary)' }} />
              Ilova Sozlamalari
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1rem' }}>
              <div className="form-group">
                <label htmlFor="settings-name">Foydalanuvchi ismi</label>
                <input
                  type="text"
                  id="settings-name"
                  className="form-control"
                  value={userState.username}
                  onChange={(e) => setUserState((prev) => ({ ...prev, username: e.target.value }))}
                  placeholder="Ismingizni kiriting..."
                />
              </div>

              {/* Theme Picker */}
              <div className="form-group">
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Palette size={16} />
                  Mavzuni Tanlang (Premium Ranglar)
                </label>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                  {[
                    { id: 'obsidian', label: 'Obsidian Dark', color: '#10b981', bg: '#09090b' },
                    { id: 'cyberpunk', label: 'Cyberpunk Neon', color: '#ec4899', bg: '#0a051b' },
                    { id: 'emerald', label: 'Emerald Mint', color: '#047857', bg: '#f0fdf4' },
                    { id: 'sunset', label: 'Sunset Amber', color: '#f97316', bg: '#1c0a00' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id as any)}
                      style={{
                        padding: '0.75rem 1.25rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: t.bg,
                        color: t.id === 'emerald' ? '#064e3b' : '#ffffff',
                        border: theme === t.id ? `2px solid ${t.color}` : '2px solid transparent',
                        boxShadow: theme === t.id ? `0 0 10px ${t.color}40` : 'none',
                        cursor: 'pointer',
                        fontWeight: 600,
                        transition: 'var(--transition)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: t.color }} />
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--glass-border)',
                  paddingTop: '1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                }}
              >
                <span>AuraPlanner v1.0.0 • Google Deepmind Antigravity yordamida yaratildi</span>
                <button
                  className="btn btn-secondary"
                  style={{ fontSize: '0.75rem', padding: '0.4rem 0.8rem', color: 'var(--priority-high)' }}
                  onClick={() => {
                    if (confirm('Barcha maʼlumotlarni tozalash va default holatga qaytarishni xohlaysizmi?')) {
                      localStorage.clear();
                      window.location.reload();
                    }
                  }}
                >
                  Maʼlumotlarni tozalash
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* -------------------------------------------------------------
          TASK MODAL (CREATE / EDIT)
          ------------------------------------------------------------- */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        taskToEdit={taskToEdit}
        defaultStatus={modalDefaultStatus}
      />
    </div>
  );
}
