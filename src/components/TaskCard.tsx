'use client';

import React from 'react';
import { Task, SubTask } from '@/types';
import { Calendar, Clock, Trash2, Edit3, CheckSquare, Award } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onDragStart: (e: React.DragEvent, taskId: string) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onDelete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
}

export default function TaskCard({
  task,
  onDragStart,
  onDragEnd,
  onDelete,
  onEdit,
  onToggleSubtask,
}: TaskCardProps) {
  const completedSubtasks = task.subTasks.filter((s) => s.completed).length;
  const totalSubtasks = task.subTasks.length;
  const progressPercent = totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

  const priorityColors = {
    high: { bg: 'var(--priority-high-bg)', text: 'var(--priority-high)', label: 'Yuqori' },
    medium: { bg: 'var(--priority-medium-bg)', text: 'var(--priority-medium)', label: 'Oʻrtacha' },
    low: { bg: 'var(--priority-low-bg)', text: 'var(--priority-low)', label: 'Quyi' },
  };

  const categoryLabels = {
    work: 'Ish',
    personal: 'Shaxsiy',
    health: 'Salomatlik',
    finance: 'Moliya',
    learning: 'Oʻrganish',
  };

  const categoryColors = {
    work: 'rgba(16, 185, 129, 0.1)',
    personal: 'rgba(59, 130, 246, 0.1)',
    health: 'rgba(236, 72, 153, 0.1)',
    finance: 'rgba(245, 158, 11, 0.1)',
    learning: 'rgba(139, 92, 246, 0.1)',
  };

  const handleDragStart = (e: React.DragEvent) => {
    onDragStart(e, task.id);
  };

  return (
    <div
      className="glass-panel task-card"
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      style={{
        borderLeft: `4px solid ${
          task.status === 'completed'
            ? 'var(--completed-color)'
            : task.status === 'in_progress'
            ? 'var(--progress-color)'
            : 'var(--todo-color)'
        }`,
      }}
    >
      <div className="task-card-header">
        <div className="task-tags">
          <span
            className="task-tag"
            style={{
              backgroundColor: priorityColors[task.priority].bg,
              color: priorityColors[task.priority].text,
            }}
          >
            {priorityColors[task.priority].label}
          </span>
          <span
            className="task-tag"
            style={{
              backgroundColor: categoryColors[task.category],
              color: 'var(--text-secondary)',
            }}
          >
            {categoryLabels[task.category]}
          </span>
        </div>

        <div className="task-actions">
          <button
            onClick={() => onEdit(task)}
            className="task-action-btn"
            title="Tahrirlash"
            aria-label="Tahrirlash"
          >
            <Edit3 size={14} />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="task-action-btn delete"
            title="Oʻchirish"
            aria-label="Oʻchirish"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <h4 className="task-card-title">{task.title}</h4>
      {task.description && <p className="task-card-description">{task.description}</p>}

      {totalSubtasks > 0 && (
        <div className="subtask-progress">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <CheckSquare size={12} />
              Kichik vazifalar: {completedSubtasks}/{totalSubtasks}
            </span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div className="subtask-bar">
            <div className="subtask-fill" style={{ width: `${progressPercent}%` }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', marginTop: '0.25rem' }}>
            {task.subTasks.map((sub) => (
              <label
                key={sub.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer',
                  fontSize: '0.78rem',
                  color: sub.completed ? 'var(--text-muted)' : 'var(--text-secondary)',
                  textDecoration: sub.completed ? 'line-through' : 'none',
                }}
              >
                <input
                  type="checkbox"
                  checked={sub.completed}
                  onChange={() => onToggleSubtask(task.id, sub.id)}
                  style={{
                    accentColor: 'var(--accent-primary)',
                    cursor: 'pointer',
                    width: '12px',
                    height: '12px',
                  }}
                />
                {sub.title}
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="task-card-footer">
        <div className="task-date">
          <Calendar size={12} />
          <span>{task.dueDate}</span>
          {task.dueTime && (
            <>
              <Clock size={12} style={{ marginLeft: '0.25rem' }} />
              <span>{task.dueTime}</span>
            </>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
          <Award size={12} />
          <span>+{task.xpReward} XP</span>
        </div>
      </div>
    </div>
  );
}
