/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Award, Flame, CheckCircle, TrendingUp, History, Calendar, Trash2, ShieldAlert } from 'lucide-react';
import { SQLQuestion, UserProgress, MockTestHistoryItem } from '../types';

interface DashboardViewProps {
  progress: UserProgress;
  questions: SQLQuestion[];
  mockTestHistory: MockTestHistoryItem[];
  onClearMockHistory: () => void;
  setCurrentTab: (tab: string) => void;
  setSelectedQuestionId: (id: number) => void;
}

export default function DashboardView({
  progress,
  questions,
  mockTestHistory,
  onClearMockHistory,
  setCurrentTab,
  setSelectedQuestionId
}: DashboardViewProps) {
  
  // Total statistics
  const totalQuestions = questions.length;
  const completedQuestions = progress.completedQuestionIds.length;
  const completedPct = Math.round((completedQuestions / totalQuestions) * 100) || 0;

  // Topic metrics
  const topics = Array.from(new Set(questions.map((q) => q.topic)));
  const topicData = topics.map((topic) => {
    const topicQs = questions.filter((q) => q.topic === topic);
    const solved = topicQs.filter((q) => progress.completedQuestionIds.includes(q.id)).length;
    return {
      name: topic,
      solved,
      total: topicQs.length,
      percentage: Math.round((solved / topicQs.length) * 100) || 0,
    };
  });

  // Difficulty metrics
  const easyQs = questions.filter((q) => q.difficulty === 'Easy');
  const medQs = questions.filter((q) => q.difficulty === 'Medium');
  const hardQs = questions.filter((q) => q.difficulty === 'Hard');

  const solvedEasy = easyQs.filter((q) => progress.completedQuestionIds.includes(q.id)).length;
  const solvedMed = medQs.filter((q) => progress.completedQuestionIds.includes(q.id)).length;
  const solvedHard = hardQs.filter((q) => progress.completedQuestionIds.includes(q.id)).length;

  const difficultyChartData = [
    { name: 'Easy', value: solvedEasy, total: easyQs.length, color: '#10B981' }, // emerald-500
    { name: 'Medium', value: solvedMed, total: medQs.length, color: '#F59E0B' }, // amber-500
    { name: 'Hard', value: solvedHard, total: hardQs.length, color: '#EF4444' }, // rose-500
  ].filter(d => d.value > 0); // exclude 0 values to keep pie looking neat

  // 30 days grid preview mock
  const renderStreakCalendar = () => {
    // Generate simulated 30 blocks representing last month
    const totalBlocks = 30;
    const blocks: boolean[] = [];

    // Let's seed activity blocks based on streakCount
    const streak = progress.streakCount;
    for (let i = 0; i < totalBlocks; i++) {
      // Create some realistic random solved days, prioritizing active streak towards the end
      if (i >= totalBlocks - streak) {
        blocks.push(true); // Active streak
      } else {
        blocks.push((i * 7) % 5 === 0); // Seed scattered past active days
      }
    }

    return (
      <div className="grid grid-cols-10 gap-1.5" id="streak-grid">
        {blocks.map((active, idx) => (
          <div
            key={idx}
            className={`aspect-square rounded-md border text-center flex items-center justify-center text-[10px] font-mono select-none ${
              active
                ? 'bg-amber-100 dark:bg-amber-950/40 border-amber-300 text-amber-800 dark:text-amber-400 font-extrabold shadow-sm'
                : 'bg-gray-50 dark:bg-slate-850 border-gray-150 dark:border-slate-800 text-gray-300 dark:text-slate-700'
            }`}
            title={active ? 'Day Active' : 'No Activity'}
          >
            {idx + 1}
          </div>
        ))}
      </div>
    );
  };

  const getPlacementFeedback = (score: number) => {
    if (score >= 90) return { title: 'Elite Level Readiness', desc: 'Outstanding! You are fully equipped to excel in advanced FAANG SQL technical screens.', style: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200' };
    if (score >= 70) return { title: 'Solid Placement Ready', desc: 'Great job! Your readiness score indicates a strong core competence suitable for most mid-level roles.', style: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/20 border-indigo-200' };
    if (score >= 40) return { title: 'Intermediate Competence', desc: 'Progressing nicely. Solve more MEDIUM aggregates and JOINS to boost your core confidence.', style: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 border-amber-200' };
    return { title: 'Foundational Stage', desc: 'Start by completing more EASY SELECT and filtering questions to build essential query fundamentals.', style: 'text-gray-600 dark:text-slate-400 bg-gray-50 dark:bg-slate-850 border-gray-200' };
  };

  const feedback = getPlacementFeedback(progress.readinessScore);

  return (
    <div className="space-y-8 pb-12 animate-fade-in" id="dashboard-workspace">
      
      {/* 1. Header Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Core Readiness */}
        <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 backdrop-blur-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-600 dark:text-emerald-400">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Readiness Score</span>
            <span className="font-sans font-extrabold text-2xl text-gray-950 dark:text-white block mt-0.5">{progress.readinessScore}%</span>
          </div>
        </div>

        {/* Total Solved */}
        <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 backdrop-blur-sm flex items-center space-x-4">
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-600 dark:text-indigo-400">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Solved Problems</span>
            <span className="font-sans font-extrabold text-2xl text-gray-950 dark:text-white block mt-0.5">{completedQuestions} <span className="text-xs font-normal text-gray-400">/ {totalQuestions}</span></span>
          </div>
        </div>

        {/* Active Streak */}
        <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 backdrop-blur-sm flex items-center space-x-4">
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-600 dark:text-amber-400">
            <Flame className="h-6 w-6 fill-amber-500 text-amber-500" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Current Streak</span>
            <span className="font-sans font-extrabold text-2xl text-gray-950 dark:text-white block mt-0.5">{progress.streakCount} Days</span>
          </div>
        </div>

        {/* Practice Pct */}
        <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 backdrop-blur-sm flex items-center space-x-4">
          <div className="p-3 bg-sky-500/10 border border-sky-500/20 rounded-xl text-sky-600 dark:text-sky-400">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Overall Progress</span>
            <span className="font-sans font-extrabold text-2xl text-gray-950 dark:text-white block mt-0.5">{completedPct}%</span>
          </div>
        </div>

      </div>

      {/* 2. Dynamic Performance Feedbacks */}
      <div className={`p-5 rounded-2xl border flex flex-col md:flex-row items-start md:items-center justify-between gap-4 backdrop-blur-sm shadow-sm transition-all duration-300 ${feedback.style}`} id="placement-feedback-card">
        <div className="space-y-1">
          <h3 className="font-sans font-extrabold text-base leading-none flex items-center space-x-2">
            <span>{feedback.title}</span>
          </h3>
          <p className="font-sans text-xs leading-normal opacity-90 max-w-2xl">{feedback.desc}</p>
        </div>
        <button
          onClick={() => setCurrentTab('practice')}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-sans text-xs font-bold transition-all shadow-sm shrink-0 cursor-pointer"
        >
          Practice Sandbox
        </button>
      </div>

      {/* 3. Recharts Graphics Rows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Topic-wise mastery chart */}
        <div className="lg:col-span-2 bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-4 backdrop-blur-sm">
          <span className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Module Solved Metrics</span>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topicData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#94A3B8' }} interval={0} angle={-15} textAnchor="end" />
                <YAxis tick={{ fontSize: 10, fill: '#94A3B8' }} allowDecimals={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #334155', borderRadius: '12px', color: '#F8FAFC', fontFamily: 'Space Grotesk, sans-serif', fontSize: '11px' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="solved" fill="#6366F1" radius={[4, 4, 0, 0]} name="Solved" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Level Distribution Pie Chart */}
        <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-4 backdrop-blur-sm">
          <span className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Level Distribution Solved</span>
          
          <div className="h-44 w-full flex justify-center items-center">
            {difficultyChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={difficultyChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {difficultyChartData.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #334155', borderRadius: '12px', color: '#F8FAFC', fontFamily: 'Space Grotesk, sans-serif', fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="text-xs text-gray-400 italic font-sans">Solve questions to populate distribution charts</div>
            )}
          </div>

          {/* Pie Legends */}
          <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-gray-100 dark:border-slate-800/60 text-center font-sans">
            <div>
              <span className="block text-[11px] font-bold text-emerald-500 leading-none">Easy</span>
              <span className="text-xs font-extrabold text-gray-800 dark:text-white block mt-1.5">{solvedEasy} <span className="text-[10px] text-gray-400 font-normal">/ {easyQs.length}</span></span>
            </div>
            <div>
              <span className="block text-[11px] font-bold text-amber-500 leading-none">Medium</span>
              <span className="text-xs font-extrabold text-gray-800 dark:text-white block mt-1.5">{solvedMed} <span className="text-[10px] text-gray-400 font-normal">/ {medQs.length}</span></span>
            </div>
            <div>
              <span className="block text-[11px] font-bold text-rose-500 leading-none">Hard</span>
              <span className="text-xs font-extrabold text-gray-800 dark:text-white block mt-1.5">{solvedHard} <span className="text-[10px] text-gray-400 font-normal">/ {hardQs.length}</span></span>
            </div>
          </div>
        </div>

      </div>

      {/* 4. Streaks Calendar & History Rows */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Daily Calendar Heatmap */}
        <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm space-y-4 backdrop-blur-sm">
          <div className="flex items-center space-x-2 border-b border-gray-100 dark:border-slate-800/60 pb-3">
            <Calendar className="h-5 w-5 text-amber-500 fill-amber-500/10" />
            <span className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Activity Calendar (Past 30 Days)</span>
          </div>
          
          {renderStreakCalendar()}

          <p className="font-sans text-[11px] text-gray-400 leading-normal">
            Keep your streak active by solving at least one query daily. Active days are highlighted in orange.
          </p>
        </div>

        {/* Mock test histories */}
        <div className="lg:col-span-2 bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm flex flex-col justify-between backdrop-blur-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 dark:border-slate-800/60 pb-3">
              <div className="flex items-center space-x-2">
                <History className="h-5 w-5 text-indigo-500" />
                <span className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Mock Exam Transcripts</span>
              </div>
              {mockTestHistory.length > 0 && (
                <button
                  onClick={onClearMockHistory}
                  className="p-1.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all"
                  title="Clear Transcripts History"
                  id="clear-transcripts-btn"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="space-y-3.5 max-h-[160px] overflow-y-auto scrollbar-hide">
              {mockTestHistory.length > 0 ? (
                mockTestHistory.map((h, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3.5 bg-gray-50/50 dark:bg-slate-950/40 rounded-2xl border border-gray-100 dark:border-slate-800/80 text-xs">
                    <div className="space-y-0.5">
                      <span className="font-sans font-extrabold text-gray-900 dark:text-slate-200">{h.title}</span>
                      <div className="font-sans text-[10px] text-gray-400 flex items-center space-x-2">
                        <span>Date: {h.date}</span>
                        <span>•</span>
                        <span>Duration: {h.timeTakenMinutes} mins</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 font-bold">
                      <span className="font-sans text-slate-500">{h.difficulty}</span>
                      <span className={`px-2.5 py-1.5 rounded-xl border ${
                        h.score >= 80 
                          ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20' 
                          : h.score >= 50
                            ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20'
                            : 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border-rose-500/20'
                      }`}>
                        {h.score}%
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center flex flex-col items-center justify-center text-gray-400 space-y-1.5">
                  <ShieldAlert className="h-8 w-8 text-slate-300 dark:text-slate-800" />
                  <p className="font-sans text-xs font-semibold">No Mock Exam History</p>
                  <p className="font-sans text-[10px] opacity-75">Click on the Mock Test tab to schedule your first speed test.</p>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
