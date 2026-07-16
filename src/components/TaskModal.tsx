'use client';

import React, { useState, useEffect } from 'react';
import { Task, TaskStatus, TaskPriority, TaskCategory, SubTask } from '@/types';
import { X, Plus, Trash2 } from 'lucide-react';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (taskData: Omit<Task, 'id' | 'xpReward'> & { id?: string }) => void;
  taskToEdit?: Task | null;
  defaultStatus?: TaskStatus;
}

export default function TaskModal({
  isOpen,
  onClose,
  onSave,
  taskToEdit,
  defaultStatus = 'todo',
}: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [category, setCategory] = useState<TaskCategory>('work');
  
  // Default due date: Today in local time YYYY-MM-DD
  const getTodayString = () => {
    const today = new Date();
    const offset = today.getTimezoneOffset();
    const localDate = new Date(today.getTime() - offset * 60 * 1000);
    return localDate.toISOString().split('T')[0];
  };

  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [subTasks, setSubTasks] = useState<SubTask[]>([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
      setStatus(taskToEdit.status);
      setPriority(taskToEdit.priority);
      setCategory(taskToEdit.category);
      setDueDate(taskToEdit.dueDate);
      setDueTime(taskToEdit.dueTime || '');
      setSubTasks(taskToEdit.subTasks);
    } else {
      // Reset for creation
      setTitle('');
      setDescription('');
      setStatus(defaultStatus);
      setPriority('medium');
      setCategory('work');
      setDueDate(getTodayString());
      setDueTime('');
      setSubTasks([]);
    }
  }, [taskToEdit, defaultStatus, isOpen]);

  if (!isOpen) return null;

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;
    
    const newSub: SubTask = {
      id: `sub_${Date.now()}`,
      title: newSubtaskTitle.trim(),
      completed: false,
    };
    
    setSubTasks([...subTasks, newSub]);
    setNewSubtaskTitle('');
  };

  const handleRemoveSubtask = (subId: string) => {
    setSubTasks(subTasks.filter((s) => s.id !== subId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSave({
      id: taskToEdit?.id,
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      category,
      dueDate,
      dueTime: dueTime ? dueTime : undefined,
      subTasks,
    });
    
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="glass-panel modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>
            {taskToEdit ? 'Rejani Tahrirlash' : 'Yangi Reja Qoʻshish'}
          </h3>
          <button className="close-btn" onClick={onClose} aria-label="Yopish">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="form-group">
            <label htmlFor="task-title">Sarlavha *</label>
            <input
              type="text"
              id="task-title"
              className="form-control"
              placeholder="Reja nomini kiriting..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="task-desc">Batafsil ma’lumot</label>
            <textarea
              id="task-desc"
              className="form-control"
              placeholder="Batafsil maʼlumot..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="task-status">Holati</label>
              <select
                id="task-status"
                className="form-control"
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
              >
                <option value="todo">Bajarilmagan (Reja)</option>
                <option value="in_progress">Processda (Jarayonda)</option>
                <option value="completed">Bajarildi</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="task-priority">Ustuvorlik</label>
              <select
                id="task-priority"
                className="form-control"
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
              >
                <option value="low">Past</option>
                <option value="medium">Oʻrtacha</option>
                <option value="high">Yuqori</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="task-category">Kategoriya</label>
              <select
                id="task-category"
                className="form-control"
                value={category}
                onChange={(e) => setCategory(e.target.value as TaskCategory)}
              >
                <option value="work">Ish (Work)</option>
                <option value="personal">Shaxsiy (Personal)</option>
                <option value="health">Sogʻliq (Health)</option>
                <option value="finance">Moliya (Finance)</option>
                <option value="learning">Oʻrganish (Learning)</option>
              </select>
            </div>

            <div className="form-row form-row-compact">
              <div className="form-group">
                <label htmlFor="task-date">Muddat (Sana)</label>
                <input
                  type="date"
                  id="task-date"
                  className="form-control"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="task-time">Vaqt</label>
                <input
                  type="time"
                  id="task-time"
                  className="form-control"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Subtasks Section */}
          <div className="form-group">
            <label>Kichik vazifalar (Checklist)</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                className="form-control"
                placeholder="Kichik vazifa nomini yozing..."
                value={newSubtaskTitle}
                onChange={(e) => setNewSubtaskTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSubtask(e);
                  }
                }}
                style={{ flexGrow: 1 }}
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleAddSubtask}
                style={{ padding: '0.75rem' }}
                aria-label="Kichik vazifa qoʻshish"
              >
                <Plus size={16} />
              </button>
            </div>

            {subTasks.length > 0 && (
              <div
                style={{
                  maxHeight: '120px',
                  overflowY: 'auto',
                  marginTop: '0.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                  border: '1px solid var(--glass-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.5rem',
                }}
              >
                {subTasks.map((sub) => (
                  <div
                    key={sub.id}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.85rem',
                      padding: '0.2rem 0.4rem',
                      backgroundColor: 'rgba(255,255,255,0.01)',
                      borderRadius: '4px',
                    }}
                  >
                    <span style={{ color: 'var(--text-secondary)' }}>{sub.title}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSubtask(sub.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--priority-high)',
                        cursor: 'pointer',
                      }}
                      title="Oʻchirish"
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '1rem',
              marginTop: '0.5rem',
              borderTop: '1px solid var(--glass-border)',
              paddingTop: '1rem',
            }}
          >
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Bekor qilish
            </button>
            <button type="submit" className="btn btn-primary">
              {taskToEdit ? 'Saqlash' : 'Qoʻshish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
