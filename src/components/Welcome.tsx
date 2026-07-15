import React from 'react';
import { GraduationCap, Briefcase, Terminal, Users, Award, ShieldCheck } from 'lucide-react';

interface WelcomeProps {
  onSelectRole: (role: 'student' | 'faculty') => void;
}

export default function Welcome({ onSelectRole }: WelcomeProps) {
  return (
    <div className="min-h-screen w-full bg-[#080B11] flex flex-col items-center justify-center p-6 relative overflow-y-auto">
      {/* Background visual accents */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05),transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="w-full max-w-4xl z-10 my-8">
        
        {/* Department Banner & Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3.5 bg-blue-600/10 border border-blue-500/20 text-blue-400 rounded-2xl mb-5 shadow-inner">
            <GraduationCap className="h-12 w-12" />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
            SQL Interview & Placement Trainer
          </h1>
          
          <p className="text-xs md:text-sm text-gray-400 mt-3 font-semibold uppercase tracking-wider font-mono">
            Department of Computer Science & Engineering
          </p>
          <p className="text-[11px] md:text-xs text-blue-400 font-mono tracking-widest uppercase font-bold mt-1">
            HKBK College of Engineering, Bengaluru
          </p>
          
          <div className="w-16 h-1 bg-blue-600/50 mx-auto mt-6 rounded-full" />
          
          <p className="text-sm text-gray-300 mt-6 font-medium">
            Choose your role to continue.
          </p>
        </div>

        {/* Dynamic Role Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Student Login */}
          <div className="bg-[#0E1524] border border-gray-800 hover:border-blue-500/40 rounded-2xl p-8 shadow-xl transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl hover:shadow-blue-500/5">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-4xl">👨‍🎓</span>
                <span className="text-[10px] font-mono font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                  Student Access
                </span>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                  Student Login
                </h3>
                <p className="text-sm text-gray-400 mt-3 leading-relaxed font-sans">
                  Students can learn SQL, practice interview questions, attempt mock tests and view their progress.
                </p>
              </div>
            </div>

            <button
              onClick={() => onSelectRole('student')}
              className="mt-8 w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer font-mono flex items-center justify-center gap-2 shadow-lg shadow-blue-600/10"
            >
              <Terminal className="h-4 w-4" />
              <span>Continue as Student</span>
            </button>
          </div>

          {/* Card 2: Faculty Login */}
          <div className="bg-[#0E1524] border border-gray-800 hover:border-indigo-500/40 rounded-2xl p-8 shadow-xl transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl hover:shadow-indigo-500/5">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-4xl">👨‍🏫</span>
                <span className="text-[10px] font-mono font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
                  Faculty Access
                </span>
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-indigo-400 transition-colors">
                  Faculty Login
                </h3>
                <p className="text-sm text-gray-400 mt-3 leading-relaxed font-sans">
                  Faculty can manage questions, monitor student performance, view reports and export marks.
                </p>
              </div>
            </div>

            <button
              onClick={() => onSelectRole('faculty')}
              className="mt-8 w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer font-mono flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10"
            >
              <Users className="h-4 w-4" />
              <span>Continue as Faculty</span>
            </button>
          </div>

        </div>

        {/* Footer info text */}
        <div className="mt-16 text-center text-[11px] text-gray-500 font-mono">
          <p>© 2026 HKBK College of Engineering. All rights reserved.</p>
          <p className="mt-1 text-gray-600">Database Practice Platform & Real-Time Skill Evaluation Roster</p>
        </div>

      </div>
    </div>
  );
}
