import React, { useMemo } from 'react';
import { SQL_PROBLEMS } from '../data/problems';
import { UserStats } from '../types';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend 
} from 'recharts';
import { 
  CheckSquare, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  ArrowRight, 
  BookOpen, 
  Award, 
  Terminal,
  TrendingUp,
  Percent,
  Activity,
  Flame,
  Target
} from 'lucide-react';

interface ResultsProps {
  stats: UserStats;
  onNavigateToPractice: (problemId: string) => void;
  onNavigateToTab: (tab: string) => void;
}

export default function Results({ stats, onNavigateToPractice, onNavigateToTab }: ResultsProps) {
  // Topic determination helper
  const getTopicFromProblem = (prob: any) => {
    if (prob.id.includes('_where_')) return 'WHERE';
    if (prob.id.includes('_order_by_')) return 'ORDER BY';
    if (prob.id.includes('_group_by_')) return 'GROUP BY';
    return 'General';
  };

  const totalCount = SQL_PROBLEMS.length;
  const solvedCount = stats.solvedProblems.length;
  const unsolvedCount = totalCount - solvedCount;

  // List of solved problems with details
  const solvedProblems = useMemo(() => {
    return SQL_PROBLEMS.filter(p => stats.solvedProblems.includes(p.id));
  }, [stats.solvedProblems]);

  // Group stats by Topic ('WHERE', 'ORDER BY', 'GROUP BY')
  const topicStats = useMemo(() => {
    const topicsList = ['WHERE', 'ORDER BY', 'GROUP BY'];
    return topicsList.map(topic => {
      const totalInTopic = SQL_PROBLEMS.filter(p => getTopicFromProblem(p) === topic);
      const solvedInTopic = solvedProblems.filter(p => getTopicFromProblem(p) === topic);
      const totalPoints = totalInTopic.reduce((sum, p) => sum + p.points, 0);
      const solvedPoints = solvedInTopic.reduce((sum, p) => sum + p.points, 0);
      const percent = totalInTopic.length > 0 ? Math.round((solvedInTopic.length / totalInTopic.length) * 100) : 0;
      
      return {
        topic,
        total: totalInTopic.length,
        solved: solvedInTopic.length,
        totalPoints,
        solvedPoints,
        percent,
        isCompleted: solvedInTopic.length === totalInTopic.length && totalInTopic.length > 0
      };
    });
  }, [solvedProblems]);

  // 1. Completed Topics count (100% progress)
  const completedTopicsCount = useMemo(() => {
    return topicStats.filter(t => t.isCompleted).length;
  }, [topicStats]);

  // 2. Marks calculation
  const totalPointsPossible = useMemo(() => {
    return SQL_PROBLEMS.reduce((sum, p) => sum + p.points, 0);
  }, []);

  const currentPoints = useMemo(() => {
    return solvedProblems.reduce((sum, p) => sum + p.points, 0);
  }, [solvedProblems]);

  // 3. Average calculation (Average marks per solved question, and score percentage)
  const averageMarks = useMemo(() => {
    return solvedCount > 0 ? (currentPoints / solvedCount).toFixed(1) : '0';
  }, [currentPoints, solvedCount]);

  const averagePercent = useMemo(() => {
    return totalPointsPossible > 0 ? Math.round((currentPoints / totalPointsPossible) * 100) : 0;
  }, [currentPoints, totalPointsPossible]);

  // 4. Strong & Weak Topics profiling
  const strongTopicProfiling = useMemo(() => {
    if (solvedCount === 0) {
      return {
        title: 'Pending Progress',
        desc: 'Solve database problems to identify your strongest SQL clauses.'
      };
    }
    const maxPercent = Math.max(...topicStats.map(t => t.percent));
    const strongList = topicStats.filter(t => t.percent === maxPercent && t.percent > 0).map(t => t.topic);
    
    if (strongList.length === 0) {
      return { title: 'None', desc: 'No problems solved yet.' };
    }
    if (strongList.length === 3 && maxPercent === 100) {
      return {
        title: 'Mastery Achieved',
        desc: 'Incredible! You have fully mastered WHERE, ORDER BY, and GROUP BY!'
      };
    }
    return {
      title: strongList.join(', '),
      desc: `Your highest performance is in ${strongList.join(' and ')} with ${maxPercent}% completion. Keep up the high efficiency!`
    };
  }, [topicStats, solvedCount]);

  const weakTopicProfiling = useMemo(() => {
    if (solvedCount === totalCount) {
      return {
        title: 'Syllabus Mastered',
        desc: 'Excellent job! You have no weak clauses. You are fully prepared for the recruitment exams.'
      };
    }
    const incompleteTopics = topicStats.filter(t => t.percent < 100);
    if (incompleteTopics.length === 0) {
      return { title: 'None', desc: 'All clauses are fully mastered!' };
    }
    const minPercent = Math.min(...incompleteTopics.map(t => t.percent));
    const weakList = incompleteTopics.filter(t => t.percent === minPercent).map(t => t.topic);

    return {
      title: weakList.join(', '),
      desc: `Focus on practicing more ${weakList.join(' or ')} questions. Average completion is currently at ${minPercent}%.`
    };
  }, [topicStats, solvedCount, totalCount]);

  // Recharts: Pie Chart solved questions by difficulty
  const pieData = useMemo(() => {
    const easySolved = solvedProblems.filter(p => p.difficulty === 'easy').length;
    const mediumSolved = solvedProblems.filter(p => p.difficulty === 'medium').length;
    const hardSolved = solvedProblems.filter(p => p.difficulty === 'hard').length;
    
    if (solvedCount === 0) {
      return [
        { name: 'Pending Problems', value: totalCount, color: '#1F2937' }
      ];
    }
    
    return [
      { name: 'Easy', value: easySolved, color: '#10B981' },
      { name: 'Medium', value: mediumSolved, color: '#F59E0B' },
      { name: 'Hard', value: hardSolved, color: '#EF4444' }
    ].filter(item => item.value > 0);
  }, [solvedProblems, solvedCount, totalCount]);

  // Recharts: Bar Chart Solved vs Total questions per clause
  const barData = useMemo(() => {
    return topicStats.map(t => ({
      name: t.topic,
      Completed: t.solved,
      Total: t.total
    }));
  }, [topicStats]);

  // Overall Syllabus Progress percentage
  const overallPercent = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <div id="results-tab" className="p-8 overflow-y-auto h-screen bg-[#080B11] text-gray-200">
      
      {/* Header Panel */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <CheckSquare className="h-5.5 w-5.5 text-blue-500" />
            <span>Interactive Placement Analytics & Progress Dashboard</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Real-time visual diagnostic mapping of query achievements, marks ledger, and target focus areas.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#0E1524] border border-gray-800 px-4 py-2 rounded-xl">
          <Flame className="h-4 w-4 text-orange-500" />
          <span className="text-xs font-mono font-bold text-gray-300">STREAK: {stats.streak} DAYS</span>
        </div>
      </div>

      {/* Hero overall Progress Bar section */}
      <div className="bg-[#0E1524] border border-gray-800 rounded-2xl p-6 shadow-sm mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <Target className="h-48 w-48 text-blue-500" />
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
          <div>
            <h4 className="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider">Overall Syllabus Progress</h4>
            <p className="text-[11px] text-gray-400 mt-0.5">Syllabus compliance tracking across all query structures.</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-white font-mono">{overallPercent}%</span>
            <span className="text-xs text-gray-500 font-mono block">Completed ({solvedCount} / {totalCount})</span>
          </div>
        </div>
        {/* Progress Bar Component */}
        <div className="w-full bg-gray-950 h-3 rounded-full overflow-hidden border border-gray-850/60 shadow-inner flex mb-3">
          <div 
            className="bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500 h-full transition-all duration-1000 ease-out rounded-full"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
          <span>0% (Syllabus Start)</span>
          <span>50% (Midway Milestone)</span>
          <span>100% (Recruitment Ready)</span>
        </div>
      </div>

      {/* Roster of metrics cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        
        {/* Metric Card 1: Completed Topics */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Completed Topics</p>
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg">
              <BookOpen className="h-4 w-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white font-mono">{completedTopicsCount} <span className="text-xs text-gray-500">/ 3 Topics</span></h3>
            <p className="text-[10px] text-gray-400 mt-1">WHERE, ORDER BY, GROUP BY fully solved.</p>
          </div>
        </div>

        {/* Metric Card 2: Completed Questions */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Completed Questions</p>
            <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg">
              <CheckCircle className="h-4 w-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white font-mono">{solvedCount} <span className="text-xs text-gray-500">/ {totalCount} Solved</span></h3>
            <p className="text-[10px] text-gray-400 mt-1">Pending: {unsolvedCount} interactive questions.</p>
          </div>
        </div>

        {/* Metric Card 3: Marks */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Total Marks</p>
            <div className="p-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg">
              <Award className="h-4 w-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white font-mono">{currentPoints} <span className="text-xs text-gray-500">/ {totalPointsPossible} Pts</span></h3>
            <p className="text-[10px] text-gray-400 mt-1">Verified placement preparation marks ledger.</p>
          </div>
        </div>

        {/* Metric Card 4: Average */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Average efficiency</p>
            <div className="p-2 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg">
              <Percent className="h-4 w-4" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white font-mono">{averageMarks} <span className="text-xs text-gray-500">Marks / Q</span></h3>
            <p className="text-[10px] text-gray-400 mt-1">Overall correctness rate is {averagePercent}%.</p>
          </div>
        </div>

      </div>

      {/* Weak & Strong Topics diagnostic grids */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        
        {/* Strong Topics Card */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-5 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <TrendingUp className="h-20 w-20 text-emerald-500" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider">Strong Topics Profile</h4>
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight truncate mb-1">
            {strongTopicProfiling.title}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            {strongTopicProfiling.desc}
          </p>
        </div>

        {/* Weak Topics Card */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-5 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <AlertCircle className="h-20 w-20 text-amber-500" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
            <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">Weak Topics Focus</h4>
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight truncate mb-1">
            {weakTopicProfiling.title}
          </h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            {weakTopicProfiling.desc}
          </p>
        </div>

      </div>

      {/* Charts Visualization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        
        {/* Pie Chart Panel */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6 border-b border-gray-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight uppercase font-mono">Solved Distribution</h3>
              <p className="text-[11px] text-gray-400 mt-0.5">Ratio of completed tasks mapped by exam difficulty levels.</p>
            </div>
            <Activity className="h-4 w-4 text-indigo-400" />
          </div>
          <div className="h-64 w-full flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="w-full md:w-1/2 h-full min-h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry: any, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0B0F19', borderColor: '#1F2937', borderRadius: '8px' }}
                    itemStyle={{ color: '#E5E7EB', fontFamily: 'monospace', fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-full md:w-1/2 flex flex-col gap-2 justify-center">
              <span className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest block mb-1">CHART LEGEND</span>
              {solvedCount > 0 ? (
                pieData.map((entry: any, index) => (
                  <div key={index} className="flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded" style={{ backgroundColor: entry.color }} />
                      <span className="text-gray-300">{entry.name} solved</span>
                    </div>
                    <span className="text-white font-bold">{entry.value} Q</span>
                  </div>
                ))
              ) : (
                <div className="text-xs font-mono text-gray-500 italic">
                  No questions solved yet. Visual distribution will display after completing some tasks.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bar Chart Panel */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6 border-b border-gray-800 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight uppercase font-mono">Topic Progression Comparison</h3>
              <p className="text-[11px] text-gray-400 mt-0.5">Completed query challenges compared to total database problems.</p>
            </div>
            <TrendingUp className="h-4 w-4 text-blue-400" />
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={barData}
                margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
              >
                <XAxis 
                  dataKey="name" 
                  stroke="#9CA3AF" 
                  fontSize={10} 
                  tickLine={false}
                  axisLine={{ stroke: '#1F2937' }}
                  tick={{ fill: '#9CA3AF', fontFamily: 'monospace' }}
                />
                <YAxis 
                  stroke="#9CA3AF" 
                  fontSize={10} 
                  tickLine={false}
                  axisLine={{ stroke: '#1F2937' }}
                  tick={{ fill: '#9CA3AF', fontFamily: 'monospace' }}
                />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0B0F19', borderColor: '#1F2937', borderRadius: '8px' }}
                  labelStyle={{ color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'monospace', fontSize: '11px' }}
                  itemStyle={{ fontFamily: 'monospace', fontSize: '11px' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={24}
                  wrapperStyle={{ fontSize: '10px', fontFamily: 'monospace', paddingTop: '10px' }}
                />
                <Bar dataKey="Completed" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Total" fill="#1F2937" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Main Table Transcript Card */}
      <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-md mb-8">
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-gray-800">
          <div>
            <h3 className="text-sm font-bold text-white tracking-tight uppercase font-mono">Candidate SQL Academic Transcript</h3>
            <p className="text-[11px] text-gray-400 mt-0.5">Automated test harness status for individual database problems.</p>
          </div>
          <span className="text-[10px] text-gray-500 font-mono">SANDBOX VERIFIED STATUS</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-gray-800 bg-black/10 font-mono text-gray-500 uppercase text-[9px] tracking-wider">
                <th className="py-3 px-4">Problem Code</th>
                <th className="py-3 px-4">Problem Title</th>
                <th className="py-3 px-4">Topic Clause</th>
                <th className="py-3 px-4">Difficulty</th>
                <th className="py-3 px-4">Target Prep Focus</th>
                <th className="py-3 px-4 text-center">Verification Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/40 text-gray-300 font-sans">
              {SQL_PROBLEMS.map((prob) => {
                const isSolved = stats.solvedProblems.includes(prob.id);
                const topic = getTopicFromProblem(prob);
                return (
                  <tr key={prob.id} className="hover:bg-gray-900/10 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-blue-400">{prob.id.toUpperCase()}</td>
                    <td className="py-3.5 px-4 font-semibold text-white">{prob.title}</td>
                    <td className="py-3.5 px-4 font-mono text-gray-400 text-[11px]">{topic}</td>
                    <td className="py-3.5 px-4">
                      <span className={`text-[9px] font-bold font-mono px-1.5 py-0.5 rounded border uppercase tracking-wider ${
                        prob.difficulty === 'easy'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : prob.difficulty === 'medium'
                            ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                            : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        {prob.difficulty}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-gray-400 text-[11px] font-mono">{prob.interviewPrepFocus}</td>
                    <td className="py-3.5 px-4 text-center">
                      {isSolved ? (
                        <span className="inline-flex items-center gap-1 text-[9px] font-bold font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded">
                          <CheckCircle className="h-3 w-3" />
                          <span>VERIFIED PASS</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[9px] font-bold font-mono bg-gray-800 text-gray-500 px-2 py-1 rounded">
                          <span>UNSOLVED PENDING</span>
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => onNavigateToPractice(prob.id)}
                        className={`text-[10px] font-bold py-1.5 px-3 rounded-md cursor-pointer transition-all flex items-center gap-1 ml-auto ${
                          isSolved
                            ? 'bg-[#111827] border border-gray-800 text-gray-300 hover:text-white hover:border-gray-700'
                            : 'bg-blue-600 text-white hover:bg-blue-500'
                        }`}
                      >
                        <Terminal className="h-3 w-3" />
                        <span>{isSolved ? 'Review Code' : 'Solve Task'}</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Career Placement Note card */}
      <div className="bg-gradient-to-r from-blue-950/20 to-indigo-950/20 border border-blue-500/15 p-5 rounded-xl flex items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="h-11 w-11 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
            <Award className="h-5.5 w-5.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white font-mono uppercase tracking-wide">Campus Eligibility Status</h4>
            <p className="text-[11px] text-gray-400 leading-relaxed font-sans mt-0.5">
              To guarantee eligibility for forthcoming placement test keys and interview referrals at corporate partner campuses, you must maintain a pass rate of at least <strong className="text-white">70% ({Math.ceil(totalCount * 0.7)} solved problems)</strong>.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigateToTab('dashboard')}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center gap-1 cursor-pointer transition-colors shrink-0 shadow-md shadow-blue-500/10"
        >
          <span>Return to Syllabus</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

    </div>
  );
}
