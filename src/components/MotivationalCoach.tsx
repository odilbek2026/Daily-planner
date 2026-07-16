'use client';

import React from 'react';
import { Task, UserState } from '@/types';
import { BrainCircuit, Share2, Lightbulb, Sparkles } from 'lucide-react';

interface MotivationalCoachProps {
  tasks: Task[];
  userState: UserState;
}

export default function MotivationalCoach({ tasks, userState }: MotivationalCoachProps) {
  const todayStr = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter((t) => t.dueDate === todayStr);
  const todayCompleted = todayTasks.filter((t) => t.status === 'completed');
  
  const completionRate = todayTasks.length > 0 ? (todayCompleted.length / todayTasks.length) * 100 : 0;

  // Grade calculation
  const getGrade = () => {
    if (todayTasks.length === 0) return { char: '—', label: 'Rejasiz', color: 'var(--text-muted)' };
    if (completionRate === 100) return { char: 'A+', label: 'Mukammal!', color: 'var(--accent-primary)' };
    if (completionRate >= 80) return { char: 'A', label: 'Aʼlo!', color: '#10b981' };
    if (completionRate >= 60) return { char: 'B', label: 'Yaxshi', color: '#3b82f6' };
    if (completionRate >= 40) return { char: 'C', label: 'Qoniqarli', color: '#f59e0b' };
    if (completionRate > 0) return { char: 'D', label: 'Harakat kerak', color: '#f97316' };
    return { char: 'F', label: 'Bajarilmadi', color: 'var(--priority-high)' };
  };

  const grade = getGrade();

  // Dynamic feedback based on achievements and category completed
  const generateCoachFeedback = () => {
    if (todayTasks.length === 0) {
      return "Bugun uchun hali reja tuzilmagan. Mahsuldor kunni boshlash uchun oʻng tomondan birinchi vazifangizni qoʻshing! Rejasiz kun shamolsiz suzayotgan kemaga oʻxshaydi.";
    }

    if (completionRate === 100) {
      return `Daxshatli natija! Bugungi barcha (${todayTasks.length} ta) rejalaringizni 100% yakunladingiz. Siz haqiqiy mahsuldorlik qahramonisiz! Darajangizni oshirishda davom eting!`;
    }

    if (completionRate >= 60) {
      const highPriorityTodo = todayTasks.filter(t => t.priority === 'high');
      const highPriorityDone = todayCompleted.filter(t => t.priority === 'high');
      if (highPriorityTodo.length > 0 && highPriorityDone.length === highPriorityTodo.length) {
        return "Zoʻr! Bugun eng muhim (High Priority) rejalarni yakunlabsiz. Kunlik asosiy vazifani bajarish ('Eat the frog') eng toʻgʻri strategiyadir!";
      }
      return `Yaxshi ketmoqdasiz! Rejalarning ${Math.round(completionRate)}% qismi bajarildi. Kun tugashiga hali vaqt bor, qolgan vazifalarni ham sudrab 'Bajarildi' boʻlimiga tashlang!`;
    }

    if (completionRate > 0) {
      return `Boshlanishi yomon emas! Hozircha ${todayCompleted.length} ta reja bajarildi. Keyingi kichik qadamni tashlang. Diqqatni jamlash uchun Pomodoro uslubini ishlating!`;
    }

    return "Bugungi rejalaringizdan hali hech biri bajarilmadi. Esingizda boʻlsin: eng qiyini boshlab olish. Eng kichik va oson vazifadan hoziroq boshlang, keyin oʻz-oʻzidan ketadi!";
  };

  // Productivity tips database
  const getProductivityTip = () => {
    const tips = [
      "2-daqiqa qoidasi: Agar biror ishni 2 daqiqada bajarish mumkin boʻlsa, uni keyinga surmasdan hoziroq bajaring.",
      "Pomodoro texnikasi: 25 daqiqa faqat bitta vazifaga diqqat qiling va keyin 5 daqiqa dam oling. Bu miyani charchashdan asraydi.",
      "'Qurbaqani yeyish' (Eat the frog): Eng qiyin va yoqimsiz vazifani har doim kunning birinchi yarmida (ertalab) bajaring.",
      "Diqqatni jamlash: Telefonda barcha xabarnomalarni (notifications) oʻchiring. Ijtimoiy tarmoqlar mahsuldorlikning eng katta dushmani.",
      "Kichik vazifalar: Katta ishlarni kichik boʻlaklarga boʻling. Miyangiz katta vazifalardan qoʻrqmaydi va oson kirishadi.",
      "Zanjir qoidasi: Har kuni kamida bitta vazifa bajarib, streak zanjiringizni davom ettiring. Olovni oʻchirib qoʻymang!",
    ];
    // Pick a tip based on current date so it changes daily
    const day = new Date().getDate();
    return tips[day % tips.length];
  };

  const handleShare = () => {
    const shareText = `Bugun mening mahsuldorligim: ${grade.char} (${grade.label})! Zanjirim: ${userState.streak} kun, Level: ${userState.level}. Men bilan birga rejalashtiring! 🚀`;
    if (navigator.share) {
      navigator.share({
        title: 'Daily Planner Natija',
        text: shareText,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Natija clipboardga nusxalandi! Doʻstlaringizga ulashishingiz mumkin.');
    }
  };

  return (
    <div className="glass-panel analytics-card floating-card" style={{ borderLeft: `4px solid ${grade.color}` }}>
      <h3 className="column-title">
        <BrainCircuit size={18} style={{ color: 'var(--accent-primary)' }} />
        <span>AI Mahsuldorlik Murabbiyi</span>
      </h3>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '0.5rem' }}>
        <div
          style={{
            minWidth: '70px',
            width: '70px',
            height: '70px',
            flexShrink: 0,
            borderRadius: 'var(--radius-sm)',
            border: `2px solid ${grade.color}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2rem',
            fontWeight: 800,
            fontFamily: 'var(--font-title)',
            color: grade.color,
            boxShadow: `0 0 15px ${grade.color}30`,
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          {grade.char}
        </div>
        
        <div style={{ minWidth: 0 }}>
          <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--text-muted)', fontWeight: 700 }}>
            Bugungi Bahoingiz
          </span>
          <h4 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {grade.label}
          </h4>
        </div>
      </div>

      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginTop: '0.5rem' }}>
        {generateCoachFeedback()}
      </p>

      <div
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--glass-border)',
          borderRadius: 'var(--radius-sm)',
          padding: '0.85rem 1rem',
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'flex-start',
        }}
      >
        <Lightbulb size={18} style={{ color: 'var(--priority-medium)', flexShrink: 0, marginTop: '0.15rem' }} />
        <div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-primary)', display: 'block', marginBottom: '0.15rem' }}>
            Kun Maslahati
          </span>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            {getProductivityTip()}
          </p>
        </div>
      </div>

      <button
        onClick={handleShare}
        className="btn btn-secondary"
        style={{ width: '100%', fontSize: '0.85rem', padding: '0.6rem 1rem', marginTop: '0.25rem' }}
      >
        <Share2 size={14} />
        Natijani ulashish (Marketing)
      </button>
    </div>
  );
}
