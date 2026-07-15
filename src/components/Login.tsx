import React, { useState } from 'react';
import { Terminal, Award, HelpCircle, GraduationCap, ShieldAlert } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (credentials: {
    name: string;
    usn: string;
    section: string;
    college: string;
  }) => void;
}

export default function Login({ onLoginSuccess }: LoginProps) {
  const [name, setName] = useState('');
  const [usn, setUsn] = useState('');
  const [section, setSection] = useState('A');
  const [college, setCollege] = useState('HKBK College of Engineering');

  // Validation errors
  const [errors, setErrors] = useState<{ name?: string; usn?: string }>({});

  const handleStartLearning = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { name?: string; usn?: string } = {};

    if (!name.trim()) {
      newErrors.name = 'Student Name is required.';
    }
    if (!usn.trim()) {
      newErrors.usn = 'USN is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onLoginSuccess({
      name: name.trim(),
      usn: usn.trim().toUpperCase(),
      section,
      college,
    });
  };

  const handleReset = () => {
    setName('');
    setUsn('');
    setSection('A');
    setCollege('HKBK College of Engineering');
    setErrors({});
  };

  return (
    <div className="min-h-screen w-full bg-[#080B11] flex items-center justify-center p-4 relative overflow-y-auto">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.06),transparent_60%)] pointer-events-none" />

      <div className="w-full max-w-lg bg-[#0E1524] border border-gray-800 rounded-2xl p-8 shadow-2xl relative z-10">
        
        {/* Banner icon & title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-blue-600/10 border border-blue-500/20 text-blue-400 rounded-2xl mb-4 shadow-inner">
            <GraduationCap className="h-10 w-10" />
          </div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight leading-tight">
            SQL Interview & Placement Trainer
          </h1>
          <p className="text-xs text-gray-400 mt-2 font-mono uppercase tracking-wider">
            HKBK CSE DEPARTMENT PORTAL
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleStartLearning} className="space-y-6">
          
          {/* Student Name */}
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono mb-2">
              Student Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Enter your full name"
              className={`w-full bg-[#080B11] border ${
                errors.name ? 'border-rose-500/50 focus:border-rose-500' : 'border-gray-800 focus:border-blue-500'
              } rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition-colors font-mono`}
            />
            {errors.name && (
              <p className="text-rose-400 text-[11px] mt-1.5 font-mono flex items-center gap-1">
                <ShieldAlert className="h-3 w-3 shrink-0" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          {/* USN */}
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono mb-2">
              University Seat Number (USN) <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={usn}
              onChange={(e) => {
                setUsn(e.target.value);
                if (errors.usn) setErrors((prev) => ({ ...prev, usn: undefined }));
              }}
              placeholder="e.g. 1HK23CS001"
              className={`w-full bg-[#080B11] border ${
                errors.usn ? 'border-rose-500/50 focus:border-rose-500' : 'border-gray-800 focus:border-blue-500'
              } rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition-colors font-mono`}
            />
            {errors.usn && (
              <p className="text-rose-400 text-[11px] mt-1.5 font-mono flex items-center gap-1">
                <ShieldAlert className="h-3 w-3 shrink-0" />
                <span>{errors.usn}</span>
              </p>
            )}
          </div>

          {/* 2 Column grid for Section & College */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            {/* Section */}
            <div className="sm:col-span-1">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono mb-2">
                Section
              </label>
              <select
                value={section}
                onChange={(e) => setSection(e.target.value)}
                className="w-full bg-[#080B11] border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-blue-500 transition-colors font-mono cursor-pointer"
              >
                <option value="A">Section A</option>
                <option value="B">Section B</option>
                <option value="C">Section C</option>
              </select>
            </div>

            {/* College */}
            <div className="sm:col-span-2">
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono mb-2">
                College Campus
              </label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="College Name"
                className="w-full bg-[#080B11] border border-gray-800 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-blue-500 transition-colors font-mono"
              />
            </div>

          </div>

          {/* Buttons: Start Learning & Reset */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="w-full sm:w-1/3 bg-[#080B11] border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer font-mono"
            >
              Reset
            </button>
            <button
              type="submit"
              className="w-full sm:w-2/3 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer font-mono flex items-center justify-center gap-1.5 shadow-lg shadow-blue-600/10"
            >
              <Terminal className="h-4 w-4" />
              <span>Start Learning</span>
            </button>
          </div>

        </form>

        {/* Footer info */}
        <div className="mt-8 pt-6 border-t border-gray-850 text-center">
          <p className="text-[10px] text-gray-500 leading-relaxed font-mono">
            Structured Placement Evaluation Dashboard. Credentials are saved locally to authenticate exam progress.
          </p>
        </div>

      </div>
    </div>
  );
}
