import React, { useState } from 'react';
import { LeaderboardUser } from '../types';
import { Search, Trophy, Medal, Building2, Flame, Award, HelpCircle, Briefcase, GraduationCap } from 'lucide-react';

interface LeaderboardProps {
  users: LeaderboardUser[];
  currentUserId: string;
}

export default function Leaderboard({ users, currentUserId }: LeaderboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('All');

  const departments = ['All', 'Computer Science', 'Information Science', 'Electronics', 'Mechanical'];

  // Filter users based on search & department
  const filteredUsers = users
    .filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDept = selectedDept === 'All' || user.department === selectedDept;
      return matchesSearch && matchesDept;
    })
    .sort((a, b) => b.points - a.points); // Sort strictly by points

  // Assign fresh ranks dynamically based on sorted list
  const rankedFilteredUsers = filteredUsers.map((user, idx) => ({
    ...user,
    currentRank: idx + 1
  }));

  const currentUser = users.find(u => u.id === currentUserId);
  const totalCompetitorsCount = users.length;

  // Placement Prediction Algorithm based on points
  const getPlacementPrediction = (points: number) => {
    if (points >= 1800) return { tier: 'Tier-1 Elite (FAANG & Quant)', target: 'Google, Meta, Citadel, Goldman Sachs', desc: 'Top 5% performer. Excellent command over SQL CTEs, window functions, and query planners.', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
    if (points >= 1000) return { tier: 'Tier-2 Product (Unicorns & Fintech)', target: 'Stripe, Uber, Airbnb, Coinbase', desc: 'Strong problem solver. Proficient with advanced relational joins and complex aggregations.', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' };
    if (points >= 400) return { tier: 'Tier-3 Tech Consulting', target: 'Accenture, Deloitte, Infosys, Capgemini', desc: 'Solid foundation. Capable of filtering data and writing basic multi-table joins.', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' };
    return { tier: 'Training Phase', target: 'Keep practicing to unlock tier recommendations!', desc: 'Beginner SQL analyst. Practice more easy and medium questions to boost your rank.', color: 'text-gray-400 bg-gray-500/10 border-gray-800' };
  };

  const prediction = currentUser ? getPlacementPrediction(currentUser.points) : null;

  return (
    <div id="leaderboard-tab" className="p-8 overflow-y-auto h-screen bg-[#080B11] text-gray-200 font-sans">
      
      {/* Title Header */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Trophy className="h-5.5 w-5.5 text-yellow-400" />
            <span>Placement Arena</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Compete with batchmates across departments. Earn points by solving SQL challenges to raise your draft ranking.
          </p>
        </div>

        {/* Current Student Highlight Banner */}
        {currentUser && (
          <div className="bg-[#0F1524] border border-gray-800 px-4 py-2 rounded-lg flex items-center space-x-3 text-xs">
            <div className="text-right">
              <p className="text-gray-400">Your Rank</p>
              <p className="font-bold text-white font-mono">#{currentUser.rank} <span className="text-gray-500 font-normal">/ {totalCompetitorsCount}</span></p>
            </div>
            <div className="h-8 w-[1px] bg-gray-800"></div>
            <div>
              <p className="text-gray-400">Your Points</p>
              <p className="font-bold text-yellow-400 font-mono">{currentUser.points} pts</p>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left 2 Cols: Leaderboard List & Search */}
        <div className="lg:col-span-2 space-y-4">
          
          {/* Controls Bar */}
          <div className="bg-[#0B0F19] border border-gray-800 p-4 rounded-xl flex flex-col md:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search students..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#111827] border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-600 transition-colors"
              />
            </div>

            {/* Department Filters */}
            <div className="flex flex-wrap gap-1 w-full md:w-auto justify-start md:justify-end">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`text-[10px] font-semibold px-2.5 py-1.5 rounded-md border transition-all cursor-pointer ${
                    selectedDept === dept
                      ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/15'
                      : 'bg-[#111827] border-gray-800 text-gray-400 hover:text-white hover:bg-[#151D2F]'
                  }`}
                >
                  {dept === 'All' ? 'All Depts' : dept}
                </button>
              ))}
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-[#0B0F19] border border-gray-800 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-gray-800 bg-[#0E1322] text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                    <th className="py-3 px-4 text-center w-12">Rank</th>
                    <th className="py-3 px-4">Student</th>
                    <th className="py-3 px-4">Department</th>
                    <th className="py-3 px-4 text-center">Solved</th>
                    <th className="py-3 px-4 text-right">Score</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {rankedFilteredUsers.length > 0 ? (
                    rankedFilteredUsers.map((user) => {
                      const isSelf = user.id === currentUserId;
                      return (
                        <tr 
                          key={user.id} 
                          className={`hover:bg-[#0E1524] transition-colors ${
                            isSelf ? 'bg-blue-900/10 font-medium border-l-2 border-blue-500' : ''
                          }`}
                        >
                          {/* Rank Icon or Num */}
                          <td className="py-3 px-4 text-center">
                            {user.currentRank === 1 ? (
                              <div className="flex justify-center"><Trophy className="h-4.5 w-4.5 text-yellow-400" /></div>
                            ) : user.currentRank === 2 ? (
                              <div className="flex justify-center"><Medal className="h-4.5 w-4.5 text-gray-400" /></div>
                            ) : user.currentRank === 3 ? (
                              <div className="flex justify-center"><Medal className="h-4.5 w-4.5 text-amber-600" /></div>
                            ) : (
                              <span className="font-mono text-gray-500 font-bold">{user.currentRank}</span>
                            )}
                          </td>

                          {/* Student Info */}
                          <td className="py-3 px-4">
                            <div className="flex items-center space-x-3">
                              <div className={`h-8 w-8 rounded-full ${user.avatarColor} flex items-center justify-center font-bold text-white text-xs`}>
                                {user.name.substring(0, 2)}
                              </div>
                              <div>
                                <div className="flex items-center space-x-1.5">
                                  <span className={`font-semibold ${isSelf ? 'text-blue-400' : 'text-gray-200'}`}>
                                    {user.name}
                                  </span>
                                  {isSelf && (
                                    <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] px-1 rounded uppercase font-mono">You</span>
                                  )}
                                </div>
                                <span className="text-[10px] text-gray-500 font-mono">ID: {202600 + parseInt(user.id)}</span>
                              </div>
                            </div>
                          </td>

                          {/* Dept */}
                          <td className="py-3 px-4 text-gray-400">
                            <span className="bg-gray-800/40 border border-gray-800 px-2 py-0.5 rounded text-[10px] text-gray-400">
                              {user.department}
                            </span>
                          </td>

                          {/* Solved count */}
                          <td className="py-3 px-4 text-center font-mono font-semibold text-gray-300">
                            {user.solvedCount}
                          </td>

                          {/* Score */}
                          <td className="py-3 px-4 text-right font-mono font-bold text-yellow-400">
                            {user.points} pts
                          </td>

                          {/* Status / Company Placed Tag */}
                          <td className="py-3 px-4 text-right">
                            {user.companyPlaced ? (
                              <div className="inline-flex items-center space-x-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-[10px] font-medium uppercase font-mono">
                                <Briefcase className="h-3 w-3" />
                                <span>Placed @ {user.companyPlaced}</span>
                              </div>
                            ) : (
                              <div className="inline-flex items-center space-x-1 bg-gray-800/40 text-gray-400 px-2 py-0.5 rounded text-[10px] font-mono">
                                <span>Training</span>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-gray-500 font-mono">
                        No students match the criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Dynamic AI Draft Predictor & Stats */}
        <div className="space-y-6">
          {/* AI Placement Predictor Card */}
          {prediction && (
            <div className={`border p-6 rounded-xl flex flex-col justify-between ${prediction.color}`}>
              <div>
                <div className="flex items-center space-x-2 text-xs uppercase tracking-wider font-mono font-bold mb-3 text-white">
                  <GraduationCap className="h-5 w-5 text-blue-400" />
                  <span>AI Placement Draft</span>
                </div>
                
                <h3 className="text-md font-bold text-white mb-1">
                  Draft Rank: {prediction.tier}
                </h3>
                <p className="text-[11px] leading-relaxed mb-4">
                  {prediction.desc}
                </p>

                <div className="border-t border-gray-800/60 pt-4 space-y-3">
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider font-mono text-gray-400">Target Companies</h4>
                    <p className="text-xs font-bold text-white mt-1">
                      {prediction.target}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-[10px] font-semibold uppercase tracking-wider font-mono text-gray-400">Next Draft Milestone</h4>
                    <p className="text-xs text-gray-300 mt-1 font-mono">
                      {currentUser && currentUser.points < 1000 
                        ? 'Reach 1,000 pts to unlock Unicorn Target Recommendation' 
                        : currentUser && currentUser.points < 1800 
                          ? 'Reach 1,800 pts to unlock Elite FAANG Recommendation' 
                          : 'You have reached the maximum rating milestone! Solved all questions!'
                      }
                    </p>
                  </div>
                </div>
              </div>

              {currentUser && currentUser.points < 1800 && (
                <div className="mt-6 bg-black/30 p-3 rounded border border-gray-800/40">
                  <p className="text-[10px] text-gray-400 font-mono flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5 text-orange-400 animate-pulse" />
                    <span>Train with 1 more Hard challenge to earn +350 pts!</span>
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Stats Box */}
          <div className="bg-[#0B0F19] border border-gray-800 p-6 rounded-xl">
            <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
              <Award className="h-4 w-4 text-blue-400" />
              <span>Placement Stats</span>
            </h3>
            <ul className="space-y-3.5 text-xs">
              <li className="flex justify-between border-b border-gray-800/50 pb-2">
                <span className="text-gray-400">Batch Average Score</span>
                <span className="font-mono text-white font-bold">1,244 pts</span>
              </li>
              <li className="flex justify-between border-b border-gray-800/50 pb-2">
                <span className="text-gray-400">Total Solved Batch Average</span>
                <span className="font-mono text-white font-bold">5.3 / 10</span>
              </li>
              <li className="flex justify-between border-b border-gray-800/50 pb-2">
                <span className="text-gray-400">Active Competitors</span>
                <span className="font-mono text-white font-bold">{totalCompetitorsCount} Students</span>
              </li>
              <li className="flex justify-between">
                <span className="text-gray-400">Draft Status</span>
                <span className="font-mono text-emerald-400 font-bold uppercase">Active hiring season</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
}
