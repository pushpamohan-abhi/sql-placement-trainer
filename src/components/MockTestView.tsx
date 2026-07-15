/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Play, Clock, Award, CheckCircle, AlertCircle, XCircle, ChevronLeft, ChevronRight, Send, RotateCcw, Table, Eye, Database } from 'lucide-react';
import { SQLQuestion, MockTest, MockTestQuestion, MockTestHistoryItem } from '../types';
import { executeQuery, areResultsEquivalent } from '../lib/sqlEngine';

interface MockTestViewProps {
  questions: SQLQuestion[];
  onTestSavedToHistory: (historyItem: MockTestHistoryItem) => void;
  onUpdateReadinessScore: () => void;
}

export default function MockTestView({ questions, onTestSavedToHistory, onUpdateReadinessScore }: MockTestViewProps) {
  // Navigation & high-level states: 'setup' | 'testing' | 'results'
  const [testState, setTestState] = useState<'setup' | 'testing' | 'results'>('setup');
  
  // Test configuration state
  const [duration, setDuration] = useState<number>(30); // 30 mins
  const [difficultyMix, setDifficultyMix] = useState<'Mixed' | 'Easy' | 'Medium' | 'Hard'>('Mixed');

  // Active mock test details
  const [activeTest, setActiveTest] = useState<MockTest | null>(null);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);

  // Active editor sql
  const [editorSql, setEditorSql] = useState('');
  const [testQueryOutput, setTestQueryOutput] = useState<{ success: boolean; data?: any; error?: string } | null>(null);

  // Countdown timer reference
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup timers
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Timer runner
  useEffect(() => {
    if (testState === 'testing' && activeTest && !activeTest.isSubmitted) {
      timerRef.current = setInterval(() => {
        setActiveTest((prev) => {
          if (!prev) return null;
          if (prev.timeRemainingSeconds <= 1) {
            // Out of time! Force submit
            clearInterval(timerRef.current!);
            setTimeout(() => handleForceSubmit(), 10);
            return { ...prev, timeRemainingSeconds: 0 };
          }
          return { ...prev, timeRemainingSeconds: prev.timeRemainingSeconds - 1 };
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [testState]);

  // Synchronize editor SQL on question swap inside the exam
  useEffect(() => {
    if (activeTest && testState === 'testing') {
      const activeQ = activeTest.questions[activeQuestionIndex];
      setEditorSql(activeQ.userAnswer || '-- Write query for this exam question\n');
      setTestQueryOutput(null);
    }
  }, [activeQuestionIndex, testState]);

  // Setup / Start Exam
  const handleStartExam = () => {
    // Select 10 questions based on difficulty
    let pool = [...questions];
    if (difficultyMix !== 'Mixed') {
      pool = pool.filter(q => q.difficulty === difficultyMix);
    }

    // Shuffle pool and slice 10
    const shuffled = pool.sort(() => 0.5 - Math.random());
    const selectedQuestions = shuffled.slice(0, 10).sort((a, b) => a.id - b.id);

    // Build MockTest state
    const testQuestions: MockTestQuestion[] = selectedQuestions.map(q => ({
      questionId: q.id,
      userAnswer: q.initialCode || `-- Write query for Q${q.id}\n`,
      isCompleted: false,
      isFlagged: false
    }));

    const newTest: MockTest = {
      id: `test-${Date.now()}`,
      title: `${difficultyMix} SQL Speed Mock Exam`,
      durationMinutes: duration,
      timeRemainingSeconds: duration * 60,
      difficulty: difficultyMix,
      questions: testQuestions,
      isSubmitted: false
    };

    setActiveTest(newTest);
    setActiveQuestionIndex(0);
    setTestState('testing');
  };

  // Run code inside mock test
  const handleRunCode = () => {
    if (!activeTest) return;
    const currentQId = activeTest.questions[activeQuestionIndex].questionId;
    const q = questions.find(item => item.id === currentQId)!;

    try {
      const result = executeQuery(editorSql, q.correctSql);
      if (result.success) {
        setTestQueryOutput({ success: true, data: result });
      } else {
        setTestQueryOutput({ success: false, error: result.error });
      }
    } catch (err: any) {
      setTestQueryOutput({ success: false, error: err.message || 'Syntax Error' });
    }
  };

  // Save current query answer & flag state
  const handleSaveAnswer = (flagChange?: boolean) => {
    if (!activeTest) return;

    setActiveTest((prev) => {
      if (!prev) return null;
      const updatedQs = [...prev.questions];
      
      const q = updatedQs[activeQuestionIndex];
      updatedQs[activeQuestionIndex] = {
        ...q,
        userAnswer: editorSql,
        isCompleted: editorSql.trim() !== '' && !editorSql.includes('-- Write query for'),
        isFlagged: flagChange ? !q.isFlagged : q.isFlagged
      };

      return {
        ...prev,
        questions: updatedQs
      };
    });
  };

  // Triggered when clock hits 0
  const handleForceSubmit = () => {
    alert("Time is up! Your mock exam is being submitted automatically.");
    submitExam();
  };

  // Manual submission confirmation
  const handleManualSubmit = () => {
    const unansweredCount = activeTest?.questions.filter(q => !q.isCompleted).length || 0;
    const msg = unansweredCount > 0 
      ? `You have ${unansweredCount} unanswered questions. Are you sure you want to submit your exam?`
      : "Are you sure you want to submit your mock exam?";

    if (confirm(msg)) {
      submitExam();
    }
  };

  // Score computation and reporting
  const submitExam = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    setActiveTest((prev) => {
      if (!prev) return null;

      let correctCount = 0;
      const totalCount = prev.questions.length;

      // Evaluate each question
      prev.questions.forEach((testQ) => {
        const fullQ = questions.find(q => q.id === testQ.questionId)!;
        const answer = testQ.userAnswer;

        try {
          const runRes = executeQuery(answer, fullQ.correctSql);
          // Run canonical fallback query execution
          const correctRes = executeQuery(fullQ.correctSql, fullQ.correctSql);

          let isCorrect = false;
          if (runRes.success && correctRes.success) {
            const hasOrderBy = /order\s+by/i.test(fullQ.correctSql);
            isCorrect = areResultsEquivalent(runRes, correctRes, hasOrderBy);
          } else {
            // Direct text match fallback
            if (answer.toLowerCase().replace(/\s+/g, '').replace(/;+$/, '') === 
                fullQ.correctSql.toLowerCase().replace(/\s+/g, '').replace(/;+$/, '')) {
              isCorrect = true;
            }
          }

          if (isCorrect) correctCount++;
        } catch (e) {
          // incorrect
        }
      });

      const scorePct = Math.round((correctCount / totalCount) * 100);
      const timeTakenMins = Math.round((prev.durationMinutes * 60 - prev.timeRemainingSeconds) / 60) || 1;

      // Build history log
      const historyItem: MockTestHistoryItem = {
        id: prev.id,
        title: prev.title,
        date: new Date().toLocaleDateString(),
        score: scorePct,
        difficulty: prev.difficulty,
        timeTakenMinutes: timeTakenMins
      };

      // Trigger callbacks
      setTimeout(() => {
        onTestSavedToHistory(historyItem);
        onUpdateReadinessScore();
      }, 50);

      // Transition views
      setTestState('results');

      return {
        ...prev,
        isSubmitted: true,
        score: scorePct,
        correctCount,
        totalCount,
        submittedAt: new Date().toLocaleDateString()
      };
    });
  };

  const getTimerDisplay = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const isTimerCritical = activeTest ? activeTest.timeRemainingSeconds < 300 : false; // under 5 mins

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* 1. SETUP SCREEN */}
      {testState === 'setup' && (
        <div className="max-w-xl mx-auto bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl shadow-md p-8 text-center space-y-6 backdrop-blur-sm animate-fade-in" id="test-setup-card">
          <div className="mx-auto w-16 h-16 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Clock className="h-8 w-8 animate-pulse" />
          </div>

          <div className="space-y-2">
            <h2 className="font-sans font-extrabold text-2xl text-gray-900 dark:text-white">Configure Your Mock Exam</h2>
            <p className="font-sans text-xs text-gray-500 dark:text-slate-400">
              Test your speed under pressure. Select a difficulty level and duration. We will compile 10 randomized SQL placement challenges matching your configuration.
            </p>
          </div>

          {/* Setup controls */}
          <div className="space-y-4 text-left pt-2">
            {/* Difficulty Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Difficulty Setting</label>
              <div className="grid grid-cols-4 gap-2">
                {(['Mixed', 'Easy', 'Medium', 'Hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    id={`setup-diff-${diff.toLowerCase()}`}
                    onClick={() => setDifficultyMix(diff)}
                    className={`px-3 py-2.5 border rounded-xl font-sans text-xs font-bold transition-all cursor-pointer text-center ${
                      difficultyMix === diff
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : 'bg-white/90 dark:bg-slate-900/40 border-gray-200/40 dark:border-slate-800/80 text-gray-750 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Exam Timer</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 15, label: '15 Minutes' },
                  { value: 30, label: '30 Minutes' },
                  { value: 45, label: '45 Minutes' }
                ].map((dur) => (
                  <button
                    key={dur.value}
                    id={`setup-duration-${dur.value}`}
                    onClick={() => setDuration(dur.value)}
                    className={`px-3 py-2.5 border rounded-xl font-sans text-xs font-bold transition-all cursor-pointer text-center ${
                      duration === dur.value
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                        : 'bg-white/90 dark:bg-slate-900/40 border-gray-200/40 dark:border-slate-800/80 text-gray-750 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    {dur.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleStartExam}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-sm font-semibold rounded-xl transition-all shadow-md cursor-pointer focus:outline-none"
            id="start-exam-submit-btn"
          >
            Start Speed Mock Exam
          </button>
        </div>
      )}

      {/* 2. EXAM TESTING ROOM */}
      {testState === 'testing' && activeTest && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-[calc(100vh-12rem)]" id="testing-room-container">
          
          {/* LEFT COLUMN: Question Navigator Sidebar */}
          <div className="lg:col-span-1 bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm backdrop-blur-sm">
            <div className="space-y-4">
              {/* Header Timer info */}
              <div className={`p-4 rounded-xl flex items-center justify-between border ${
                isTimerCritical 
                  ? 'bg-rose-500/10 border-rose-500/25 text-rose-700 dark:text-rose-400' 
                  : 'bg-indigo-500/5 dark:bg-indigo-950/10 border-indigo-500/20 text-indigo-700 dark:text-indigo-400'
              }`} id="exam-timer-card">
                <div className="flex items-center space-x-2">
                  <Clock className={`h-5 w-5 ${isTimerCritical ? 'animate-pulse' : ''}`} />
                  <span className="font-sans text-xs font-bold uppercase tracking-wider">Time Remaining</span>
                </div>
                <span className="font-mono font-extrabold text-lg tracking-tight">
                  {getTimerDisplay(activeTest.timeRemainingSeconds)}
                </span>
              </div>

              {/* Grid of question trackers */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Question Tracker</span>
                <div className="grid grid-cols-5 gap-2">
                  {activeTest.questions.map((q, idx) => {
                    const isSelected = activeQuestionIndex === idx;
                    const isCompleted = q.isCompleted;
                    const isFlagged = q.isFlagged;

                    let btnClass = 'border-gray-200/50 dark:border-slate-800 hover:bg-gray-100/50 dark:hover:bg-slate-800 text-gray-600 dark:text-slate-400';
                    if (isSelected) {
                      btnClass = 'bg-indigo-600 border-indigo-600 text-white shadow-sm';
                    } else if (isFlagged) {
                      btnClass = 'bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-400';
                    } else if (isCompleted) {
                      btnClass = 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-400';
                    }

                    return (
                      <button
                        key={idx}
                        id={`tracker-q-${idx}`}
                        onClick={() => {
                          handleSaveAnswer(); // auto-save current
                          setActiveQuestionIndex(idx);
                        }}
                        className={`py-2 border rounded-xl font-mono text-xs font-bold cursor-pointer transition-all ${btnClass}`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Submission Anchor */}
            <div className="pt-4 border-t border-gray-150 dark:border-slate-800/80 mt-4">
              <button
                onClick={handleManualSubmit}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-md inline-flex items-center justify-center space-x-2 cursor-pointer focus:outline-none"
                id="exam-manual-submit-btn"
              >
                <Send className="h-4 w-4" />
                <span>Submit Exam Paper</span>
              </button>
            </div>
          </div>

          {/* MIDDLE/RIGHT: Code Panel & Playground Area */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left: Active Question Details */}
            {(() => {
              const activeQId = activeTest.questions[activeQuestionIndex].questionId;
              const q = questions.find(item => item.id === activeQId)!;
              const isFlagged = activeTest.questions[activeQuestionIndex].isFlagged;

              return (
                <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-5 flex flex-col justify-between shadow-sm backdrop-blur-sm">
                  <div className="space-y-4">
                    {/* Header line */}
                    <div className="flex justify-between items-center pb-2 border-b border-gray-100 dark:border-slate-800/60">
                      <span className="font-mono text-xs font-bold text-gray-400">Exam Question #{activeQuestionIndex + 1}</span>
                      {/* Flag review button */}
                      <button
                        onClick={() => handleSaveAnswer(true)}
                        className={`text-xs font-bold font-sans px-2.5 py-1.5 rounded-xl border transition-all cursor-pointer ${
                          isFlagged
                            ? 'bg-amber-600 border-amber-600 text-white'
                            : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-500 hover:text-gray-900'
                        }`}
                        id="flag-review-btn"
                      >
                        {isFlagged ? 'Flagged for Review' : 'Flag for Review'}
                      </button>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-sans font-extrabold text-base text-gray-900 dark:text-white">{q.title}</h3>
                      <p className="font-sans text-xs text-gray-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                        {q.question}
                      </p>
                    </div>

                    {/* Simple Table visualizer helper inside exam */}
                    <div className="p-3.5 bg-gray-50/50 dark:bg-slate-950/40 rounded-xl border border-gray-100/40 dark:border-slate-800/80 space-y-2">
                      <span className="font-sans text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Recommended Tables Involved</span>
                      <div className="flex flex-wrap gap-1.5">
                        {['Customers', 'Orders', 'Products', 'Employees', 'Departments'].map(t => {
                          const isRelevant = q.question.toLowerCase().includes(t.toLowerCase()) || q.correctSql.toLowerCase().includes(t.toLowerCase());
                          return isRelevant ? (
                            <span key={t} className="px-2 py-0.5 bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 rounded-lg text-[10px] font-bold font-mono border border-indigo-500/15">
                              {t}
                            </span>
                          ) : null;
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Foot Navigation */}
                  <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-slate-800/60 mt-4 select-none">
                    <button
                      onClick={() => {
                        handleSaveAnswer();
                        setActiveQuestionIndex(prev => Math.max(0, prev - 1));
                      }}
                      disabled={activeQuestionIndex === 0}
                      className="px-3.5 py-1.5 bg-gray-50 hover:bg-gray-100 dark:bg-slate-850 dark:hover:bg-slate-800 border border-gray-200/10 dark:border-slate-800 rounded-xl text-xs font-bold text-gray-600 dark:text-slate-300 disabled:opacity-40 cursor-pointer transition-colors"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => {
                        handleSaveAnswer();
                        setActiveQuestionIndex(prev => Math.min(activeTest.questions.length - 1, prev + 1));
                      }}
                      disabled={activeQuestionIndex === activeTest.questions.length - 1}
                      className="px-3.5 py-1.5 bg-gray-50 hover:bg-gray-100 dark:bg-slate-850 dark:hover:bg-slate-800 border border-gray-200/10 dark:border-slate-800 rounded-xl text-xs font-bold text-gray-600 dark:text-slate-300 disabled:opacity-40 cursor-pointer transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* Right: Code Editor & Result */}
            <div className="bg-slate-950/90 border border-slate-900 rounded-2xl overflow-hidden flex flex-col justify-between text-white shadow-xl min-h-[350px] backdrop-blur-sm">
              {/* Header */}
              <div className="px-4 py-2.5 bg-slate-900/80 border-b border-slate-950 text-slate-400 font-mono text-xs flex justify-between items-center select-none">
                <span>query_editor.sql</span>
                <span className="text-[10px] bg-indigo-950 text-indigo-400 px-1.5 py-0.5 rounded font-sans font-bold">Sandbox Mode</span>
              </div>

              {/* Code TextArea */}
              <div className="flex-1 flex border-b border-slate-950">
                <textarea
                  value={editorSql}
                  onChange={(e) => setEditorSql(e.target.value)}
                  className="flex-1 p-3 bg-slate-950 text-emerald-400 font-mono text-sm leading-6 focus:outline-none resize-none placeholder-slate-700"
                  spellCheck={false}
                  placeholder="-- Type your query answer..."
                />
              </div>

              {/* Action and Output area */}
              <div className="p-3.5 bg-slate-900/85 space-y-3">
                <div className="flex items-center justify-between">
                  <button
                    onClick={handleRunCode}
                    className="flex items-center space-x-1.5 px-4.5 py-2 bg-slate-800 hover:bg-slate-750 text-slate-100 rounded-xl text-xs font-bold transition-all cursor-pointer focus:outline-none"
                    id="exam-run-code-btn"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    <span>Run Query</span>
                  </button>

                  <button
                    onClick={() => handleSaveAnswer()}
                    className="px-4.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl cursor-pointer focus:outline-none"
                    id="exam-save-answer-btn"
                  >
                    Save Answer
                  </button>
                </div>

                {/* Micro Sandbox output */}
                {testQueryOutput && (
                  <div className="border border-slate-950 bg-slate-950/80 p-3.5 rounded-xl max-h-[140px] overflow-y-auto scrollbar-hide font-mono text-xs text-slate-300">
                    {testQueryOutput.success ? (
                      <div className="space-y-1">
                        <div className="text-[10px] text-slate-500 font-sans font-bold uppercase">Rows Returned successfully:</div>
                        <div className="overflow-x-auto scrollbar-hide">
                          <table className="w-full text-left">
                            <thead>
                              <tr className="text-slate-400 border-b border-slate-950">
                                {testQueryOutput.data.columns.slice(0, 3).map((c: string) => (
                                  <th key={c} className="pr-2">{c}</th>
                                ))}
                                {testQueryOutput.data.columns.length > 3 && <th>...</th>}
                              </tr>
                            </thead>
                            <tbody>
                              {testQueryOutput.data.rows.slice(0, 2).map((r: any, idx: number) => (
                                <tr key={idx}>
                                  {testQueryOutput.data.columns.slice(0, 3).map((c: string) => (
                                    <td key={c} className="pr-2 text-slate-450 truncate max-w-[80px]">{String(r[c])}</td>
                                  ))}
                                  {testQueryOutput.data.columns.length > 3 && <td>...</td>}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    ) : (
                      <div className="text-rose-450">
                        <span className="font-bold">Execution Error:</span> {testQueryOutput.error}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 3. REPORT CARD / SCORECARD SCREEN */}
      {testState === 'results' && activeTest && (
        <div className="max-w-3xl mx-auto bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl shadow-md overflow-hidden p-6 md:p-8 space-y-6 backdrop-blur-sm animate-fade-in" id="scorecard-container">
          
          {/* Header block */}
          <div className="text-center space-y-4 pb-6 border-b border-gray-150 dark:border-slate-800/80">
            <div className="mx-auto w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-sans">
              <Award className="h-8 w-8" />
            </div>
            
            <div className="space-y-1">
              <h2 className="font-sans font-extrabold text-2xl text-gray-900 dark:text-white">Mock Exam Completed!</h2>
              <p className="font-sans text-xs text-gray-500 dark:text-slate-400">Here is your comprehensive SQL technical screening performance evaluation.</p>
            </div>

            {/* Big circular score gauge */}
            <div className="pt-2 flex justify-center items-center space-x-6">
              <div className="text-center">
                <span className="font-mono font-extrabold text-5xl text-gray-900 dark:text-white">{activeTest.score}%</span>
                <span className="block font-sans text-xs font-bold text-gray-400 uppercase tracking-wider mt-1">Accuracy Score</span>
              </div>
              <div className="h-10 w-px bg-gray-200/80 dark:bg-slate-800"></div>
              <div className="text-left text-xs space-y-1 text-gray-500 dark:text-slate-400 font-sans font-semibold">
                <div>Correct Answers: <span className="text-emerald-600 dark:text-emerald-400">{activeTest.correctCount} / {activeTest.totalCount}</span></div>
                <div>Difficulty: <span className="text-gray-700 dark:text-slate-300">{activeTest.difficulty}</span></div>
                <div>Submitted: <span className="text-gray-700 dark:text-slate-300">{activeTest.submittedAt}</span></div>
              </div>
            </div>
          </div>

          {/* Question-by-question review results */}
          <div className="space-y-3.5">
            <h3 className="font-sans font-bold text-base text-gray-900 dark:text-white">Exam Review Booklet</h3>
            
            <div className="space-y-2.5">
              {activeTest.questions.map((testQ, idx) => {
                const fullQ = questions.find(q => q.id === testQ.questionId)!;
                let isAnswerCorrect = false;

                try {
                  const runRes = executeQuery(testQ.userAnswer, fullQ.correctSql);
                  const correctRes = executeQuery(fullQ.correctSql, fullQ.correctSql);
                  
                  if (runRes.success && correctRes.success) {
                    const hasOrderBy = /order\s+by/i.test(fullQ.correctSql);
                    isAnswerCorrect = areResultsEquivalent(runRes, correctRes, hasOrderBy);
                  } else {
                    if (testQ.userAnswer.toLowerCase().replace(/\s+/g, '').replace(/;+$/, '') === 
                        fullQ.correctSql.toLowerCase().replace(/\s+/g, '').replace(/;+$/, '')) {
                      isAnswerCorrect = true;
                    }
                  }
                } catch (e) {
                  // error
                }

                return (
                  <div 
                    key={idx}
                    className="p-4 bg-gray-50/50 dark:bg-slate-950/20 rounded-xl border border-gray-150 dark:border-slate-800/80 flex items-center justify-between animate-fade-in"
                    id={`review-question-${idx}`}
                  >
                    <div className="space-y-1 pr-4">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs text-gray-400 font-bold">#{idx + 1}</span>
                        <h4 className="font-sans font-bold text-sm text-gray-900 dark:text-slate-200">{fullQ.title}</h4>
                      </div>
                      <p className="font-sans text-xs text-gray-500 dark:text-slate-400 max-w-lg truncate">{fullQ.question}</p>
                    </div>

                    <div className="flex items-center space-x-3">
                      {isAnswerCorrect ? (
                        <div className="flex items-center space-x-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 rounded-xl text-xs font-bold font-sans border border-emerald-500/15">
                          <CheckCircle className="h-4 w-4" />
                          <span>Correct</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-1.5 px-3 py-1 bg-rose-500/10 text-rose-700 dark:text-rose-400 rounded-xl text-xs font-bold font-sans border border-rose-500/15">
                          <XCircle className="h-4 w-4" />
                          <span>Incorrect</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Action buttons */}
          <div className="pt-4 flex gap-4 text-center">
            <button
              onClick={() => {
                setTestState('setup');
                setActiveTest(null);
              }}
              className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-sans text-xs font-bold rounded-xl transition-all cursor-pointer shadow-md focus:outline-none"
              id="retake-test-btn"
            >
              Take Another Test
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
