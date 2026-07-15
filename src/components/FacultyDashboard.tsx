import React, { useState } from 'react';
import { SQL_QUESTIONS } from '../data/questions';
import { UserStats } from '../types';
import { 
  GraduationCap, 
  Users, 
  AlertTriangle, 
  BarChart, 
  Database, 
  ArrowRight, 
  Search, 
  Filter, 
  BookOpen, 
  Award, 
  CheckCircle, 
  Terminal,
  Activity,
  Download
} from 'lucide-react';

interface FacultyDashboardProps {
  stats: UserStats;
  userName: string;
}

interface Submission {
  id: string;
  studentName: string;
  usn: string;
  topic: string;
  marks: number;
  date: string;
}

export default function FacultyDashboard({ stats, userName }: FacultyDashboardProps) {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [departmentFilter, setDepartmentFilter] = useState<string>('All');

  const totalCount = SQL_QUESTIONS.length;
  const userSolvedCount = stats.solvedProblems.length;

  // Generate dynamic user submissions combined with simulated cohort submissions
  const userSubmissions: Submission[] = stats.solvedProblems.map((probId) => {
    const q = SQL_QUESTIONS.find(quest => quest.id === probId);
    return {
      id: `user_sub_${probId}`,
      studentName: userName,
      usn: '1HK22CS045',
      topic: q ? q.topic : 'WHERE',
      marks: q ? q.marks : 10,
      date: 'Today 10:00'
    };
  });

  const simulatedSubmissions: Submission[] = [
    { id: 'sub_1', studentName: 'Aravind Swamy', usn: '1HK22CS001', topic: 'WHERE', marks: 10, date: '2026-07-14 10:23' },
    { id: 'sub_2', studentName: 'Ananya Hegde', usn: '1HK22CS005', topic: 'ORDER BY', marks: 20, date: '2026-07-14 11:45' },
    { id: 'sub_3', studentName: 'Vikas Patel', usn: '1HK22IS012', topic: 'GROUP BY', marks: 15, date: '2026-07-14 14:10' },
    { id: 'sub_4', studentName: 'Nisha Sharma', usn: '1HK22EC018', topic: 'WHERE', marks: 20, date: '2026-07-13 09:15' },
    { id: 'sub_5', studentName: 'Rohan Mehra', usn: '1HK22CS034', topic: 'ORDER BY', marks: 10, date: '2026-07-13 13:02' },
    { id: 'sub_6', studentName: 'Sanjay Dutt', usn: '1HK22ME009', topic: 'GROUP BY', marks: 25, date: '2026-07-13 16:40' },
    { id: 'sub_7', studentName: 'Deepika Padukone', usn: '1HK22IS007', topic: 'WHERE', marks: 30, date: '2026-07-12 11:20' },
    { id: 'sub_8', studentName: 'Aravind Swamy', usn: '1HK22CS001', topic: 'ORDER BY', marks: 20, date: '2026-07-12 15:30' },
    { id: 'sub_9', studentName: 'Ananya Hegde', usn: '1HK22CS005', topic: 'GROUP BY', marks: 35, date: '2026-07-11 10:05' },
    { id: 'sub_10', studentName: 'Vikas Patel', usn: '1HK22IS012', topic: 'WHERE', marks: 30, date: '2026-07-11 14:50' },
    { id: 'sub_11', studentName: 'Deepika Padukone', usn: '1HK22IS007', topic: 'ORDER BY', marks: 30, date: '2026-07-10 16:15' },
    { id: 'sub_12', studentName: 'Nisha Sharma', usn: '1HK22EC018', topic: 'GROUP BY', marks: 25, date: '2026-07-10 11:30' }
  ];

  const allSubmissions = [...userSubmissions, ...simulatedSubmissions];

  const filteredSubmissions = allSubmissions.filter(sub => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = 
      sub.studentName.toLowerCase().includes(term) ||
      sub.usn.toLowerCase().includes(term) ||
      sub.topic.toLowerCase().includes(term) ||
      sub.date.toLowerCase().includes(term);

    const matchesDept = departmentFilter === 'All' || 
      (departmentFilter === 'Computer Science' && (sub.usn.includes('CS') || sub.usn === '1HK22CS045')) ||
      (departmentFilter === 'Information Science' && sub.usn.includes('IS')) ||
      (departmentFilter === 'Electronics' && sub.usn.includes('EC')) ||
      (departmentFilter === 'Mechanical' && sub.usn.includes('ME'));

    return matchesSearch && matchesDept;
  });

  // Calculate static/simulated Class aggregates for overview cards
  const cohortSize = 8;
  const classAvgSolved = 14.5;
  const classAvgAccuracy = 88;
  const excellentCount = 4;

  const handleExportCSV = () => {
    const headers = ['Student Name', 'USN', 'Topic', 'Marks', 'Date'];
    const csvRows = [
      headers.join(','),
      ...filteredSubmissions.map(sub => [
        `"${sub.studentName.replace(/"/g, '""')}"`,
        `"${sub.usn.replace(/"/g, '""')}"`,
        `"${sub.topic.replace(/"/g, '""')}"`,
        sub.marks,
        `"${sub.date}"`
      ].join(','))
    ];
    const blob = new Blob([csvRows.join("\n")], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `sql_submissions_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Diagnostic SQL Error Frequency chart data
  const frequentErrors = [
    { title: 'GROUP BY Projection Mismatch', code: 'SQL-ERR-024', freq: 42, severity: 'High', description: 'Student included unaggregated SELECT columns that were missing in the GROUP BY expression.' },
    { title: 'Ambiguous Column in Multi-table JOIN', code: 'SQL-ERR-009', freq: 28, severity: 'Medium', description: 'Referenced columns like id or name without prefixing them with their respective table aliases.' },
    { title: 'Aggregates used in WHERE filtering', code: 'SQL-ERR-011', freq: 24, severity: 'High', description: 'Attempted to filter row aggregates inside a WHERE clause instead of using HAVING.' },
    { title: 'Logical Mismatch in JOIN cardinality', code: 'SQL-ERR-115', freq: 19, severity: 'Low', description: 'Utilized inner join causing rows to drop instead of left join to include unmatched rows.' }
  ];

  return (
    <div id="faculty-dashboard-tab" className="p-8 overflow-y-auto h-screen bg-[#080B11] text-gray-200 font-sans">
      
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-blue-500" />
          <span>Faculty Analytics Control Panel</span>
        </h2>
        <p className="text-xs text-gray-400 mt-1">
          Monitor class-wide relational query progress, track placement candidate readiness scores, and inspect diagnostic compile error frequencies.
        </p>
      </div>

      {/* Aggregate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        
        {/* Class Avg solved */}
        <div className="bg-[#0E1524] border border-gray-800 p-5 rounded-xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Class Size</p>
            <p className="text-xl font-bold text-white font-mono">{cohortSize} <span className="text-xs text-gray-500">Students</span></p>
          </div>
        </div>

        {/* Average solved rate */}
        <div className="bg-[#0E1524] border border-gray-800 p-5 rounded-xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Class Solved Average</p>
            <p className="text-xl font-bold text-white font-mono">{classAvgSolved} <span className="text-xs text-gray-500">/ {totalCount} Tasks</span></p>
          </div>
        </div>

        {/* average accuracy */}
        <div className="bg-[#0E1524] border border-gray-800 p-5 rounded-xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Average Accuracy</p>
            <p className="text-xl font-bold text-white font-mono">{classAvgAccuracy}% <span className="text-xs text-gray-500">Correctness</span></p>
          </div>
        </div>

        {/* excellent candidates */}
        <div className="bg-[#0E1524] border border-gray-800 p-5 rounded-xl shadow-sm flex items-center space-x-4">
          <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-xl">
            <Award className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Placement Ready Candidates</p>
            <p className="text-xl font-bold text-white font-mono">{excellentCount} <span className="text-xs text-gray-500">Students</span></p>
          </div>
        </div>

      </div>

      {/* Roster & Errors Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Left Column: Gradebook and Roster (Material UI Card) */}
        <div className="lg:col-span-2 bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-2 border-b border-gray-800">
              <div>
                <h3 className="text-sm font-bold text-white uppercase font-mono">SQL Submission Logs</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Live student submissions with exact scoring details.</p>
              </div>
              
              {/* Controls */}
              <div className="flex items-center gap-2 text-xs font-mono">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-500" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search Name, USN, Topic..."
                    className="bg-[#080B11] border border-gray-800 rounded-lg pl-8 pr-3 py-1.5 text-[10.5px] text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-600 font-mono w-52"
                  />
                </div>

                <select
                  value={departmentFilter}
                  onChange={(e) => setDepartmentFilter(e.target.value)}
                  className="bg-[#080B11] border border-gray-800 rounded-lg px-2.5 py-1.5 text-[10.5px] text-gray-400 focus:outline-none focus:border-blue-600"
                >
                  <option value="All">All Departments</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Science">Information Science</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Mechanical">Mechanical</option>
                </select>

                <button
                  onClick={handleExportCSV}
                  className="bg-emerald-650 hover:bg-emerald-600 text-white font-bold text-[10.5px] px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-md shadow-emerald-600/10 cursor-pointer border border-emerald-500/20"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Roster Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-gray-850 bg-black/10 font-mono text-gray-500 uppercase text-[9px] tracking-wider">
                    <th className="py-2.5 px-3">Student Name</th>
                    <th className="py-2.5 px-3">USN</th>
                    <th className="py-2.5 px-3">Topic</th>
                    <th className="py-2.5 px-3 text-center">Marks</th>
                    <th className="py-2.5 px-3 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-850/40 text-gray-300 font-sans">
                  {filteredSubmissions.map((sub) => {
                    const isCurrentUser = sub.id.startsWith('user_sub_');
                    return (
                      <tr key={sub.id} className={`hover:bg-gray-900/15 transition-colors ${isCurrentUser ? 'bg-blue-600/5 font-semibold' : ''}`}>
                        <td className="py-3 px-3 flex items-center space-x-2">
                          <div className={`h-6 w-6 rounded-full flex items-center justify-center font-bold text-[10px] text-white ${isCurrentUser ? 'bg-blue-600' : 'bg-gray-800'}`}>
                            {sub.studentName.substring(0,2)}
                          </div>
                          <div>
                            <span className="text-white font-medium block">{sub.studentName}</span>
                            {isCurrentUser && <span className="text-[8px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1 rounded uppercase font-mono font-bold">You</span>}
                          </div>
                        </td>
                        <td className="py-3 px-3 font-mono text-gray-400 text-[11px]">{sub.usn}</td>
                        <td className="py-3 px-3 font-mono text-blue-400 text-[11px] font-bold">{sub.topic}</td>
                        <td className="py-3 px-3 text-center font-mono text-white font-bold">{sub.marks}</td>
                        <td className="py-3 px-3 text-right text-gray-500 font-mono text-[10px]">{sub.date}</td>
                      </tr>
                    );
                  })}
                  {filteredSubmissions.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-gray-500 font-mono">
                        No student submissions found matching criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-blue-950/10 border border-blue-900/15 rounded-lg flex items-center justify-between text-xs text-gray-400">
            <span>Student list displays dynamic compiler state syncing. Complete practicing more tasks to shift status values live.</span>
            <span className="text-[10px] text-blue-400 font-mono font-bold">Section Roster Sync: Live</span>
          </div>
        </div>

        {/* Right Column: SQL compile error frequencies (Material UI Card) */}
        <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5 pb-2 border-b border-gray-800">
              <div>
                <h3 className="text-sm font-bold text-white uppercase font-mono">SQL Syntax Error Frequency</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Automated compiler failure tracking logs.</p>
              </div>
              <AlertTriangle className="h-4.5 w-4.5 text-yellow-500" />
            </div>

            {/* Error Lists */}
            <div className="space-y-4">
              {frequentErrors.map((err) => (
                <div key={err.code} className="p-3 bg-[#080B11]/50 border border-gray-800 rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-red-400 font-mono font-bold bg-red-500/10 border border-red-500/20 px-1.5 rounded uppercase">
                      {err.severity} SEVERITY
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono font-bold">{err.code}</span>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-bold text-white font-mono leading-tight">{err.title}</h4>
                    <p className="text-[10.5px] text-gray-400 mt-1 leading-relaxed font-sans">{err.description}</p>
                  </div>

                  {/* Frequency meter */}
                  <div>
                    <div className="flex items-center justify-between text-[9px] font-mono text-gray-500 mb-0.5">
                      <span>Cohort Error Count</span>
                      <span className="text-white font-bold">{err.freq} Failures</span>
                    </div>
                    <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
                      <div className="bg-red-500 h-1 animate-pulse" style={{ width: `${(err.freq / 50) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 p-3 bg-red-950/10 border border-red-500/10 rounded-lg flex items-center space-x-2 text-[11px] text-red-400">
            <span className="h-1.5 w-1.5 bg-red-500 rounded-full animate-pulse flex-shrink-0"></span>
            <span>Compiler recommends scheduling a CTE and aggregate diagnostic workshop before Mock Tests.</span>
          </div>
        </div>

      </div>

    </div>
  );
}
