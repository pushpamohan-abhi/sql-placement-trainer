/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GraduationCap, Database, Award, BookOpen, Clock, ArrowRight, CheckCircle, ChevronRight, Play } from 'lucide-react';
import { SQLQuestion, UserProgress } from '../types';

interface HomeViewProps {
  progress: UserProgress;
  questions: SQLQuestion[];
  setCurrentTab: (tab: string) => void;
  setSelectedQuestionId: (id: number) => void;
}

export default function HomeView({ progress, questions, setCurrentTab, setSelectedQuestionId }: HomeViewProps) {
  // Statistics
  const totalCount = questions.length;
  const completedCount = progress.completedQuestionIds.length;
  const completionPercentage = Math.round((completedCount / totalCount) * 100) || 0;

  const easyQuestions = questions.filter(q => q.difficulty === 'Easy');
  const mediumQuestions = questions.filter(q => q.difficulty === 'Medium');
  const hardQuestions = questions.filter(q => q.difficulty === 'Hard');

  const completedEasy = easyQuestions.filter(q => progress.completedQuestionIds.includes(q.id)).length;
  const completedMedium = mediumQuestions.filter(q => progress.completedQuestionIds.includes(q.id)).length;
  const completedHard = hardQuestions.filter(q => progress.completedQuestionIds.includes(q.id)).length;

  const easyPct = Math.round((completedEasy / easyQuestions.length) * 100) || 0;
  const mediumPct = Math.round((completedMedium / mediumQuestions.length) * 100) || 0;
  const hardPct = Math.round((completedHard / hardQuestions.length) * 100) || 0;

  // Find last unsolved or first question
  const nextQuestionId = (() => {
    for (let i = 1; i <= totalCount; i++) {
      if (!progress.completedQuestionIds.includes(i)) return i;
    }
    return 1;
  })();

  const handleResume = () => {
    setSelectedQuestionId(nextQuestionId);
    setCurrentTab('practice');
  };

  const handleStartTopic = (topic: string) => {
    const topicQ = questions.find(q => q.topic === topic);
    if (topicQ) {
      setSelectedQuestionId(topicQ.id);
      setCurrentTab('practice');
    } else {
      setCurrentTab('topics');
    }
  };

  const dbTablesOverview = [
    { name: 'Customers', count: 10, desc: 'Stores customer details, registration dates, and statuses.' },
    { name: 'Orders', count: 10, desc: 'Tracks sales transactions, buyer IDs, amounts, and statuses.' },
    { name: 'Products', count: 10, desc: 'Contains product catalog listings, categories, prices, and stocks.' },
    { name: 'Employees', count: 10, desc: 'Maintains staff rosters, roles, hiring timelines, and hierarchies.' },
    { name: 'Departments', count: 5, desc: 'Maps department names, budgets, and physical office locations.' },
  ];

  return (
    <div className="space-y-8 pb-12 animate-fade-in">
      {/* Hero Welcome Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 rounded-2xl border border-indigo-950 text-white p-8 md:p-10 shadow-xl" id="hero-banner">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(99,102,241,0.2),rgba(255,255,255,0))]"></div>
        <div className="relative z-10 max-w-3xl space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
             Placement Prep 2026
          </span>
          <h1 className="font-sans font-extrabold text-3xl md:text-4xl tracking-tight leading-tight">
            Master SQL Interview Questions For Top Tech Roles
          </h1>
          <p className="font-sans text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed">
            Practice interactive queries on our e-commerce sandbox database. Complete 100 questions covering JOINS, Aggregates, Subqueries, Views, Stored Procedures, and Triggers. Take mock tests designed to mimic LeetCode and HackerRank exams.
          </p>
          <div className="pt-3 flex flex-wrap gap-4">
            <button
              onClick={handleResume}
              className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-sans text-sm font-semibold shadow-lg transition-all cursor-pointer focus:outline-none"
              id="hero-resume-btn"
            >
              <span>{completedCount > 0 ? 'Resume Training' : 'Start Training'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentTab('mock')}
              className="flex items-center space-x-2 bg-slate-800/80 hover:bg-slate-800 text-slate-100 border border-slate-700 px-5 py-2.5 rounded-lg font-sans text-sm font-semibold transition-all cursor-pointer focus:outline-none"
              id="hero-mock-btn"
            >
              <Clock className="h-4 w-4 text-indigo-400" />
              <span>Take a Mock Test</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Core Progression */}
        <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 backdrop-blur-sm" id="progression-summary-card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Completed Progress</span>
              <h3 className="font-sans font-extrabold text-2xl text-gray-900 dark:text-white mt-1">
                {completedCount} <span className="text-sm font-normal text-gray-500">/ {totalCount} Questions</span>
              </h3>
            </div>
            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/20 dark:border-indigo-900/30 rounded-xl text-indigo-600 dark:text-indigo-400">
              <BookOpen className="h-5 w-5" />
            </div>
          </div>
          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-gray-500 dark:text-slate-400">Overall Mastery</span>
              <span className="text-indigo-600 dark:text-indigo-400">{completionPercentage}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-950/60 rounded-full h-2.5">
              <div 
                className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" 
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Readiness Score */}
        <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 backdrop-blur-sm" id="readiness-summary-card">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Placement Readiness</span>
              <h3 className="font-sans font-extrabold text-2xl text-gray-900 dark:text-white mt-1">
                {progress.readinessScore}% <span className="text-xs font-normal text-emerald-500">Calculated</span>
              </h3>
            </div>
            <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100/20 dark:border-emerald-900/30 rounded-xl text-emerald-600 dark:text-emerald-400">
              <Award className="h-5 w-5" />
            </div>
          </div>
          <p className="font-sans text-xs text-gray-500 dark:text-slate-400 leading-normal mb-1">
            Readiness score is derived from aggregate completions, question difficulties, and mock exam performances. Reaching 80%+ is recommended for technical rounds.
          </p>
        </div>

        {/* Level Breakdowns */}
        <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 backdrop-blur-sm" id="difficulty-breakdown-card">
          <h4 className="text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-4">Completions By Level</h4>
          <div className="space-y-3.5">
            {/* Easy */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">Easy ({completedEasy}/{easyQuestions.length})</span>
                <span className="text-gray-500 dark:text-slate-400">{easyPct}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-950/60 rounded-full h-1.5">
                <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${easyPct}%` }}></div>
              </div>
            </div>
            {/* Medium */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-amber-600 dark:text-amber-400">Medium ({completedMedium}/{mediumQuestions.length})</span>
                <span className="text-gray-500 dark:text-slate-400">{mediumPct}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-950/60 rounded-full h-1.5">
                <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${mediumPct}%` }}></div>
              </div>
            </div>
            {/* Hard */}
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-rose-600 dark:text-rose-400">Hard ({completedHard}/{hardQuestions.length})</span>
                <span className="text-gray-500 dark:text-slate-400">{hardPct}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-950/60 rounded-full h-1.5">
                <div className="bg-rose-500 h-1.5 rounded-full" style={{ width: `${hardPct}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Database Schema Summary Banner */}
      <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-6 shadow-sm backdrop-blur-sm">
        <div className="flex items-center space-x-2.5 mb-5">
          <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/20 dark:border-indigo-900/30 rounded-lg text-indigo-600">
            <Database className="h-4 w-4" />
          </div>
          <h3 className="font-sans font-bold text-base text-gray-900 dark:text-white">
            Preloaded E-Commerce Sandbox Database Schema
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {dbTablesOverview.map((table) => (
            <div 
              key={table.name} 
              className="p-4 bg-gray-50 dark:bg-slate-950/40 rounded-2xl border border-gray-150 dark:border-slate-800 hover:border-indigo-500/30 transition-all duration-200"
              id={`table-overview-${table.name.toLowerCase()}`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono font-extrabold text-sm text-gray-900 dark:text-white leading-none">{table.name}</span>
                <span className="px-2 py-0.5 font-mono text-[9px] font-bold bg-indigo-100/60 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded leading-none">{table.count} Rows</span>
              </div>
              <p className="font-sans text-xs text-gray-500 dark:text-slate-400 mt-1.5 leading-snug">
                {table.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center">
          <button 
            onClick={() => { setCurrentTab('practice'); }}
            className="inline-flex items-center space-x-1.5 font-sans text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
            id="explore-schema-cta"
          >
            <span>Explore full schemas and sample data in the Practice panel</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Suggested Topics List */}
      <div>
        <h3 className="font-sans font-bold text-lg text-gray-900 dark:text-white mb-4">
          Training Modules
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: 'Basic SELECT', desc: 'Columns projection, wildcards, and duplicates exclusion.', count: 10, difficulty: 'Easy' },
            { title: 'Filtering & Sorting', desc: 'WHERE comparisons, pattern matching, sorting clauses.', count: 10, difficulty: 'Easy' },
            { title: 'Aggregate Functions', desc: 'Sums, counts, averages, and statistical peaks.', count: 10, difficulty: 'Easy' },
            { title: 'GROUP BY & HAVING', desc: 'Rows summarizing, having filter rules.', count: 20, difficulty: 'Medium' },
            { title: 'JOINS', desc: 'Inner, Left, Right and Self joins mapping.', count: 10, difficulty: 'Medium/Hard' },
            { title: 'Subqueries', desc: 'Nested selects, EXISTS, dynamic comparisons.', count: 10, difficulty: 'Medium/Hard' },
            { title: 'Views', desc: 'Virtual tables, view queries, schema catalogs.', count: 10, difficulty: 'Medium/Hard' },
            { title: 'Procedures & Triggers', desc: 'Stored routines, procedural audits, safeguards.', count: 20, difficulty: 'Hard' },
          ].map((topic) => (
            <div 
              key={topic.title} 
              className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 hover:border-indigo-500/30 dark:hover:border-slate-700/60 hover:shadow-lg rounded-2xl p-5 transition-all duration-300 group flex flex-col justify-between backdrop-blur-sm"
              id={`topic-suggestion-${topic.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div>
                <div className="flex justify-between items-start mb-2.5">
                  <span className="px-2.5 py-0.5 font-sans text-[10px] font-bold bg-slate-100 dark:bg-slate-950/60 text-gray-700 dark:text-slate-300 border border-gray-200/20 dark:border-slate-800 rounded-xl">
                    {topic.difficulty}
                  </span>
                  <span className="font-mono text-xs text-gray-400 font-semibold">{topic.count} Questions</span>
                </div>
                <h4 className="font-sans font-bold text-sm text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {topic.title}
                </h4>
                <p className="font-sans text-xs text-gray-500 dark:text-slate-400 mt-1.5 leading-snug">
                  {topic.desc}
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between">
                <span className="font-sans text-[11px] text-gray-400">Not Completed</span>
                <button
                  onClick={() => handleStartTopic(topic.title)}
                  className="p-1.5 bg-gray-50 dark:bg-slate-950 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-gray-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 border border-transparent dark:hover:border-indigo-900/30 rounded-xl transition-all cursor-pointer"
                  id={`btn-start-topic-${topic.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Play className="h-3 w-3 fill-current" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
