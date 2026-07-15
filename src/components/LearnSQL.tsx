import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Filter, ArrowUpDown, Grid, SlidersHorizontal, 
  GitBranch, ChevronLeft, ChevronRight, Database, RefreshCcw, 
  Copy, Check, Sparkles, X, ArrowLeft, Terminal, HelpCircle
} from 'lucide-react';
import { SQL_TOPICS, SQLCardTopic } from '../data/questions';

interface LearnSQLProps {
  onPracticeTopic?: (problemId: string) => void;
}

export default function LearnSQL({ onPracticeTopic }: LearnSQLProps) {
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string>('');

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(''), 2000);
  };

  const selectedTopic = SQL_TOPICS.find(t => t.id === activeTopicId);

  // Helper to get matching icons for each of the 9 topics
  const getTopicIcon = (id: string) => {
    switch (id) {
      case 'where': return Filter;
      case 'orderby': return ArrowUpDown;
      case 'groupby': return Grid;
      case 'having': return SlidersHorizontal;
      case 'innerjoin': return GitBranch;
      case 'leftjoin': return ChevronLeft;
      case 'rightjoin': return ChevronRight;
      case 'subquery': return Database;
      case 'correlatedsubquery': return RefreshCcw;
      default: return BookOpen;
    }
  };

  // Helper to get matching difficulty label/color for each topic
  const getTopicDifficulty = (id: string) => {
    switch (id) {
      case 'where':
      case 'orderby':
        return { label: 'Easy', style: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' };
      case 'groupby':
      case 'having':
      case 'innerjoin':
      case 'leftjoin':
      case 'rightjoin':
        return { label: 'Medium', style: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' };
      case 'subquery':
      case 'correlatedsubquery':
        return { label: 'Hard', style: 'bg-rose-500/10 text-rose-400 border-rose-500/20' };
      default:
        return { label: 'Medium', style: 'bg-blue-500/10 text-blue-400 border-blue-500/20' };
    }
  };

  return (
    <div id="learn-sql-tab" className="p-8 overflow-y-auto h-screen bg-[#080B11] text-gray-200">
      <AnimatePresence mode="wait">
        {!activeTopicId ? (
          // 1. TOPICS GRID VIEW
          <motion.div
            key="grid-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="max-w-6xl mx-auto"
          >
            {/* Header Banner */}
            <div className="mb-10">
              <h2 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-3">
                <div className="p-2 bg-blue-600/10 rounded-xl border border-blue-500/20 text-blue-400">
                  <BookOpen className="h-6 w-6" />
                </div>
                <span>SQL Syllabus & Core Concepts</span>
              </h2>
              <p className="text-sm text-gray-400 mt-2 font-medium max-w-2xl leading-relaxed">
                Learn the foundational structures of relational databases frequently tested in technical recruitment rounds and product analytics assessments.
              </p>
            </div>

            {/* Grid of the 9 Specified Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
              {SQL_TOPICS.map((topic) => {
                const IconComponent = getTopicIcon(topic.id);
                const diff = getTopicDifficulty(topic.id);
                return (
                  <motion.div 
                    key={topic.id}
                    whileHover={{ y: -4, transition: { duration: 0.15 } }}
                    className="bg-[#0E1524] border border-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col justify-between h-full"
                  >
                    {/* Card Header */}
                    <div className="p-5 border-b border-gray-800/80 bg-[#111A2E]/40 flex items-start justify-between gap-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg">
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-white tracking-tight">{topic.title}</h4>
                          <span className="text-[10px] text-gray-500 font-mono tracking-wider uppercase">Topic Pack</span>
                        </div>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        {/* Short Description */}
                        <p className="text-xs text-gray-400 leading-relaxed font-sans line-clamp-3">
                          {topic.definition}
                        </p>
                      </div>

                      <div className="space-y-2.5 pt-2">
                        {/* Meta information row */}
                        <div className="flex items-center justify-between text-xs border-t border-gray-800/80 pt-3">
                          {/* Difficulty */}
                          <div className="flex items-center gap-1.5">
                            <span className="text-[9px] text-gray-500 font-bold uppercase font-mono">Difficulty:</span>
                            <span className={`text-[9px] px-2 py-0.5 rounded-md font-mono font-bold border uppercase tracking-wider ${diff.style}`}>
                              {diff.label}
                            </span>
                          </div>

                          {/* Number of Questions */}
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] text-gray-500 font-bold uppercase font-mono">Questions:</span>
                            <span className="text-[9.5px] font-bold text-indigo-400 font-mono bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20">
                              3 Practice
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Action */}
                    <div className="px-5 py-4 bg-[#0C111E] border-t border-gray-800/80 flex justify-end">
                      <button
                        onClick={() => setActiveTopicId(topic.id)}
                        className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-colors shadow-lg shadow-blue-600/10"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Start Learning</span>
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : (
          // 2. DETAILED TOPIC STUDY PAGE
          selectedTopic && (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto pb-16"
            >
              {/* Back Button */}
              <button
                onClick={() => setActiveTopicId(null)}
                className="mb-6 bg-[#0E1524] hover:bg-[#111A2E] text-gray-300 hover:text-white font-bold text-xs py-2 px-4 rounded-lg flex items-center gap-2 cursor-pointer border border-gray-850/60 transition-all select-none"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Syllabus</span>
              </button>

              {/* Topic Header Card */}
              <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 mb-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-xl">
                    {React.createElement(getTopicIcon(selectedTopic.id), { className: "h-7 w-7" })}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold font-mono text-blue-400 uppercase tracking-widest">Syllabus Masterclass</span>
                    <h2 className="text-xl font-extrabold text-white mt-0.5 tracking-tight">{selectedTopic.title} Concept</h2>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono font-bold px-3 py-1 rounded-lg border uppercase tracking-wider ${getTopicDifficulty(selectedTopic.id).style}`}>
                    {getTopicDifficulty(selectedTopic.id).label} Level
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono bg-[#080B11] border border-gray-800 px-3 py-1 rounded-lg">
                    3 Questions Pack
                  </span>
                </div>
              </div>

              {/* Grid content blocks */}
              <div className="space-y-6">
                {/* A. Definition Section */}
                <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-sm">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono mb-3 flex items-center gap-2 border-b border-gray-800/80 pb-2">
                    <HelpCircle className="h-4 w-4 text-blue-400" />
                    <span>Topic Definition</span>
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed font-sans">
                    {selectedTopic.definition}
                  </p>
                </div>

                {/* B. Syntax Section */}
                <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between border-b border-gray-800/80 pb-2">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                      <Terminal className="h-4 w-4 text-indigo-400" />
                      <span>Formal SQL Syntax</span>
                    </h3>
                    <button 
                      onClick={() => handleCopy('syntax', selectedTopic.syntax)}
                      className="text-[10px] text-gray-400 hover:text-white flex items-center gap-1.5 cursor-pointer bg-[#080B11] border border-gray-800 px-2.5 py-1 rounded-md transition-colors font-mono"
                    >
                      {copiedId === 'syntax' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedId === 'syntax' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="p-4 bg-[#080B11] border border-gray-850 rounded-lg overflow-x-auto text-xs font-mono text-gray-300 leading-relaxed shadow-inner">
                    {selectedTopic.syntax}
                  </pre>
                </div>

                {/* C. Solved Example Section */}
                <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between border-b border-gray-800/80 pb-2">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                      <Terminal className="h-4 w-4 text-emerald-400" />
                      <span>Solved Example Query</span>
                    </h3>
                    <button 
                      onClick={() => handleCopy('example', selectedTopic.example)}
                      className="text-[10px] text-gray-400 hover:text-white flex items-center gap-1.5 cursor-pointer bg-[#080B11] border border-gray-800 px-2.5 py-1 rounded-md transition-colors font-mono"
                    >
                      {copiedId === 'example' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copiedId === 'example' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="p-4 bg-[#080B11] border border-gray-850 rounded-lg overflow-x-auto text-xs font-mono text-indigo-300 leading-relaxed shadow-inner">
                    {selectedTopic.example}
                  </pre>
                </div>

                {/* D. Interview Tips Section */}
                <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-sm">
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono mb-4 flex items-center gap-2 border-b border-gray-800/80 pb-2">
                    <Sparkles className="h-4 w-4 text-amber-400" />
                    <span>Technical Recruitment Advice & Tips</span>
                  </h3>
                  <ul className="space-y-4">
                    {selectedTopic.interviewTips.map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-3 bg-[#080B11]/40 border border-gray-800/30 p-3 rounded-lg hover:border-blue-500/10 transition-colors">
                        <div className="p-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-md flex-shrink-0 mt-0.5">
                          <Sparkles className="h-3.5 w-3.5" />
                        </div>
                        <span className="text-xs text-gray-300 leading-relaxed font-sans font-medium">
                          {tip}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* E. Action Practice Button */}
                <div className="bg-[#0E1524] border border-gray-800 rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Hands-on Sandbox Practice</h4>
                    <p className="text-xs text-gray-400 mt-1">
                      {['where', 'orderby', 'groupby'].includes(selectedTopic.id)
                        ? `Practice active recruitment-grade interactive challenges for ${selectedTopic.title}.`
                        : `Practice questions for ${selectedTopic.title} are arriving in the advanced modules. Try WHERE, ORDER BY, or GROUP BY first!`}
                    </p>
                  </div>
                  {onPracticeTopic && (
                    <button
                      onClick={() => {
                        let targetId = 'q_where_easy_1';
                        if (selectedTopic.id === 'orderby') targetId = 'q_order_by_easy_10';
                        if (selectedTopic.id === 'groupby') targetId = 'q_group_by_easy_19';
                        
                        onPracticeTopic(targetId);
                      }}
                      disabled={!['where', 'orderby', 'groupby'].includes(selectedTopic.id)}
                      className={`font-bold text-xs py-2.5 px-5 rounded-lg flex items-center gap-1.5 transition-all select-none shrink-0 ${
                        ['where', 'orderby', 'groupby'].includes(selectedTopic.id)
                          ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/10 hover:shadow-blue-500/15 cursor-pointer'
                          : 'bg-[#111827] border border-gray-800 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      <Terminal className="h-4 w-4" />
                      <span>
                        {['where', 'orderby', 'groupby'].includes(selectedTopic.id)
                          ? `Practice ${selectedTopic.title} Tasks`
                          : 'Practice Coming Soon'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )
        )}
      </AnimatePresence>
    </div>
  );
}
