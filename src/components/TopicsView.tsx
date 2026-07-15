/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BookOpen, Search, CheckCircle, Circle, Star, ArrowUpRight, ArrowDown, ArrowUp, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { SQLQuestion, SQLTopic, Difficulty, UserProgress } from '../types';

interface TopicsViewProps {
  questions: SQLQuestion[];
  progress: UserProgress;
  onSelectQuestion: (id: number) => void;
  setCurrentTab: (tab: string) => void;
  onToggleStar: (id: number) => void;
}

export default function TopicsView({ questions, progress, onSelectQuestion, setCurrentTab, onToggleStar }: TopicsViewProps) {
  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<SQLTopic | 'All'>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | 'Solved' | 'Unsolved' | 'Starred'>('All');

  // Sorting
  const [sortBy, setSortBy] = useState<'id' | 'title' | 'difficulty'>('id');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const topicsList: (SQLTopic | 'All')[] = [
    'All',
    'Basic SELECT',
    'Filtering & Sorting',
    'Aggregate Functions',
    'GROUP BY',
    'HAVING',
    'JOINS',
    'Subqueries',
    'Views',
    'Stored Procedures',
    'Triggers'
  ];

  const difficultiesList: (Difficulty | 'All')[] = ['All', 'Easy', 'Medium', 'Hard'];
  const statusesList = [
    { id: 'All', label: 'All Status' },
    { id: 'Solved', label: 'Solved' },
    { id: 'Unsolved', label: 'Unsolved' },
    { id: 'Starred', label: 'Starred Only' }
  ];

  // Filter questions
  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          q.question.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTopic = selectedTopic === 'All' || q.topic === selectedTopic;
    const matchesDifficulty = selectedDifficulty === 'All' || q.difficulty === selectedDifficulty;
    
    const isCompleted = progress.completedQuestionIds.includes(q.id);
    const isStarred = progress.starredQuestionIds.includes(q.id);

    const matchesStatus = 
      selectedStatus === 'All' ||
      (selectedStatus === 'Solved' && isCompleted) ||
      (selectedStatus === 'Unsolved' && !isCompleted) ||
      (selectedStatus === 'Starred' && isStarred);

    return matchesSearch && matchesTopic && matchesDifficulty && matchesStatus;
  });

  // Sort questions
  const sortedQuestions = [...filteredQuestions].sort((a, b) => {
    let valA: any = a[sortBy];
    let valB: any = b[sortBy];

    if (sortBy === 'difficulty') {
      const difficultyOrder = { Easy: 1, Medium: 2, Hard: 3 };
      valA = difficultyOrder[a.difficulty];
      valB = difficultyOrder[b.difficulty];
    }

    if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
    if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
    return 0;
  });

  const handleQuestionClick = (id: number) => {
    onSelectQuestion(id);
    setCurrentTab('practice');
  };

  const toggleSort = (field: 'id' | 'title' | 'difficulty') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const getDifficultyBadge = (difficulty: Difficulty) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border border-amber-100 dark:border-amber-900/30';
      case 'Hard':
        return 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 border border-rose-100 dark:border-rose-900/30';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedTopic('All');
    setSelectedDifficulty('All');
    setSelectedStatus('All');
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      {/* Top Banner */}
      <div className="flex items-center space-x-3 border-b border-gray-150 dark:border-slate-900 pb-4">
        <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/20 dark:border-indigo-900/30 rounded-xl text-indigo-600 dark:text-indigo-400 font-sans">
          <BookOpen className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-sans font-extrabold text-2xl text-gray-900 dark:text-white leading-none">
            Question Catalog
          </h2>
          <p className="font-sans text-xs text-gray-500 dark:text-slate-400 mt-1">
            Browse and filter through all 100 SQL preparation problems.
          </p>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm space-y-4 backdrop-blur-sm">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search bar */}
          <div className="relative md:col-span-2">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search questions by title or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50/50 dark:bg-slate-950/40 border border-gray-200/40 dark:border-slate-800 rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 dark:text-white"
              id="catalog-search"
            />
          </div>

          {/* Difficulty Dropdown */}
          <div>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as any)}
              className="w-full px-3.5 py-2.5 bg-gray-50/50 dark:bg-slate-950/40 border border-gray-200/40 dark:border-slate-800 rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 dark:text-white"
              id="catalog-difficulty-select"
            >
              <option disabled>Select Difficulty</option>
              {difficultiesList.map((diff) => (
                <option key={diff} value={diff}>
                  {diff === 'All' ? 'All Difficulties' : diff}
                </option>
              ))}
            </select>
          </div>

          {/* Status Dropdown */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as any)}
              className="w-full px-3.5 py-2.5 bg-gray-50/50 dark:bg-slate-950/40 border border-gray-200/40 dark:border-slate-800 rounded-xl text-sm font-sans focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 dark:text-white"
              id="catalog-status-select"
            >
              <option disabled>Select Status</option>
              {statusesList.map((st) => (
                <option key={st.id} value={st.id}>
                  {st.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Topics Quick Filter Bar */}
        <div className="pt-2 border-t border-gray-100 dark:border-slate-800/60">
          <span className="text-xs font-semibold text-gray-500 dark:text-slate-400 block mb-2">Filter by Topic:</span>
          <div className="flex flex-wrap gap-2">
            {topicsList.map((topic) => {
              const isSelected = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  id={`topic-chip-${topic.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => setSelectedTopic(topic)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold font-sans transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
                      : 'bg-gray-50/50 dark:bg-slate-950/40 hover:bg-gray-100/60 dark:hover:bg-slate-800/60 border-gray-200/30 dark:border-slate-800 text-gray-600 dark:text-slate-400'
                  }`}
                >
                  {topic === 'All' ? 'All Topics' : topic}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Filters count */}
        <div className="flex items-center justify-between pt-1 text-xs">
          <span className="text-gray-500 dark:text-slate-400 font-medium">
            Found <span className="font-bold text-gray-800 dark:text-white">{sortedQuestions.length}</span> questions matching criteria.
          </span>
          {(searchQuery || selectedTopic !== 'All' || selectedDifficulty !== 'All' || selectedStatus !== 'All') && (
            <button
              onClick={resetFilters}
              className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline inline-flex items-center space-x-1"
              id="catalog-reset-filters-btn"
            >
              <span>Clear all filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Questions Table */}
      <div className="bg-white/90 dark:bg-slate-900/40 border border-gray-150 dark:border-slate-800/80 rounded-2xl shadow-sm overflow-hidden backdrop-blur-sm" id="catalog-table-container">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left">
            <thead>
              <tr className="border-b border-gray-150 dark:border-slate-800/60 bg-gray-50/50 dark:bg-slate-950/40">
                <th className="px-5 py-3.5 w-16 text-center text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th 
                  onClick={() => toggleSort('id')}
                  className="px-4 py-3.5 w-24 text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100/60 dark:hover:bg-slate-800/40 select-none"
                >
                  <div className="flex items-center space-x-1">
                    <span>Q-ID</span>
                    {sortBy === 'id' && (sortOrder === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />)}
                  </div>
                </th>
                <th 
                  onClick={() => toggleSort('title')}
                  className="px-5 py-3.5 text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100/60 dark:hover:bg-slate-800/40 select-none"
                >
                  <div className="flex items-center space-x-1">
                    <span>Title</span>
                    {sortBy === 'title' && (sortOrder === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />)}
                  </div>
                </th>
                <th className="px-5 py-3.5 text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Topic</th>
                <th 
                  onClick={() => toggleSort('difficulty')}
                  className="px-5 py-3.5 w-32 text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100/60 dark:hover:bg-slate-800/40 select-none"
                >
                  <div className="flex items-center space-x-1">
                    <span>Difficulty</span>
                    {sortBy === 'difficulty' && (sortOrder === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />)}
                  </div>
                </th>
                <th className="px-5 py-3.5 w-16 text-center text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Favorite</th>
                <th className="px-5 py-3.5 w-28 text-right text-xs font-semibold text-gray-500 dark:text-slate-400 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
              {sortedQuestions.length > 0 ? (
                sortedQuestions.map((q) => {
                  const isSolved = progress.completedQuestionIds.includes(q.id);
                  const isStarred = progress.starredQuestionIds.includes(q.id);
                  return (
                    <tr 
                      key={q.id}
                      className="hover:bg-gray-50/60 dark:hover:bg-slate-800/30 transition-colors"
                      id={`catalog-row-${q.id}`}
                    >
                      {/* Completion status checkbox/icon */}
                      <td className="py-4 px-5 text-center">
                        <button 
                          onClick={() => handleQuestionClick(q.id)}
                          className="focus:outline-none inline-flex items-center justify-center cursor-pointer"
                        >
                          {isSolved ? (
                            <CheckCircle className="h-5 w-5 text-emerald-500 fill-emerald-50 dark:fill-emerald-950/20" />
                          ) : (
                            <Circle className="h-5 w-5 text-gray-300 dark:text-slate-700 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors" />
                          )}
                        </button>
                      </td>

                      {/* ID */}
                      <td className="py-4 px-4 font-mono text-sm font-medium text-gray-400 dark:text-slate-500">
                        #{String(q.id).padStart(3, '0')}
                      </td>

                      {/* Title & prompt excerpt */}
                      <td className="py-4 px-5">
                        <button
                          onClick={() => handleQuestionClick(q.id)}
                          className="font-sans font-bold text-sm text-gray-900 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors focus:outline-none text-left"
                        >
                          {q.title}
                        </button>
                        <p className="font-sans text-xs text-gray-500 dark:text-slate-400 mt-0.5 line-clamp-1 max-w-md">
                          {q.question}
                        </p>
                      </td>

                      {/* Topic tag */}
                      <td className="py-4 px-5 font-sans text-xs font-semibold text-gray-600 dark:text-slate-400">
                        {q.topic}
                      </td>

                      {/* Difficulty */}
                      <td className="py-4 px-5">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-bold ${getDifficultyBadge(q.difficulty)}`}>
                          {q.difficulty}
                        </span>
                      </td>

                      {/* Starred indicator */}
                      <td className="py-4 px-5 text-center">
                        <button
                          onClick={() => onToggleStar(q.id)}
                          className="p-1 text-gray-300 hover:text-amber-400 dark:text-slate-700 dark:hover:text-amber-400 transition-colors focus:outline-none cursor-pointer"
                          id={`catalog-star-${q.id}`}
                        >
                          <Star className={`h-4.5 w-4.5 ${isStarred ? 'text-amber-400 fill-amber-400' : ''}`} />
                        </button>
                      </td>

                      {/* Practice link */}
                      <td className="py-4 px-5 text-right">
                        <button
                          onClick={() => handleQuestionClick(q.id)}
                          className="inline-flex items-center space-x-1 px-3 py-1.5 bg-indigo-50 hover:bg-indigo-600 dark:bg-slate-800 dark:hover:bg-indigo-600 text-indigo-600 hover:text-white dark:text-slate-300 dark:hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer focus:outline-none"
                          id={`practice-btn-${q.id}`}
                        >
                          <span>Solve</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center">
                    <div className="flex flex-col items-center justify-center space-y-2">
                      <div className="p-3 bg-gray-100 dark:bg-slate-800 rounded-full text-gray-400">
                        <Search className="h-6 w-6" />
                      </div>
                      <p className="font-sans text-sm font-semibold text-gray-700 dark:text-slate-300">
                        No questions match your current filter settings
                      </p>
                      <p className="font-sans text-xs text-gray-500">
                        Try resetting search terms, clearing topics chips, or showing all levels.
                      </p>
                      <button
                        onClick={resetFilters}
                        className="mt-2 px-4 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded-lg hover:bg-indigo-700 transition-all cursor-pointer"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
