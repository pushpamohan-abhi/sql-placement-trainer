import React from 'react';
import { SQL_PROBLEMS } from '../data/problems';
import { UserStats } from '../types';
import { 
  BookOpen, 
  CheckCircle, 
  User, 
  Calendar, 
  ArrowRight, 
  FileText, 
  Award, 
  Clock, 
  ShieldAlert, 
  ChevronRight,
  TrendingUp,
  Briefcase,
  LogOut
} from 'lucide-react';

interface DashboardProps {
  stats: UserStats;
  userName: string;
  onNavigateToTab: (tab: string) => void;
  onSelectProblem?: (problemId: string) => void;
  onLogout?: () => void;
}

export default function Dashboard({ stats, userName, onNavigateToTab, onSelectProblem, onLogout }: DashboardProps) {
  const studentName = userName || localStorage.getItem('sql_trainer_username') || 'Student';
  const studentUsn = localStorage.getItem('sql_trainer_student_usn') || 'N/A';
  const studentSection = localStorage.getItem('sql_trainer_student_section') || 'A';
  const studentCollege = localStorage.getItem('sql_trainer_student_college') || 'HKBK College of Engineering';

  const totalProblemsCount = SQL_PROBLEMS.length;
  const solvedCount = stats.solvedProblems.length;
  const progressPercent = Math.round((solvedCount / totalProblemsCount) * 100) || 0;

  // Compute stats per module
  const categories = [
    { name: 'Basic Select', desc: 'Column projection, filtering, and pattern matching', icon: FileText, count: SQL_PROBLEMS.filter(p => p.category === 'Basic Select').length },
    { name: 'Joins', desc: 'Inner, Left, Right outer combinations and multiple joins', icon: BookOpen, count: SQL_PROBLEMS.filter(p => p.category === 'Joins').length },
    { name: 'Aggregations', desc: 'Grouping, summaries, HAVING clauses, and math filters', icon: TrendingUp, count: SQL_PROBLEMS.filter(p => p.category === 'Aggregations').length },
    { name: 'Window Functions', desc: 'Row numbering, rank offsets, and rolling aggregates', icon: Award, count: SQL_PROBLEMS.filter(p => p.category === 'Window Functions').length },
    { name: 'Subqueries & CTEs', desc: 'Common Table Expressions and nested relational queries', icon: Clock, count: SQL_PROBLEMS.filter(p => p.category === 'Subqueries & CTEs').length }
  ];

  const categoryProgress = categories.map(cat => {
    const totalInCat = cat.count;
    const solvedInCat = SQL_PROBLEMS.filter(p => p.category === cat.name && stats.solvedProblems.includes(p.id)).length;
    const percent = totalInCat > 0 ? Math.round((solvedInCat / totalInCat) * 100) : 0;
    return {
      ...cat,
      solved: solvedInCat,
      percent
    };
  });

  // Next recommended unsolved problem
  const nextProblem = SQL_PROBLEMS.find(p => !stats.solvedProblems.includes(p.id)) || SQL_PROBLEMS[0];

  // Placement announcements list
  const announcements = [
    { id: 'a1', date: 'Jul 18, 2026', title: 'Google Technical Mock Assessment', desc: 'A mandatory mock evaluation covering complex CTEs and Window Functions on HR Schemas.', type: 'critical' },
    { id: 'a2', date: 'Jul 22, 2026', title: 'J.P. Morgan Campus Hiring Drive', desc: 'Pre-placement talk and initial SQL round. Refresh aggregate metrics and performance query patterns.', type: 'placement' },
    { id: 'a3', date: 'Jul 25, 2026', title: 'Database Optimization Workshop', desc: 'Professor-led seminar on query plans, indices, and avoiding nested queries inside loops.', type: 'general' }
  ];

  return (
    <div id="dashboard-tab" className="p-8 overflow-y-auto h-screen bg-[#080B11] text-gray-200">
      
      {/* Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-800 pb-5">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Placement Training Portal</h2>
          <p className="text-xs text-gray-400 mt-1">Student workspace for structured relational database interview readiness.</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[10px] bg-blue-600/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full font-mono font-bold uppercase">
              STUDENT: {studentName} ({studentUsn})
            </span>
            <span className="text-[10px] bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full font-mono font-bold uppercase">
              SEC: {studentSection}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] bg-blue-600/10 text-blue-400 border border-blue-500/25 px-2.5 py-1.5 rounded font-mono font-bold uppercase tracking-wider">
            Term: Summer 2026
          </span>
          {onLogout && (
            <button
              onClick={onLogout}
              className="bg-rose-600/10 hover:bg-rose-600 border border-rose-500/25 hover:border-rose-500 text-rose-400 hover:text-white text-xs font-mono font-bold py-1.5 px-3.5 rounded-lg cursor-pointer transition-all flex items-center gap-1.5"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid of Material-UI Styled Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Card 1: Student Demographics & Profile Status (Material UI Elevated look) */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-5 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-800/80">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest font-mono">Academic Profile</span>
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded font-bold font-mono">Active Candidate</span>
            </div>
            
            <div className="space-y-3.5">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs text-gray-400 font-mono">Candidate Name</h4>
                  <p className="text-sm font-bold text-white leading-tight">{studentName}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                  <h4 className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Section</h4>
                  <p className="text-xs font-semibold text-gray-300">Section {studentSection}, CSE</p>
                </div>
                <div>
                  <h4 className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">Student ID (USN)</h4>
                  <p className="text-xs font-semibold text-gray-300 font-mono">{studentUsn}</p>
                </div>
              </div>

              <div className="pt-2">
                <h4 className="text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-1">Campus / College</h4>
                <p className="text-xs font-semibold text-gray-300 truncate font-mono">
                  {studentCollege}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-gray-800/80 flex items-center justify-between">
            <span className="text-[10px] text-gray-500 font-mono">University Registry Verified</span>
            <span className="text-[10px] text-blue-400 font-mono font-bold">HKBK GI</span>
          </div>
        </div>

        {/* Card 2: Training Course Completion Summary (Material UI card) */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-5 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-800/80">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest font-mono">Course Completion</span>
              <span className="text-[10px] text-gray-400 font-mono font-semibold">Syllabus Progress</span>
            </div>

            <div className="text-center py-4">
              <div className="inline-flex items-baseline gap-1.5">
                <span className="text-4xl font-extrabold text-white tracking-tight font-mono">{progressPercent}%</span>
                <span className="text-xs text-gray-400 font-mono">Completed</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                {solvedCount} solved out of {totalProblemsCount} required interview problems
              </p>
            </div>

            {/* Custom styled list for problem breakdown */}
            <div className="space-y-2 text-xs pt-1">
              <div className="flex justify-between p-2 rounded-lg bg-[#080B11]/50 border border-gray-800/50">
                <span className="text-gray-400 font-mono">Easy Questions</span>
                <span className="text-emerald-400 font-bold font-mono">
                  {SQL_PROBLEMS.filter(p => p.difficulty === 'easy' && stats.solvedProblems.includes(p.id)).length} / {SQL_PROBLEMS.filter(p => p.difficulty === 'easy').length}
                </span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-[#080B11]/50 border border-gray-800/50">
                <span className="text-gray-400 font-mono">Medium Questions</span>
                <span className="text-yellow-400 font-bold font-mono">
                  {SQL_PROBLEMS.filter(p => p.difficulty === 'medium' && stats.solvedProblems.includes(p.id)).length} / {SQL_PROBLEMS.filter(p => p.difficulty === 'medium').length}
                </span>
              </div>
              <div className="flex justify-between p-2 rounded-lg bg-[#080B11]/50 border border-gray-800/50">
                <span className="text-gray-400 font-mono">Hard Questions</span>
                <span className="text-rose-400 font-bold font-mono">
                  {SQL_PROBLEMS.filter(p => p.difficulty === 'hard' && stats.solvedProblems.includes(p.id)).length} / {SQL_PROBLEMS.filter(p => p.difficulty === 'hard').length}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3">
            <button
              onClick={() => onNavigateToTab('results')}
              className="w-full bg-[#111827] hover:bg-gray-800 border border-gray-800 hover:border-gray-700 text-xs text-gray-300 font-semibold py-2 rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-colors"
            >
              <span>View Verified Results</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Card 3: Next Recommended Exercise Card (Material UI Card) */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-5 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-800/80">
              <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest font-mono">Next Recommended</span>
              <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-bold font-mono">Smart Suggestion</span>
            </div>

            <div className="space-y-4">
              <div>
                <span className={`text-[9px] font-bold font-mono uppercase px-1.5 py-0.5 rounded ${
                  nextProblem.difficulty === 'easy' 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : nextProblem.difficulty === 'medium'
                      ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                      : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                }`}>
                  {nextProblem.difficulty}
                </span>
                <h3 className="text-sm font-bold text-white mt-2 leading-snug tracking-tight">{nextProblem.title}</h3>
                <p className="text-[11px] text-gray-400 font-mono mt-1">{nextProblem.category} • {nextProblem.interviewPrepFocus}</p>
              </div>

              <div className="bg-[#080B11]/60 p-3 rounded-lg border border-gray-800/50 text-[11px] text-gray-300 leading-relaxed italic">
                "{nextProblem.description.length > 140 ? nextProblem.description.substring(0, 140) + '...' : nextProblem.description}"
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3">
            <button
              onClick={() => {
                if (onSelectProblem) {
                  onSelectProblem(nextProblem.id);
                }
                onNavigateToTab('practice-sql');
              }}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-md shadow-blue-500/10"
            >
              <span>Practice Now</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Two Columns: Modules Progress & Placement Coordinator Announcements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Column 1 & 2: SQL Placement Course Curriculum Module Progress (Material UI Card) */}
        <div className="lg:col-span-2 bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-5 pb-2 border-b border-gray-800/80">
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight uppercase font-mono">Relational Curriculum Progress</h3>
              <p className="text-[11px] text-gray-400 mt-0.5">Realize core queries with sandbox compiler testing</p>
            </div>
            <span className="text-[10px] text-gray-500 font-mono">5 Syllabus Modules</span>
          </div>

          {/* Module List with inline indicators */}
          <div className="space-y-4">
            {categoryProgress.map((mod) => {
              const Icon = mod.icon;
              return (
                <div key={mod.name} className="p-3.5 rounded-xl border border-gray-800/60 bg-[#080B11]/30 hover:bg-[#080B11]/50 transition-colors flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                  <div className="flex items-start space-x-3 flex-1 min-w-0">
                    <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg mt-0.5">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-xs font-bold text-white leading-tight font-mono">{mod.name}</h4>
                      <p className="text-[11px] text-gray-400 mt-0.5 truncate">{mod.desc}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 w-full md:w-auto">
                    {/* Progress Slider */}
                    <div className="flex-1 md:w-36 text-right">
                      <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 mb-1">
                        <span>Completion</span>
                        <span className="text-gray-300 font-bold">{mod.percent}%</span>
                      </div>
                      <div className="w-full md:w-36 bg-gray-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-1.5" style={{ width: `${mod.percent}%` }}></div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        // Find first unsolved problem in this category, if any
                        const matchingProblem = SQL_PROBLEMS.find(p => p.category === mod.name && !stats.solvedProblems.includes(p.id)) || 
                                                SQL_PROBLEMS.find(p => p.category === mod.name) || 
                                                SQL_PROBLEMS[0];
                        if (onSelectProblem) {
                          onSelectProblem(matchingProblem.id);
                        }
                        onNavigateToTab('practice-sql');
                      }}
                      className="p-1.5 bg-[#111827] hover:bg-gray-800 border border-gray-800 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                      title="Practice this module"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Column 3: Placement Coordinator Announcements & Notices (Material UI Card) */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-md">
          <div className="flex items-center justify-between mb-5 pb-2 border-b border-gray-800/80">
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight uppercase font-mono">Academic Roster & Notices</h3>
              <p className="text-[11px] text-gray-400 mt-0.5">Department Coordinator alerts</p>
            </div>
            <Calendar className="h-4 w-4 text-indigo-400" />
          </div>

          <div className="space-y-4">
            {announcements.map((ann) => (
              <div key={ann.id} className="p-3 bg-[#080B11]/40 border border-gray-800 rounded-lg flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] text-gray-500 font-mono font-bold">{ann.date}</span>
                  <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded font-mono ${
                    ann.type === 'critical'
                      ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      : ann.type === 'placement'
                        ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                        : 'bg-gray-500/10 text-gray-400 border border-gray-800'
                  }`}>
                    {ann.type}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-white tracking-tight">{ann.title}</h4>
                <p className="text-[11px] text-gray-400 leading-relaxed font-sans">{ann.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 p-3.5 bg-[#151C2C]/50 border border-blue-500/15 rounded-lg flex items-center space-x-2.5">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <p className="text-[10px] text-gray-400 font-mono">
              Next scheduled campus placement evaluation in <strong className="text-white">3 Days</strong>. Keep practicing!
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
