import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LearnSQL from './components/LearnSQL';
import QueryEditor from './components/QueryEditor';
import DatabaseViewer from './components/DatabaseViewer';
import Results from './components/Results';
import FacultyDashboard from './components/FacultyDashboard';
import Login from './components/Login';
import Welcome from './components/Welcome';
import FacultyLogin from './components/FacultyLogin';
import { SQL_PROBLEMS } from './data/problems';
import { UserStats } from './types';
import { Edit3, CheckCircle, X, ArrowLeft } from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const role = localStorage.getItem('sql_trainer_role');
    if (role === 'faculty') {
      return !!localStorage.getItem('sql_trainer_faculty_id');
    }
    return !!(localStorage.getItem('sql_trainer_username') && localStorage.getItem('sql_trainer_student_usn'));
  });

  const [isFaculty, setIsFaculty] = useState<boolean>(() => {
    return localStorage.getItem('sql_trainer_role') === 'faculty';
  });

  const [loginMode, setLoginMode] = useState<'welcome' | 'student-login' | 'faculty-login'>('welcome');

  const [activeTab, setActiveTab] = useState<string>(() => {
    const role = localStorage.getItem('sql_trainer_role');
    return role === 'faculty' ? 'faculty-dashboard' : 'dashboard';
  });
  
  // Custom Name states
  const [userName, setUserName] = useState<string>(() => {
    return localStorage.getItem('sql_trainer_username') || '';
  });
  const [isNameModalOpen, setIsNameModalOpen] = useState<boolean>(false);
  const [tempName, setTempName] = useState<string>(userName);

  const handleLoginSuccess = (credentials: {
    name: string;
    usn: string;
    section: string;
    college: string;
  }) => {
    localStorage.setItem('sql_trainer_username', credentials.name);
    localStorage.setItem('sql_trainer_student_usn', credentials.usn);
    localStorage.setItem('sql_trainer_student_section', credentials.section);
    localStorage.setItem('sql_trainer_student_college', credentials.college);
    localStorage.setItem('sql_trainer_role', 'student');
    setIsFaculty(false);
    setUserName(credentials.name);
    setTempName(credentials.name);
    setIsLoggedIn(true);
    setActiveTab('dashboard');
  };

  const handleFacultyLoginSuccess = (facultyId: string) => {
    localStorage.setItem('sql_trainer_username', 'Faculty (' + facultyId + ')');
    localStorage.setItem('sql_trainer_role', 'faculty');
    localStorage.setItem('sql_trainer_faculty_id', facultyId);
    setIsFaculty(true);
    setUserName('Faculty (' + facultyId + ')');
    setTempName('Faculty (' + facultyId + ')');
    setIsLoggedIn(true);
    setActiveTab('faculty-dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('sql_trainer_username');
    localStorage.removeItem('sql_trainer_student_usn');
    localStorage.removeItem('sql_trainer_student_section');
    localStorage.removeItem('sql_trainer_student_college');
    localStorage.removeItem('sql_trainer_role');
    localStorage.removeItem('sql_trainer_faculty_id');
    setIsLoggedIn(false);
    setIsFaculty(false);
    setLoginMode('welcome');
  };

  // Selected Problem State (for navigation from syllabus or suggestions)
  const [selectedProblemId, setSelectedProblemId] = useState<string>(SQL_PROBLEMS[0].id);

  // User stats state (keeps solved problems live)
  const [stats, setStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem('sql_trainer_stats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    
    const today = new Date().toISOString().split('T')[0];
    return {
      solvedProblems: [],
      score: 0,
      streak: 1,
      lastActiveDate: today,
      categoryProgress: {},
      dailyActivity: [
        { date: today, solved: 0, score: 0 }
      ]
    };
  });

  // Persist userName
  useEffect(() => {
    localStorage.setItem('sql_trainer_username', userName);
  }, [userName]);

  // Persist stats
  useEffect(() => {
    localStorage.setItem('sql_trainer_stats', JSON.stringify(stats));
  }, [stats]);

  // Solve problem action handler
  const handleSolveProblem = (problemId: string, points: number) => {
    if (stats.solvedProblems.includes(problemId)) return;

    const today = new Date().toISOString().split('T')[0];
    setStats(prev => {
      const updatedSolved = [...prev.solvedProblems, problemId];
      const updatedScore = prev.score + points;
      
      const updatedDaily = prev.dailyActivity.map(day => {
        if (day.date === today) {
          return {
            ...day,
            solved: day.solved + 1,
            score: day.score + points
          };
        }
        return day;
      });

      return {
        ...prev,
        solvedProblems: updatedSolved,
        score: updatedScore,
        dailyActivity: updatedDaily
      };
    });
  };

  const handleSaveName = () => {
    if (tempName.trim()) {
      setUserName(tempName.trim());
      setIsNameModalOpen(false);
    }
  };

  const handleNavigateToPractice = (problemId: string) => {
    setSelectedProblemId(problemId);
    setActiveTab('practice-sql');
  };

  if (!isLoggedIn) {
    if (loginMode === 'welcome') {
      return (
        <Welcome 
          onSelectRole={(role) => setLoginMode(role === 'student' ? 'student-login' : 'faculty-login')} 
        />
      );
    }
    if (loginMode === 'faculty-login') {
      return (
        <FacultyLogin 
          onLoginSuccess={handleFacultyLoginSuccess}
          onBack={() => setLoginMode('welcome')}
        />
      );
    }
    // student-login
    return (
      <div className="relative min-h-screen">
        <button
          onClick={() => setLoginMode('welcome')}
          className="absolute top-6 left-6 z-20 flex items-center gap-1.5 text-xs text-gray-400 hover:text-white font-mono cursor-pointer transition-all bg-[#0E1524] border border-gray-800 rounded-lg px-3.5 py-1.5 shadow-md hover:bg-gray-800"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Role Selection</span>
        </button>
        <Login onLoginSuccess={handleLoginSuccess} />
      </div>
    );
  }

  return (
    <div id="main-container" className="flex h-screen bg-[#080B11] text-gray-200 overflow-hidden font-sans select-none">
      
      {/* 1. Primary Left Navigation Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        userName={userName}
        onChangeName={() => {
          setTempName(userName);
          setIsNameModalOpen(true);
        }}
        solvedCount={stats.solvedProblems.length}
        totalCount={SQL_PROBLEMS.length}
        onLogout={handleLogout}
      />

      {/* 2. Unified Content Rendering Pane */}
      <main className="flex-1 h-full overflow-hidden flex flex-col relative">
        {activeTab === 'dashboard' && (
          <Dashboard 
            stats={stats} 
            userName={userName}
            onNavigateToTab={setActiveTab}
            onSelectProblem={setSelectedProblemId}
            onLogout={handleLogout}
          />
        )}

        {activeTab === 'learn-sql' && (
          <LearnSQL 
            onPracticeTopic={handleNavigateToPractice}
          />
        )}

        {activeTab === 'practice-sql' && (
          <QueryEditor 
            stats={stats}
            onSolveProblem={handleSolveProblem}
            selectedProblemId={selectedProblemId}
            setSelectedProblemId={setSelectedProblemId}
            setLastQueryError={() => {}}
          />
        )}

        {activeTab === 'db-viewer' && (
          <DatabaseViewer />
        )}

        {activeTab === 'results' && (
          <Results 
            stats={stats}
            onNavigateToPractice={handleNavigateToPractice}
            onNavigateToTab={setActiveTab}
          />
        )}

        {activeTab === 'faculty-dashboard' && (
          <FacultyDashboard 
            stats={stats}
            userName={userName}
          />
        )}
      </main>

      {/* 3. Student Name Customization Modal */}
      {isNameModalOpen && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#0B0F19] border border-gray-800 rounded-xl p-6 w-full max-w-md shadow-2xl relative overflow-hidden font-sans">
            <button 
              onClick={() => setIsNameModalOpen(false)}
              className="absolute right-4 top-4 text-gray-500 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-blue-600/10 p-2 rounded-lg text-blue-400">
                <Edit3 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Student ID Card</h3>
                <p className="text-[10px] text-gray-400">Identify your submissions on the Faculty Dashboard.</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono mb-1.5">Candidate Full Name</label>
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  placeholder="Enter full name..."
                  className="w-full bg-[#111827] border border-gray-800 rounded-lg px-4 py-2 text-xs text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-600 transition-colors font-mono"
                  maxLength={30}
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  onClick={() => setIsNameModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#111827] border border-gray-800 text-gray-400 hover:text-white cursor-pointer transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveName}
                  className="px-4 py-2 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/10 cursor-pointer transition-colors flex items-center gap-1"
                >
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span>Update Roster</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
