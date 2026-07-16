'use client';

import React from 'react';
import { UserState } from '@/types';
import { Flame, Star, ShieldAlert, Award, Lock } from 'lucide-react';

interface GamificationPanelProps {
  userState: UserState;
}

export default function GamificationPanel({ userState }: GamificationPanelProps) {
  const xpPercent = (userState.xp / userState.xpNeeded) * 100;

  // Static list of achievements to show status
  const achievements = [
    {
      id: 'first_task',
      title: 'Boshlanish',
      description: 'Birinchi rejani muvaffaqiyatli yakunlang',
      icon: '🚀',
      unlocked: userState.badges.includes('first_task'),
    },
    {
      id: 'streak_3',
      title: 'Zanjir Ustasi',
      description: 'Ketma-ket 3 kun faollikni saqlang',
      icon: '🔥',
      unlocked: userState.badges.includes('streak_3') || userState.streak >= 3,
    },
    {
      id: 'streak_7',
      title: 'Haftalik Zargar',
      description: 'Ketma-ket 7 kun faollikni saqlang',
      icon: '👑',
      unlocked: userState.badges.includes('streak_7') || userState.streak >= 7,
    },
    {
      id: 'high_priority',
      title: 'Qahramon',
      description: 'Yuqori ustuvorlikdagi vazifani bajaring',
      icon: '⚡',
      unlocked: userState.badges.includes('high_priority'),
    },
    {
      id: 'xp_500',
      title: 'Tajribali',
      description: 'Jami 500 XP toʻplang',
      icon: '💎',
      unlocked: userState.badges.includes('xp_500') || userState.totalXpEarned >= 500,
    },
    {
      id: 'perfect_day',
      title: 'Mukammal Kun',
      description: 'Bir kundagi barcha rejalarni 100% yakunlang',
      icon: '🌟',
      unlocked: userState.badges.includes('perfect_day'),
    },
  ];

  const getRankName = (level: number) => {
    if (level < 3) return 'Boshlovchi (Rookie)';
    if (level < 6) return 'Mahsuldorlik Ustasi (Pro)';
    if (level < 10) return 'Vaqt Lordi (Time Lord)';
    return 'Zen Master (Afsonaviy)';
  };

  return (
    <div className="gamification-container">
      {/* 1. Profile, Level, and XP Card */}
      <div className="glass-panel analytics-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: 0 }}>
          <div
            style={{
              width: '50px',
              height: '50px',
              flexShrink: 0,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.25rem',
              color: 'var(--bg-primary)',
              boxShadow: '0 0 10px var(--accent-glow)',
            }}
          >
            {userState.username ? userState.username[0].toUpperCase() : 'U'}
          </div>
          <div style={{ minWidth: 0 }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, overflowWrap: 'break-word' }}>{userState.username || 'Foydalanuvchi'}</h3>
            <span style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
              {getRankName(userState.level)}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Star size={14} style={{ color: 'var(--accent-primary)' }} />
              Level {userState.level}
            </span>
            <span style={{ color: 'var(--text-secondary)' }}>
              {userState.xp} / {userState.xpNeeded} XP
            </span>
          </div>
          <div className="xp-progress-bar">
            <div className="xp-progress-fill" style={{ width: `${xpPercent}%` }} />
          </div>
        </div>
      </div>

      {/* 2. Streak Card */}
      <div className="glass-panel analytics-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
          <div style={{ minWidth: 0 }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Kunlik Zanjir (Streak)</h4>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              {userState.streak > 0 
                ? 'Siz juda faolsiz! Zanjirni uzib qoʻymang.'
                : 'Bugun vazifa bajarib zanjirni boshlang!'}
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', flexShrink: 0 }}>
            <Flame
              size={36}
              style={{
                color: userState.streak > 0 ? '#f97316' : 'var(--text-muted)',
                filter: userState.streak > 0 ? 'drop-shadow(0 0 8px #f97316)' : 'none',
              }}
              className={userState.streak > 0 ? 'streak-pulse' : ''}
            />
            <span style={{ fontSize: '1.25rem', fontWeight: 800, fontFamily: 'var(--font-title)' }}>
              {userState.streak} kun
            </span>
          </div>
        </div>
      </div>

      {/* 3. Achievements Grid */}
      <div className="glass-panel analytics-card">
        <h4 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Award size={18} style={{ color: 'var(--accent-primary)' }} />
          Erishilgan Yutuqlar (Badges)
        </h4>

        <div className="badge-grid">
          {achievements.map((badge) => (
            <div
              key={badge.id}
              className={`badge-item ${badge.unlocked ? 'unlocked' : 'locked'}`}
              title={badge.description}
            >
              <span className="badge-icon">
                {badge.unlocked ? badge.icon : <Lock size={16} style={{ color: 'var(--text-muted)' }} />}
              </span>
              <span className="badge-name" style={{ marginTop: '0.25rem' }}>{badge.title}</span>
              <span className="badge-desc" style={{ fontSize: '0.55rem', display: 'none' }}>{badge.description}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
