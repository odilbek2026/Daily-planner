'use client';

import React, { useState } from 'react';
import { Task, TaskStatus } from '@/types';
import TaskCard from './TaskCard';
import { Plus, ListTodo, Flame, CheckCircle2 } from 'lucide-react';

interface KanbanBoardProps {
  tasks: Task[];
  onTaskStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onDeleteTask: (taskId: string) => void;
  onEditTask: (task: Task) => void;
  onToggleSubtask: (taskId: string, subtaskId: string) => void;
  onOpenCreateModal: (status?: TaskStatus) => void;
}

export default function KanbanBoard({
  tasks,
  onTaskStatusChange,
  onDeleteTask,
  onEditTask,
  onToggleSubtask,
  onOpenCreateModal,
}: KanbanBoardProps) {
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [activeOverColumn, setActiveOverColumn] = useState<TaskStatus | null>(null);

  const columns: { id: TaskStatus; title: string; icon: React.ReactNode; color: string }[] = [
    {
      id: 'todo',
      title: 'Bajarilmagan (Rejalar)',
      icon: <ListTodo size={18} style={{ color: 'var(--todo-color)' }} />,
      color: 'var(--todo-color)',
    },
    {
      id: 'in_progress',
      title: 'Processda (Jarayonda)',
      icon: <Flame size={18} style={{ color: 'var(--progress-color)' }} className="streak-pulse" />,
      color: 'var(--progress-color)',
    },
    {
      id: 'completed',
      title: 'Bajarildi (Muvaffaqiyatli)',
      icon: <CheckCircle2 size={18} style={{ color: 'var(--completed-color)' }} />,
      color: 'var(--completed-color)',
    },
  ];

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.setData('text/plain', taskId);
    // Visual effect: make card semi-transparent when dragged
    const target = e.currentTarget as HTMLElement;
    setTimeout(() => {
      target.classList.add('dragging');
    }, 0);
  };

  const handleDragEnd = (e: React.DragEvent) => {
    const target = e.currentTarget as HTMLElement;
    target.classList.remove('dragging');
    setDraggedTaskId(null);
    setActiveOverColumn(null);
  };

  const handleDragOver = (e: React.DragEvent, columnId: TaskStatus) => {
    e.preventDefault();
    if (activeOverColumn !== columnId) {
      setActiveOverColumn(columnId);
    }
  };

  const handleDragLeave = () => {
    setActiveOverColumn(null);
  };

  const handleDrop = (e: React.DragEvent, columnId: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (taskId) {
      onTaskStatusChange(taskId, columnId);
    }
    setActiveOverColumn(null);
    setDraggedTaskId(null);
  };

  return (
    <div className="kanban-grid">
      {columns.map((column) => {
        const columnTasks = tasks.filter((t) => t.status === column.id);

        return (
          <div
            key={column.id}
            className={`glass-panel kanban-column ${activeOverColumn === column.id ? 'drag-over' : ''}`}
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column.id)}
            style={{
              borderTop: `3px solid ${column.color}`,
            }}
          >
            <div className="column-header">
              <div className="column-title">
                {column.icon}
                <span>{column.title}</span>
                <span className="task-count">{columnTasks.length}</span>
              </div>
              <button
                className="task-action-btn"
                onClick={() => onOpenCreateModal(column.id)}
                title="Yangi reja qoʻshish"
                aria-label="Yangi reja qoʻshish"
              >
                <Plus size={18} />
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                flexGrow: 1,
                minHeight: '400px',
              }}
            >
              {columnTasks.length === 0 ? (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '200px',
                    color: 'var(--text-muted)',
                    fontSize: '0.85rem',
                    border: '1px dashed var(--glass-border)',
                    borderRadius: 'var(--radius-sm)',
                    textAlign: 'center',
                    padding: '1rem',
                  }}
                >
                  <p>Hozircha vazifalar yoʻq</p>
                  <p style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                    Yangi vazifa qoʻshing yoki boshqasini bu yerga sudrang
                  </p>
                </div>
              ) : (
                columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                    onDelete={onDeleteTask}
                    onEdit={onEditTask}
                    onToggleSubtask={onToggleSubtask}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
