/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Database, Sun, Moon, Flame, Award, BookOpen, GraduationCap, PlayCircle, TrendingUp } from 'lucide-react';
import { UserProgress } from '../types';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  progress: UserProgress;
}

export default function Header({ currentTab, setCurrentTab, darkMode, setDarkMode, progress }: HeaderProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: GraduationCap },
    { id: 'topics', label: 'Topics', icon: BookOpen },
    { id: 'practice', label: 'Practice', icon: Database },
    { id: 'mock', label: 'Mock Test', icon: PlayCircle },
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-150 dark:border-slate-900/60 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => setCurrentTab('home')}
            className="flex items-center space-x-2.5 focus:outline-none group text-left"
            id="logo-button"
          >
            <div className="p-2 bg-indigo-600 rounded-xl text-white group-hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-500/20">
              <Database className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <span className="font-sans font-extrabold text-lg tracking-tight text-gray-900 dark:text-white block leading-none">
                SQL Placement
              </span>
              <span className="font-sans text-[11px] font-medium text-indigo-600 dark:text-indigo-400 block leading-none mt-0.5">
                Trainer & Sandbox
              </span>
            </div>
          </button>

          {/* Navigation Tab Links */}
          <nav className="hidden md:flex space-x-1" aria-label="Global">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => setCurrentTab(tab.id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl font-sans text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border border-indigo-100/50 dark:border-indigo-900/30'
                      : 'text-gray-600 dark:text-slate-400 hover:bg-gray-50/80 dark:hover:bg-slate-900/40 hover:text-gray-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Items */}
          <div className="flex items-center space-x-3">
            {/* Streak Counter */}
            <div 
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-700 dark:text-amber-400"
              title="Daily Practice Streak"
              id="streak-indicator"
            >
              <Flame className="h-4 w-4 fill-amber-500 text-amber-500 animate-bounce" />
              <span className="font-sans text-xs font-bold leading-none">{progress.streakCount} Day Streak</span>
            </div>

            {/* Readiness Indicator */}
            <div 
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-700 dark:text-emerald-400"
              title="Placement Readiness Score"
              id="readiness-indicator"
            >
              <Award className="h-4 w-4 text-emerald-500" />
              <span className="font-sans text-xs font-bold leading-none">
                Readiness: {progress.readinessScore}%
              </span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-gray-500 dark:text-slate-400 hover:bg-gray-100 dark:hover:bg-slate-900/60 rounded-xl transition-all focus:outline-none border border-transparent dark:hover:border-slate-800"
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              id="theme-toggle"
            >
              {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Tab Bar */}
      <div className="md:hidden flex border-t border-gray-150 dark:border-slate-900/60 bg-white/95 dark:bg-slate-950 px-2 py-1.5 justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`mobile-nav-tab-${tab.id}`}
              onClick={() => setCurrentTab(tab.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-lg font-sans text-[10px] font-semibold transition-all ${
                isActive
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-gray-500 dark:text-slate-400'
              }`}
            >
              <Icon className="h-5 w-5 mb-0.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
