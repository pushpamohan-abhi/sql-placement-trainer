import React from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Terminal, 
  Database, 
  CheckSquare, 
  GraduationCap, 
  User,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  userName: string;
  onChangeName: () => void;
  solvedCount: number;
  totalCount: number;
  onLogout?: () => void;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  userName, 
  onChangeName,
  solvedCount,
  totalCount,
  onLogout
}: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'learn-sql', label: 'Learn SQL', icon: BookOpen },
    { id: 'practice-sql', label: 'Practice SQL', icon: Terminal },
    { id: 'db-viewer', label: 'Database Viewer', icon: Database },
    { id: 'results', label: 'My Progress', icon: CheckSquare },
    { id: 'faculty-dashboard', label: 'Faculty Portal', icon: GraduationCap }
  ];

  const completionPercent = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <div id="app-sidebar" className="w-64 bg-[#0A0D14] text-gray-300 border-r border-gray-800 flex flex-col h-screen font-sans">
      {/* Brand Header resembling Material design elevation header */}
      <div className="p-6 border-b border-gray-800 bg-[#0C101B] flex items-center space-x-3">
        <div className="bg-blue-600 p-2 rounded-lg flex items-center justify-center text-white shadow-md shadow-blue-500/20">
          <GraduationCap className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xs font-bold tracking-wider text-white uppercase font-mono">SQL PLACEMENT</h1>
          <p className="text-[9px] text-blue-400 font-mono tracking-widest font-bold">PORTAL v2.0</p>
        </div>
      </div>

      {/* Student Profile Card (Material card aesthetics) */}
      <div className="m-4 p-4 rounded-xl border border-gray-800 bg-[#0E1524] shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white shadow-inner text-sm uppercase">
            {userName.substring(0, 2)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-white truncate max-w-[110px]">{userName}</p>
              <button 
                onClick={onChangeName}
                className="text-[10px] text-blue-400 hover:text-blue-300 font-mono cursor-pointer"
              >
                Edit
              </button>
            </div>
            <p className="text-[10px] text-gray-400 font-mono">CSE Department</p>
          </div>
        </div>

        {/* Minimal Progress representation without points/streak */}
        <div className="mt-3 pt-3 border-t border-gray-800/80">
          <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 mb-1">
            <span>Syllabus Progress</span>
            <span className="text-white font-bold">{solvedCount}/{totalCount} Done</span>
          </div>
          <div className="w-full bg-gray-800 h-1 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-1" style={{ width: `${completionPercent}%` }}></div>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        <p className="px-2 text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-2 font-mono">Navigation</p>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium tracking-tight transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-blue-600/15 text-blue-400 border border-blue-500/20 font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-[#0F1524] border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`h-4 w-4 ${isActive ? 'text-blue-400' : 'text-gray-400'}`} />
                <span>{item.label}</span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Logout button */}
      {onLogout && (
        <div className="px-4 py-2 border-t border-gray-800/60">
          <button
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-xs font-semibold text-rose-400 hover:text-white hover:bg-rose-600/10 border border-transparent hover:border-rose-500/25 transition-all duration-150 cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout Portal</span>
          </button>
        </div>
      )}

      {/* System info footer */}
      <div className="p-4 border-t border-gray-800 bg-[#070A10] text-center">
        <div className="flex items-center justify-center space-x-1.5 text-[9px] text-blue-400 font-mono mb-1">
          <span className="h-1.5 w-1.5 bg-blue-500 rounded-full animate-pulse"></span>
          <span>SANDBOX ONLINE</span>
        </div>
        <p className="text-[9px] text-gray-500 font-mono">SQLite-Compliant Engine</p>
      </div>
    </div>
  );
}
