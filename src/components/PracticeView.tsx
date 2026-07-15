/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Database, HelpCircle, Lightbulb, Play, Send, ChevronLeft, ChevronRight, RotateCcw, Star, CheckCircle, AlertCircle, XCircle, Eye, EyeOff, Table } from 'lucide-react';
import { SQLQuestion, UserProgress, TableSchema } from '../types';
import { mockDatabase } from '../data/schema';
import { executeQuery, areResultsEquivalent, SQLExecutionResult } from '../lib/sqlEngine';

interface PracticeViewProps {
  questions: SQLQuestion[];
  selectedQuestionId: number;
  setSelectedQuestionId: (id: number) => void;
  progress: UserProgress;
  onQuestionCompleted: (id: number, userSql: string, isSuccessful: boolean) => void;
  onToggleStar: (id: number) => void;
}

export default function PracticeView({
  questions,
  selectedQuestionId,
  setSelectedQuestionId,
  progress,
  onQuestionCompleted,
  onToggleStar
}: PracticeViewProps) {
  const currentQuestion = questions.find(q => q.id === selectedQuestionId) || questions[0];

  // UI Tabs
  const [leftTab, setLeftTab] = useState<'description' | 'schema'>('description');
  const [rightTab, setRightTab] = useState<'results' | 'expected'>('results');

  // Interactive Schema Viewer state
  const [selectedSchemaTable, setSelectedSchemaTable] = useState<keyof typeof mockDatabase>('Customers');

  // Query state
  const [editorSql, setEditorSql] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [queryResult, setQueryResult] = useState<SQLExecutionResult | null>(null);
  const [expectedResult, setExpectedResult] = useState<SQLExecutionResult | null>(null);
  
  // Feedback flags
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  // Sync editor code on question change
  useEffect(() => {
    // Reset state
    setEditorSql(currentQuestion.initialCode || `-- Write query for Q${currentQuestion.id}\n`);
    setQueryResult(null);
    setExpectedResult(null);
    setIsCorrect(null);
    setShowHint(false);
    setShowExplanation(false);
    setRightTab('results');

    // Run the expected solution behind the scenes to cache the correct answer
    try {
      const correctRes = executeQuery(currentQuestion.correctSql, currentQuestion.correctSql);
      setExpectedResult(correctRes);
    } catch (e) {
      console.error("Error pre-executing correct solution", e);
    }
  }, [selectedQuestionId, currentQuestion]);

  // Navigate Questions
  const handlePrev = () => {
    if (currentQuestion.id > 1) {
      setSelectedQuestionId(currentQuestion.id - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion.id < questions.length) {
      setSelectedQuestionId(currentQuestion.id + 1);
    }
  };

  const handleResetCode = () => {
    if (confirm("Are you sure you want to reset your code to the default template?")) {
      setEditorSql(currentQuestion.initialCode || `-- Write query for Q${currentQuestion.id}\n`);
      setQueryResult(null);
      setIsCorrect(null);
    }
  };

  // Run user query
  const handleRunQuery = () => {
    setIsRunning(true);
    setRightTab('results');
    
    setTimeout(() => {
      try {
        const result = executeQuery(editorSql, currentQuestion.correctSql);
        setQueryResult(result);
      } catch (err: any) {
        setQueryResult({
          success: false,
          columns: [],
          rows: [],
          error: err.message || 'Syntax error'
        });
      } finally {
        setIsRunning(false);
      }
    }, 250); // slight delay for mechanical feel
  };

  // Submit and validate query
  const handleSubmitQuery = () => {
    setIsSubmitting(true);
    setRightTab('results');

    setTimeout(() => {
      let runResult: SQLExecutionResult;
      try {
        runResult = executeQuery(editorSql, currentQuestion.correctSql);
        setQueryResult(runResult);
      } catch (err: any) {
        runResult = {
          success: false,
          columns: [],
          rows: [],
          error: err.message || 'Syntax error'
        };
        setQueryResult(runResult);
      }

      // Check results equivalence
      let correct = false;
      if (runResult.success && expectedResult && expectedResult.success) {
        const hasOrderBy = /order\s+by/i.test(currentQuestion.correctSql);
        correct = areResultsEquivalent(runResult, expectedResult, hasOrderBy);
      } else {
        // Fallback exact direct canonical matching for procedures/triggers
        const userCanon = editorSql.toLowerCase().replace(/\s+/g, ' ').replace(/;+$/, '').trim();
        const expectedCanon = currentQuestion.correctSql.toLowerCase().replace(/\s+/g, ' ').replace(/;+$/, '').trim();
        if (userCanon === expectedCanon) {
          correct = true;
        }
      }

      setIsCorrect(correct);
      onQuestionCompleted(currentQuestion.id, editorSql, correct);
      
      if (correct) {
        setShowExplanation(true);
      }
      setIsSubmitting(false);
    }, 400); // realistic validation delay
  };

  const getDifficultyBadge = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
    switch (difficulty) {
      case 'Easy': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400';
      case 'Medium': return 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400';
      case 'Hard': return 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-400';
    }
  };

  const isSolved = progress.completedQuestionIds.includes(currentQuestion.id);
  const isStarred = progress.starredQuestionIds.includes(currentQuestion.id);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 min-h-[calc(100vh-10rem)] animate-fade-in">
      
      {/* LEFT COLUMN: Problem Definition & Database Explorer */}
      <div className="flex flex-col bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl overflow-hidden shadow-sm backdrop-blur-sm">
        
        {/* Navigation & Tab Selection Header */}
        <div className="flex items-center justify-between border-b border-gray-150 dark:border-slate-800/60 bg-gray-50/50 dark:bg-slate-950/40 px-4 py-3 select-none">
          {/* Previous/Next */}
          <div className="flex items-center space-x-1.5">
            <button
              onClick={handlePrev}
              disabled={currentQuestion.id === 1}
              className="p-1.5 hover:bg-gray-200/50 dark:hover:bg-slate-850/50 rounded-xl text-gray-500 dark:text-slate-400 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              title="Previous Question"
              id="prev-question-btn"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <span className="font-sans text-xs font-bold text-gray-500 dark:text-slate-400">
              Q{currentQuestion.id} / {questions.length}
            </span>
            <button
              onClick={handleNext}
              disabled={currentQuestion.id === questions.length}
              className="p-1.5 hover:bg-gray-200/50 dark:hover:bg-slate-850/50 rounded-xl text-gray-500 dark:text-slate-400 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              title="Next Question"
              id="next-question-btn"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Description / Schema tabs */}
          <div className="flex bg-gray-200/50 dark:bg-slate-950/60 p-0.5 rounded-xl border border-gray-250/10 dark:border-slate-800/60">
            <button
              onClick={() => setLeftTab('description')}
              className={`px-3 py-1.5 font-sans text-xs font-bold rounded-lg transition-all ${
                leftTab === 'description'
                  ? 'bg-white dark:bg-slate-800 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-950 dark:hover:text-slate-200'
              }`}
              id="left-tab-description"
            >
              Description
            </button>
            <button
              onClick={() => setLeftTab('schema')}
              className={`px-3 py-1.5 font-sans text-xs font-bold rounded-lg transition-all ${
                leftTab === 'schema'
                  ? 'bg-white dark:bg-slate-800 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-950 dark:hover:text-slate-200'
              }`}
              id="left-tab-schema"
            >
              Database Schema
            </button>
          </div>

          {/* Star Favorite button */}
          <button
            onClick={() => onToggleStar(currentQuestion.id)}
            className="p-1.5 text-gray-400 hover:text-amber-400 transition-colors focus:outline-none cursor-pointer"
            id="favorite-question-btn"
          >
            <Star className={`h-4.5 w-4.5 ${isStarred ? 'text-amber-400 fill-amber-400' : ''}`} />
          </button>
        </div>

        {/* Content Pane */}
        <div className="flex-1 p-5 overflow-y-auto max-h-[600px] min-h-[450px]">
          {leftTab === 'description' ? (
            <div className="space-y-5">
              {/* Badges Block */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`px-2.5 py-0.5 rounded-xl text-xs font-bold uppercase tracking-wider ${getDifficultyBadge(currentQuestion.difficulty)}`}>
                  {currentQuestion.difficulty}
                </span>
                <span className="px-2.5 py-0.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-950/50 text-gray-600 dark:text-slate-400 border border-gray-200/10 dark:border-slate-800">
                  {currentQuestion.topic}
                </span>
                {isSolved && (
                  <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    <CheckCircle className="h-3 w-3 fill-emerald-500/10 dark:fill-none" />
                    <span>Solved</span>
                  </span>
                )}
              </div>

              {/* Title & prompt */}
              <div className="space-y-2">
                <h3 className="font-sans font-extrabold text-xl text-gray-900 dark:text-white">
                  Q{currentQuestion.id}: {currentQuestion.title}
                </h3>
                <p className="font-sans text-sm text-gray-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                  {currentQuestion.question}
                </p>
              </div>

              {/* Toggle Hint Block */}
              <div className="border border-indigo-100/50 dark:border-indigo-950/50 bg-indigo-50/10 dark:bg-indigo-950/10 rounded-xl p-4 space-y-3">
                <button
                  onClick={() => setShowHint(!showHint)}
                  className="flex items-center space-x-2 font-sans text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  id="toggle-hint-btn"
                >
                  <Lightbulb className="h-4.5 w-4.5 text-amber-500 fill-amber-300" />
                  <span>{showHint ? 'Hide Hint' : 'Reveal Question Hint'}</span>
                </button>
                {showHint && (
                  <p className="font-sans text-xs text-slate-600 dark:text-slate-400 leading-normal pl-6 animate-fade-in">
                    {currentQuestion.hint}
                  </p>
                )}
              </div>

              {/* Solution / Explanation Block (Toggled or after correct answer) */}
              <div className="border border-emerald-100/50 dark:border-emerald-950/50 bg-emerald-50/50 dark:bg-emerald-950/10 rounded-xl p-4 space-y-3">
                <button
                  onClick={() => setShowExplanation(!showExplanation)}
                  className="flex items-center space-x-2 font-sans text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                  id="toggle-solution-btn"
                >
                  {showExplanation ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                  <span>{showExplanation ? 'Hide Answer Explanation' : 'Reveal Correct SQL & Solution'}</span>
                </button>
                {showExplanation && (
                  <div className="space-y-3 pl-6 animate-fade-in text-xs leading-normal">
                    <div className="space-y-1">
                      <span className="font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider text-[10px]">Expected SQL Query:</span>
                      <pre className="p-3 bg-gray-50 dark:bg-slate-950 rounded-xl text-rose-600 dark:text-rose-400 font-mono overflow-x-auto select-all border border-gray-100 dark:border-slate-850">
                        {currentQuestion.correctSql}
                      </pre>
                    </div>
                    <div className="space-y-1 text-slate-600 dark:text-slate-400">
                      <span className="font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wider text-[10px] block">Concept Explanation:</span>
                      <p>{currentQuestion.explanation}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Database Schema Tab */
            <div className="space-y-4">
              <span className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider block">Database Table Explorer</span>
              
              {/* Horizontal Table Switcher */}
              <div className="flex border-b border-gray-150 dark:border-slate-800/80 overflow-x-auto scrollbar-hide py-1">
                {(Object.keys(mockDatabase) as Array<keyof typeof mockDatabase>).map((tbl) => (
                  <button
                    key={tbl}
                    id={`schema-tab-${tbl.toLowerCase()}`}
                    onClick={() => setSelectedSchemaTable(tbl)}
                    className={`px-3.5 py-2 font-mono text-xs font-bold border-b-2 leading-none whitespace-nowrap transition-all cursor-pointer ${
                      selectedSchemaTable === tbl
                        ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                        : 'border-transparent text-gray-400 hover:text-gray-700 dark:hover:text-slate-200'
                    }`}
                  >
                    {tbl}
                  </button>
                ))}
              </div>

              {/* Table Schema description */}
              <p className="font-sans text-xs text-gray-500 dark:text-slate-400 leading-normal">
                {mockDatabase[selectedSchemaTable].description}
              </p>

              {/* Column details breakdown */}
              <div className="space-y-3">
                <span className="font-sans text-xs font-bold text-gray-800 dark:text-white block">Schema Definition</span>
                <div className="border border-gray-150 dark:border-slate-800/80 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-gray-50/50 dark:bg-slate-950/40 text-gray-500 border-b border-gray-150 dark:border-slate-800/60">
                        <th className="px-3 py-2 font-semibold font-sans">Column</th>
                        <th className="px-3 py-2 font-semibold font-sans">Type</th>
                        <th className="px-3 py-2 font-semibold font-sans">Key</th>
                        <th className="px-3 py-2 font-semibold font-sans">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800/60 font-sans">
                      {mockDatabase[selectedSchemaTable].columns.map((col) => (
                        <tr key={col.name} className="dark:text-slate-300">
                          <td className="px-3 py-2 font-mono font-bold text-indigo-600 dark:text-indigo-400">{col.name}</td>
                          <td className="px-3 py-2 font-mono text-gray-400">{col.type}</td>
                          <td className="px-3 py-2">
                            {col.isPrimaryKey && <span className="px-1.5 py-0.5 text-[10px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded-lg border border-amber-500/20">PK</span>}
                            {col.isForeignKey && <span className="px-1.5 py-0.5 text-[10px] font-bold bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 rounded-lg border border-indigo-500/20" title={`FK refs ${col.references}`}>FK</span>}
                            {!col.isPrimaryKey && !col.isForeignKey && <span className="text-gray-300">—</span>}
                          </td>
                          <td className="px-3 py-2 text-gray-500 dark:text-slate-400">{col.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Sample Rows view */}
              <div className="space-y-3 pt-2">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-xs font-bold text-gray-800 dark:text-white block">Interactive Row Preview ({mockDatabase[selectedSchemaTable].rows.length} rows)</span>
                  <Table className="h-4 w-4 text-gray-400" />
                </div>
                <div className="border border-gray-150 dark:border-slate-800/80 rounded-xl overflow-x-auto scrollbar-hide">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="bg-gray-50/50 dark:bg-slate-950/40 text-gray-500 border-b border-gray-150 dark:border-slate-800/60">
                        {mockDatabase[selectedSchemaTable].columns.map(col => (
                          <th key={col.name} className="px-3 py-2 font-semibold font-sans">{col.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800/60 dark:text-slate-300">
                      {mockDatabase[selectedSchemaTable].rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-slate-850/30">
                          {mockDatabase[selectedSchemaTable].columns.map(col => (
                            <td key={col.name} className="px-3 py-2 max-w-[150px] truncate">
                              {row[col.name] === null ? <span className="text-gray-400 italic">null</span> : String(row[col.name])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Code Editor & Execution Outputs */}
      <div className="flex flex-col bg-slate-950/90 border border-slate-900 rounded-2xl overflow-hidden shadow-xl text-white backdrop-blur-sm">
        
        {/* Editor Title Block */}
        <div className="flex items-center justify-between bg-slate-900/80 border-b border-slate-950 px-4 py-3 select-none">
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 bg-rose-500 rounded-full"></span>
            <span className="w-3 h-3 bg-amber-500 rounded-full"></span>
            <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
            <span className="font-mono text-xs text-slate-400 font-bold ml-2">sql_sandbox.sql</span>
          </div>

          <button
            onClick={handleResetCode}
            className="flex items-center space-x-1.5 px-2.5 py-1 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-slate-100 transition-all font-sans text-xs font-bold cursor-pointer"
            id="editor-reset-btn"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* Editor Code Area */}
        <div className="flex-1 min-h-[250px] flex border-b border-slate-950">
          {/* Mock line numbers */}
          <div className="w-10 bg-slate-900/60 border-r border-slate-900 text-slate-600 font-mono text-xs py-3 select-none text-right pr-2">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="leading-6">{i + 1}</div>
            ))}
          </div>
          {/* Actual text input */}
          <textarea
            value={editorSql}
            onChange={(e) => setEditorSql(e.target.value)}
            className="flex-1 p-3 bg-slate-950 text-emerald-400 font-mono text-sm leading-6 focus:outline-none resize-none border-none placeholder-slate-700"
            spellCheck={false}
            placeholder="-- Write your custom SQL query here..."
            id="sql-editor-textarea"
          />
        </div>

        {/* Console and Output Tab selection */}
        <div className="flex justify-between items-center bg-slate-900/80 border-b border-slate-950 px-4 py-2.5">
          <div className="flex bg-slate-950/80 p-0.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setRightTab('results')}
              className={`px-3 py-1.5 font-sans text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                rightTab === 'results'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              id="right-tab-results"
            >
              Console Output
            </button>
            <button
              onClick={() => setRightTab('expected')}
              className={`px-3 py-1.5 font-sans text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                rightTab === 'expected'
                  ? 'bg-slate-800 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
              id="right-tab-expected"
            >
              Target Output
            </button>
          </div>

          {/* Core Actions */}
          <div className="flex items-center space-x-2.5">
            <button
              onClick={handleRunQuery}
              disabled={isRunning || isSubmitting}
              className="flex items-center space-x-1.5 px-4.5 py-2 bg-slate-800 hover:bg-slate-750 text-slate-100 rounded-xl text-xs font-bold transition-all disabled:opacity-40 cursor-pointer focus:outline-none"
              id="run-query-btn"
            >
              <Play className="h-3 w-3 fill-current" />
              <span>{isRunning ? 'Running...' : 'Run Code'}</span>
            </button>
            
            <button
              onClick={handleSubmitQuery}
              disabled={isRunning || isSubmitting}
              className="flex items-center space-x-1.5 px-4.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-40 cursor-pointer focus:outline-none shadow-md"
              id="submit-query-btn"
            >
              <Send className="h-3 w-3" />
              <span>{isSubmitting ? 'Validating...' : 'Submit'}</span>
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="p-4 bg-slate-950 min-h-[180px] max-h-[300px] overflow-y-auto">
          {rightTab === 'expected' ? (
            /* Expected/Target solution results grid */
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Target / Expected Query Output</span>
              {expectedResult && expectedResult.success ? (
                renderResultsTable(expectedResult)
              ) : (
                <div className="text-xs text-slate-500 italic">No target cached. Submitting will trigger full validation.</div>
              )}
            </div>
          ) : (
            /* User query results output */
            <div className="space-y-3">
              {/* Validation state header if evaluated */}
              {isCorrect !== null && (
                <div className={`p-3 rounded-lg flex items-center space-x-3 border ${
                  isCorrect 
                    ? 'bg-emerald-950/20 border-emerald-800 text-emerald-400' 
                    : 'bg-rose-950/20 border-rose-800 text-rose-400'
                }`} id="validation-response-banner">
                  {isCorrect ? (
                    <>
                      <CheckCircle className="h-5 w-5 text-emerald-500" />
                      <div>
                        <p className="font-sans font-bold text-sm">Success! Answer Correct</p>
                        <p className="font-sans text-xs opacity-80">Your query results match the target results perfectly. Problem solved!</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-rose-500" />
                      <div>
                        <p className="font-sans font-bold text-sm">Incorrect Solution</p>
                        <p className="font-sans text-xs opacity-80">The results returned from your query do not match the expected dataset. Try reviewing your SELECT columns or aggregate joins.</p>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Loader */}
              {(isRunning || isSubmitting) && (
                <div className="flex flex-col items-center justify-center py-8 space-y-2 text-slate-400">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-500 border-t-transparent"></div>
                  <span className="text-xs font-sans font-medium">Executing sandbox engine queries...</span>
                </div>
              )}

              {/* Result render */}
              {!isRunning && !isSubmitting && queryResult && (
                <div className="space-y-2 animate-fade-in">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                    <span>QUERY RESULTS</span>
                    <span>{queryResult.rows.length} rows returned</span>
                  </div>

                  {queryResult.success ? (
                    renderResultsTable(queryResult)
                  ) : (
                    /* Error state render */
                    <div className="p-4 bg-rose-950/20 border border-rose-900 rounded-lg text-rose-400 font-mono text-xs space-y-1">
                      <div className="flex items-center space-x-1.5 font-bold">
                        <AlertCircle className="h-4.5 w-4.5" />
                        <span>SQL Execution Error</span>
                      </div>
                      <p className="opacity-90 pl-6 whitespace-pre-line">{queryResult.error}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Initial prompt */}
              {!isRunning && !isSubmitting && !queryResult && (
                <div className="flex flex-col items-center justify-center py-10 text-slate-600">
                  <Database className="h-10 w-10 text-slate-800 mb-2" />
                  <p className="font-sans text-xs font-semibold">Ready to execute query</p>
                  <p className="font-sans text-[10px] opacity-75 mt-0.5">Click "Run Code" to view rows or "Submit" to validate.</p>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

// Result grid builder
function renderResultsTable(res: SQLExecutionResult) {
  if (res.rows.length === 0) {
    return (
      <div className="p-4 text-center bg-slate-900/60 rounded-xl border border-slate-800 text-slate-500 font-sans text-xs">
        Success: Query evaluated successfully but returned 0 rows.
      </div>
    );
  }

  return (
    <div className="border border-slate-800 bg-slate-950/40 rounded-xl overflow-x-auto scrollbar-hide">
      <table className="w-full text-left text-xs font-mono">
        <thead>
          <tr className="bg-slate-900/60 border-b border-slate-800 text-slate-400">
            {res.columns.map((col) => (
              <th key={col} className="px-3.5 py-2 font-semibold font-sans">
                {col.split('.').pop() || col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-900 text-slate-300">
          {res.rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-slate-900/30">
              {res.columns.map((col) => (
                <td key={col} className="px-3.5 py-2.5 max-w-[200px] truncate">
                  {row[col] === null || row[col] === undefined ? (
                    <span className="text-slate-600 italic">null</span>
                  ) : (
                    String(row[col])
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
