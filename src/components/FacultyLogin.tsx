import React, { useState } from 'react';
import { ArrowLeft, KeyRound, ShieldAlert, GraduationCap, LogIn } from 'lucide-react';
import { FACULTY_AUTH } from '../data/auth';

interface FacultyLoginProps {
  onLoginSuccess: (facultyId: string) => void;
  onBack: () => void;
}

export default function FacultyLogin({ onLoginSuccess, onBack }: FacultyLoginProps) {
  const [facultyId, setFacultyId] = useState('');
  const [password, setPassword] = useState('');
  const [generalError, setGeneralError] = useState<string | null>(null);
  
  // Validation errors
  const [errors, setErrors] = useState<{ facultyId?: string; password?: string }>({});

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);
    const newErrors: { facultyId?: string; password?: string } = {};

    if (!facultyId.trim()) {
      newErrors.facultyId = 'Faculty ID is required.';
    }
    if (!password) {
      newErrors.password = 'Password is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    
    // Verify credentials
    if (facultyId.trim().toLowerCase() === FACULTY_AUTH.facultyId.toLowerCase() && password === FACULTY_AUTH.password) {
      onLoginSuccess(facultyId.trim());
    } else {
      setGeneralError('Invalid Faculty ID or Password.');
    }
  };


  return (
    <div className="min-h-screen w-full bg-[#080B11] flex items-center justify-center p-4 relative overflow-y-auto">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.06),transparent_60%)] pointer-events-none" />

      <div className="w-full max-w-md bg-[#0E1524] border border-gray-800 rounded-2xl p-8 shadow-2xl relative z-10">
        
        {/* Header section with back button */}
        <div className="flex items-center justify-between mb-6">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white font-mono cursor-pointer transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>
          
          <span className="text-[9px] font-mono font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded uppercase tracking-wider">
            Faculty Portal
          </span>
        </div>

        {/* Branding & Info */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 rounded-2xl mb-4 shadow-inner">
            <KeyRound className="h-9 w-9" />
          </div>
          <h2 className="text-xl font-extrabold text-white tracking-tight">
            Faculty Authentication
          </h2>
          <p className="text-xs text-gray-400 mt-1.5 font-sans leading-relaxed">
            Please enter your Faculty ID and password to access student performance logs and evaluations.
          </p>
        </div>

        {/* Faculty Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          
          {generalError && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-3 rounded-xl text-xs font-mono flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>{generalError}</span>
            </div>
          )}

          {/* Faculty ID */}
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono mb-2">
              Faculty ID <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={facultyId}
              onChange={(e) => {
                setFacultyId(e.target.value);
                if (errors.facultyId) setErrors((prev) => ({ ...prev, facultyId: undefined }));
                setGeneralError(null);
              }}
              placeholder="e.g. HKBK-FAC-101"
              className={`w-full bg-[#080B11] border ${
                errors.facultyId ? 'border-rose-500/50 focus:border-rose-500' : 'border-gray-800 focus:border-indigo-500'
              } rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition-colors font-mono`}
            />
            {errors.facultyId && (
              <p className="text-rose-400 text-[11px] mt-1.5 font-mono flex items-center gap-1">
                <ShieldAlert className="h-3 w-3 shrink-0" />
                <span>{errors.facultyId}</span>
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider font-mono mb-2">
              Password <span className="text-rose-500">*</span>
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                setGeneralError(null);
              }}
              placeholder="••••••••"
              className={`w-full bg-[#080B11] border ${
                errors.password ? 'border-rose-500/50 focus:border-rose-500' : 'border-gray-800 focus:border-indigo-500'
              } rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none transition-colors font-mono`}
            />
            {errors.password && (
              <p className="text-rose-400 text-[11px] mt-1.5 font-mono flex items-center gap-1">
                <ShieldAlert className="h-3 w-3 shrink-0" />
                <span>{errors.password}</span>
              </p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={onBack}
              className="w-1/3 bg-[#080B11] border border-gray-800 hover:border-gray-700 text-gray-400 hover:text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer font-mono text-center"
            >
              Cancel
            </button>
            
            <button
              type="submit"
              className="w-2/3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer font-mono flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-600/10"
            >
              <LogIn className="h-4 w-4" />
              <span>Login</span>
            </button>
          </div>

        </form>

        {/* Academic credentials note */}
        <div className="mt-8 pt-5 border-t border-gray-850 text-center">
          <p className="text-[10px] text-gray-500 leading-relaxed font-mono">
            Authorized CSE Faculty only. Unapproved access to grade rosters and candidate reports is strictly monitored.
          </p>
        </div>

      </div>
    </div>
  );
}
