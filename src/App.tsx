/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import HomeView from './components/HomeView';
import TopicsView from './components/TopicsView';
import PracticeView from './components/PracticeView';
import MockTestView from './components/MockTestView';
import DashboardView from './components/DashboardView';

import { SQLQuestion, UserProgress, MockTestHistoryItem } from './types';
import { sqlQuestions } from './data/questions';

export default function App() {
  // Navigation State
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedQuestionId, setSelectedQuestionId] = useState<number>(1);

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('sql_placement_dark_mode');
    return saved ? saved === 'true' : true; // Default to dark mode for modern aesthetic
  });

  // User Progress State
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('sql_placement_user_progress');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // use default
      }
    }
    return {
      completedQuestionIds: [],
      starredQuestionIds: [],
      querySubmissions: {},
      streakCount: 1, // Start with 1 day
      lastActiveDate: new Date().toLocaleDateString(),
      readinessScore: 0
    };
  });

  // Mock Test History State
  const [mockTestHistory, setMockTestHistory] = useState<MockTestHistoryItem[]>(() => {
    const saved = localStorage.getItem('sql_placement_mock_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Theme Toggler Effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('sql_placement_dark_mode', String(darkMode));
  }, [darkMode]);

  // Synchronize progress to LocalStorage
  useEffect(() => {
    localStorage.setItem('sql_placement_user_progress', JSON.stringify(progress));
  }, [progress]);

  // Synchronize mock test history to LocalStorage
  useEffect(() => {
    localStorage.setItem('sql_placement_mock_history', JSON.stringify(mockTestHistory));
  }, [mockTestHistory]);

  // Handle Question Completed
  const handleQuestionCompleted = (questionId: number, userSql: string, isSuccessful: boolean) => {
    setProgress((prev) => {
      const isAlreadySolved = prev.completedQuestionIds.includes(questionId);
      const isStarred = prev.starredQuestionIds.includes(questionId);

      // Check active daily streak
      const todayStr = new Date().toLocaleDateString();
      let newStreak = prev.streakCount;
      if (isSuccessful && prev.lastActiveDate !== todayStr) {
        newStreak = prev.streakCount + 1;
      }

      // Add to completed lists if correct
      const completedList = isSuccessful
        ? (isAlreadySolved ? prev.completedQuestionIds : [...prev.completedQuestionIds, questionId])
        : prev.completedQuestionIds.filter(id => id !== questionId);

      // Save submission details
      const submissions = { ...prev.querySubmissions };
      submissions[questionId] = {
        status: isSuccessful ? 'success' : 'failed',
        userSql,
        timestamp: new Date().toLocaleString()
      };

      const updatedProgress = {
        ...prev,
        completedQuestionIds: completedList,
        querySubmissions: submissions,
        streakCount: newStreak,
        lastActiveDate: todayStr,
        readinessScore: prev.readinessScore // will compute next
      };

      // Compute readiness score
      updatedProgress.readinessScore = calculateReadinessScore(completedList, newStreak, mockTestHistory);

      return updatedProgress;
    });
  };

  // Toggle Star / Favorite
  const handleToggleStar = (questionId: number) => {
    setProgress((prev) => {
      const isStarred = prev.starredQuestionIds.includes(questionId);
      const updatedStarred = isStarred
        ? prev.starredQuestionIds.filter(id => id !== questionId)
        : [...prev.starredQuestionIds, questionId];

      return {
        ...prev,
        starredQuestionIds: updatedStarred
      };
    });
  };

  // Add Mock Test To History
  const handleTestSavedToHistory = (item: MockTestHistoryItem) => {
    setMockTestHistory((prev) => [item, ...prev]);
  };

  // Force update score on test submissions
  const handleUpdateReadinessScore = () => {
    setProgress((prev) => {
      const score = calculateReadinessScore(prev.completedQuestionIds, prev.streakCount, mockTestHistory);
      return {
        ...prev,
        readinessScore: score
      };
    });
  };

  // Clear Transcripts history
  const handleClearMockHistory = () => {
    if (confirm("Are you sure you want to delete all past mock exam scorecard transcripts? This cannot be undone.")) {
      setMockTestHistory([]);
    }
  };

  // Mathematical algorithm for placement score calculations
  const calculateReadinessScore = (solvedIds: number[], streak: number, history: MockTestHistoryItem[]) => {
    // 1. Core question completions (weighted)
    // Max 70 points
    let questionScore = 0;
    solvedIds.forEach(id => {
      const q = sqlQuestions.find(item => item.id === id);
      if (q) {
        if (q.difficulty === 'Easy') questionScore += 1;
        else if (q.difficulty === 'Medium') questionScore += 1.5;
        else if (q.difficulty === 'Hard') questionScore += 2.5;
      }
    });

    // Max theoretical score is: (40 * 1) + (40 * 1.5) + (20 * 2.5) = 40 + 60 + 50 = 150 points.
    // Scale questionScore to a maximum of 70 points:
    const scaledQuestionScore = Math.min(70, Math.round((questionScore / 150) * 70));

    // 2. Habitual streak bonus
    // Max 10 points (1 point per active streak day, capped at 10)
    const streakScore = Math.min(10, streak);

    // 3. Exam performance bonus
    // Max 20 points (Based on top mock test score: e.g. 100% on a test yields 20 points)
    const maxExamScore = history.length > 0 ? Math.max(...history.map(h => h.score)) : 0;
    const examScore = Math.round((maxExamScore / 100) * 20);

    return Math.min(100, scaledQuestionScore + streakScore + examScore);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-gray-800 dark:text-slate-100 transition-colors duration-200">
      {/* Header bar */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        progress={progress}
      />

      {/* Main Container View Router */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentTab === 'home' && (
          <HomeView
            progress={progress}
            questions={sqlQuestions}
            setCurrentTab={setCurrentTab}
            setSelectedQuestionId={setSelectedQuestionId}
          />
        )}

        {currentTab === 'topics' && (
          <TopicsView
            questions={sqlQuestions}
            progress={progress}
            onSelectQuestion={setSelectedQuestionId}
            setCurrentTab={setCurrentTab}
            onToggleStar={handleToggleStar}
          />
        )}

        {currentTab === 'practice' && (
          <PracticeView
            questions={sqlQuestions}
            selectedQuestionId={selectedQuestionId}
            setSelectedQuestionId={setSelectedQuestionId}
            progress={progress}
            onQuestionCompleted={handleQuestionCompleted}
            onToggleStar={handleToggleStar}
          />
        )}

        {currentTab === 'mock' && (
          <MockTestView
            questions={sqlQuestions}
            onTestSavedToHistory={handleTestSavedToHistory}
            onUpdateReadinessScore={handleUpdateReadinessScore}
          />
        )}

        {currentTab === 'dashboard' && (
          <DashboardView
            progress={progress}
            questions={sqlQuestions}
            mockTestHistory={mockTestHistory}
            onClearMockHistory={handleClearMockHistory}
            setCurrentTab={setCurrentTab}
            setSelectedQuestionId={setSelectedQuestionId}
          />
        )}
      </main>

      {/* Humble Footer */}
      <footer className="border-t border-gray-200 dark:border-slate-900 bg-white dark:bg-slate-900/40 py-6 text-center text-xs text-gray-400 dark:text-slate-600 transition-colors duration-200 select-none">
        <p className="font-sans">
          SQL Placement Trainer © 2026 • Made with ❤️ for placement candidates and aspiring developers.
        </p>
      </footer>
    </div>
  );
}
