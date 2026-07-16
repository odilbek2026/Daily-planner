'use client';

import React from 'react';
import { Task, UserState } from '@/types';
import { Award, CheckCircle, TrendingUp, Grid, PieChart } from 'lucide-react';

interface AnalyticsDashboardProps {
  tasks: Task[];
  userState: UserState;
}

export default function AnalyticsDashboard({ tasks, userState }: AnalyticsDashboardProps) {
  // 1. Daily Ring Calculation
  const todayStr = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter((t) => t.dueDate === todayStr);
  const todayCompleted = todayTasks.filter((t) => t.status === 'completed');
  const dailyRate = todayTasks.length > 0 ? (todayCompleted.length / todayTasks.length) * 100 : 0;
  
  // SVG Ring values
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (dailyRate / 100) * circumference;

  // 2. Weekly Trend Data (Last 7 Days)
  const getWeeklyData = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      // Find in history
      const historyEntry = userState.history?.find((h) => h.date === dateStr);
      
      data.push({
        dayName: d.toLocaleDateString('uz-UZ', { weekday: 'short' }),
        date: dateStr,
        xp: historyEntry ? historyEntry.xpEarned : 0,
        tasks: historyEntry ? historyEntry.tasksCompleted : 0,
      });
    }
    return data;
  };

  const weeklyData = getWeeklyData();
  const maxXp = Math.max(...weeklyData.map((d) => d.xp), 100); // minimum scale is 100 XP

  // Chart coordinates
  const chartWidth = 500;
  const chartHeight = 160;
  const paddingX = 40;
  const paddingY = 20;
  const usableWidth = chartWidth - paddingX * 2;
  const usableHeight = chartHeight - paddingY * 2;

  const points = weeklyData.map((d, index) => {
    const x = paddingX + (index / (weeklyData.length - 1)) * usableWidth;
    const y = paddingY + usableHeight - (d.xp / maxXp) * usableHeight;
    return { x, y, ...d };
  });

  const lineD = points.length > 0 
    ? `M ${points[0].x} ${points[0].y} ` + points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')
    : '';

  const areaD = points.length > 0
    ? `${lineD} L ${points[points.length - 1].x} ${chartHeight - paddingY} L ${points[0].x} ${chartHeight - paddingY} Z`
    : '';

  // 3. Category breakdown
  const categoryCounts = tasks
    .filter((t) => t.status === 'completed')
    .reduce((acc, task) => {
      acc[task.category] = (acc[task.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

  const totalCompleted = tasks.filter((t) => t.status === 'completed').length;

  const categoryInfo = [
    { key: 'work', label: 'Ish', color: '#10b981', value: categoryCounts.work || 0 },
    { key: 'personal', label: 'Shaxsiy', color: '#3b82f6', value: categoryCounts.personal || 0 },
    { key: 'health', label: 'Salomatlik', color: '#ec4899', value: categoryCounts.health || 0 },
    { key: 'finance', label: 'Moliya', color: '#f59e0b', value: categoryCounts.finance || 0 },
    { key: 'learning', label: 'Oʻrganish', color: '#8b5cf6', value: categoryCounts.learning || 0 },
  ];

  // 4. Activity Grid (Last 30 Days)
  const getActivityGrid = () => {
    const grid = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const historyEntry = userState.history?.find((h) => h.date === dateStr);
      grid.push({
        date: dateStr,
        xp: historyEntry ? historyEntry.xpEarned : 0,
        tasks: historyEntry ? historyEntry.tasksCompleted : 0,
      });
    }
    return grid;
  };

  const activityGrid = getActivityGrid();

  const getCellColor = (xp: number) => {
    if (xp === 0) return 'rgba(255, 255, 255, 0.03)';
    if (xp < 50) return 'rgba(16, 185, 129, 0.25)';
    if (xp < 100) return 'rgba(16, 185, 129, 0.5)';
    if (xp < 200) return 'rgba(16, 185, 129, 0.75)';
    return 'var(--accent-primary)';
  };

  return (
    <div className="analytics-grid">
      {/* 1. Daily Progress Ring Card */}
      <div className="glass-panel analytics-card">
        <h3 className="column-title">
          <CheckCircle size={18} style={{ color: 'var(--accent-primary)' }} />
          <span>Kunlik Natija</span>
        </h3>
        
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            rowGap: '1rem',
            columnGap: '2rem',
            flexGrow: 1,
            padding: '1rem 0',
          }}
        >
          <div style={{ position: 'relative', width: '140px', height: '140px' }}>
            <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)', overflow: 'visible' }}>
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="transparent"
                stroke="var(--bg-tertiary)"
                strokeWidth="12"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="transparent"
                stroke="var(--accent-primary)"
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{
                  transition: 'stroke-dashoffset 0.8s ease',
                  filter: 'drop-shadow(0 0 4px var(--accent-glow))',
                }}
              />
            </svg>
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{ fontSize: '1.75rem', fontWeight: 800, fontFamily: 'var(--font-title)' }}>
                {Math.round(dailyRate)}%
              </span>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Bajarildi</span>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Bugungi rejalar:</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 700 }}>{todayTasks.length} ta vazifa</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Tugallangan:</span>
              <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--accent-primary)' }}>
                {todayCompleted.length} ta
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Category Breakdown Chart */}
      <div className="glass-panel analytics-card">
        <h3 className="column-title">
          <PieChart size={18} style={{ color: 'var(--accent-primary)' }} />
          <span>Kategoriyalar Tahlili</span>
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', flexGrow: 1, justifyContent: 'center' }}>
          {categoryInfo.map((cat) => {
            const percent = totalCompleted > 0 ? (cat.value / totalCompleted) * 100 : 0;
            return (
              <div key={cat.key} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: cat.color }} />
                    {cat.label}
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    {cat.value} ta ({Math.round(percent)}%)
                  </span>
                </div>
                <div className="subtask-bar" style={{ height: '6px' }}>
                  <div className="subtask-fill" style={{ width: `${percent}%`, backgroundColor: cat.color }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Weekly XP Trend Chart (Full Width) */}
      <div className="glass-panel analytics-card full-width">
        <h3 className="column-title" style={{ justifyContent: 'space-between' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingUp size={18} style={{ color: 'var(--accent-primary)' }} />
            Haftalik Mahsuldorlik (XP Trend)
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>
            Maks: {maxXp} XP
          </span>
        </h3>
        
        <div style={{ width: '100%', marginTop: '0.5rem' }}>
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            preserveAspectRatio="xMidYMid meet"
            className="chart-svg"
          >
            <defs>
              <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            
            {/* Gridlines */}
            {[0, 0.25, 0.5, 0.75, 1].map((r, i) => {
              const y = paddingY + usableHeight * r;
              const val = Math.round(maxXp * (1 - r));
              return (
                <g key={i}>
                  <line x1={paddingX} y1={y} x2={chartWidth - paddingX} y2={y} className="chart-grid-line" />
                  <text x={paddingX - 10} y={y + 4} fill="var(--text-muted)" fontSize="9" textAnchor="end">
                    {val}
                  </text>
                </g>
              );
            })}
            
            {/* Area under curve */}
            {areaD && <path d={areaD} className="chart-area" />}
            
            {/* Curved trend line */}
            {lineD && <path d={lineD} className="chart-path" />}
            
            {/* Data points */}
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="5" className="chart-point" />
                <text x={p.x} y={chartHeight - paddingY + 16} fill="var(--text-secondary)" fontSize="9" textAnchor="middle">
                  {p.dayName}
                </text>
                {/* Hover value indicator (small tooltip) */}
                <text x={p.x} y={p.y - 10} fill="var(--accent-primary)" fontSize="9" fontWeight="700" textAnchor="middle">
                  {p.xp > 0 ? `${p.xp} XP` : ''}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* 4. Consistency Grid (Full Width) */}
      <div className="glass-panel analytics-card full-width">
        <h3 className="column-title">
          <Grid size={18} style={{ color: 'var(--accent-primary)' }} />
          <span>Oxirgi 30 kunlik Mahsuldorlik Taqsimoti</span>
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
          <div className="activity-grid">
            {activityGrid.map((cell, idx) => (
              <div
                key={idx}
                className="activity-cell"
                style={{ backgroundColor: getCellColor(cell.xp) }}
                data-tooltip={`${cell.date}: ${cell.tasks} ta vazifa (${cell.xp} XP)`}
              />
            ))}
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
            <span>Kamroq faol</span>
            <div style={{ display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
              <div style={{ width: '10px', height: '10px', backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '2px' }} />
              <div style={{ width: '10px', height: '10px', backgroundColor: 'rgba(16, 185, 129, 0.25)', borderRadius: '2px' }} />
              <div style={{ width: '10px', height: '10px', backgroundColor: 'rgba(16, 185, 129, 0.5)', borderRadius: '2px' }} />
              <div style={{ width: '10px', height: '10px', backgroundColor: 'rgba(16, 185, 129, 0.75)', borderRadius: '2px' }} />
              <div style={{ width: '10px', height: '10px', backgroundColor: 'var(--accent-primary)', borderRadius: '2px' }} />
            </div>
            <span>Koʻproq faol</span>
          </div>
        </div>
      </div>
    </div>
  );
}
