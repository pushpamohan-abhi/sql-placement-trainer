import React, { useState, useEffect } from 'react';
import alasql from 'alasql';
import { SQL_QUESTIONS, SQLQuestion } from '../data/questions';
import { SEED_DATABASE_SQL } from '../data/database';
import { QueryResult } from '../types';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { 
  Play, CheckCircle2, ChevronLeft, ChevronRight, 
  Award, Terminal, Code2, AlertTriangle, Lightbulb, Eye, EyeOff
} from 'lucide-react';

interface QueryEditorProps {
  stats: { solvedProblems: string[] };
  onSolveProblem: (problemId: string, points: number) => void;
  selectedProblemId?: string;
  setSelectedProblemId?: (id: string) => void;
  setLastQueryError: (error?: string) => void;
}

const getExplanationForQuestion = (q: SQLQuestion): string => {
  const isAll = q.expectedSQL.toUpperCase().includes('SELECT *');
  const tableMatch = q.expectedSQL.match(/FROM\s+(\w+)/i);
  const tableName = tableMatch ? tableMatch[1] : 'the target table';
  
  let explanation = '';
  if (q.topic === 'WHERE') {
    explanation = `This query filters rows in the \`${tableName}\` table based on a specific condition. Only records where the condition matches are returned. This corresponds to the objective: "${q.question}".`;
  } else if (q.topic === 'ORDER BY') {
    const descMatch = q.expectedSQL.toUpperCase().includes('DESC');
    explanation = `This query retrieves records from the \`${tableName}\` table and sorts them using the \`ORDER BY\` clause in ${descMatch ? 'descending (DESC)' : 'ascending (ASC)'} order. This structures the result set to display the ordered sequence matching: "${q.question}".`;
  } else if (q.topic === 'GROUP BY') {
    const havingMatch = q.expectedSQL.toUpperCase().includes('HAVING');
    explanation = `This query performs database aggregation using the \`GROUP BY\` clause on the \`${tableName}\` table. It groups identical column values together and calculates aggregate metrics (like counts, sums, or averages).${havingMatch ? ' It also applies a post-aggregation filter using the `HAVING` clause.' : ''} This answers the requirement: "${q.question}".`;
  } else {
    explanation = `This query executes a SELECT statement against the database schema to retrieve and organize records according to the objective: "${q.question}".`;
  }
  return explanation;
};

const getQuestionMarks = (difficulty: 'Easy' | 'Medium' | 'Hard') => {
  if (difficulty === 'Easy') return 10;
  if (difficulty === 'Medium') return 15;
  return 20;
};

const executeSQL = (sql: string): QueryResult => {
  const startTime = performance.now();
  
  // Validate SQL statement to ensure only SELECT queries are run
  const cleanSql = sql.trim();
  let stripped = cleanSql.replace(/--.*$/gm, '');
  stripped = stripped.replace(/\/\*[\s\S]*?\*\//g, '');
  stripped = stripped.trim();

  if (!stripped) {
    return {
      success: false,
      columns: [],
      rows: [],
      error: 'SQL query cannot be empty.'
    };
  }

  const upperStripped = stripped.toUpperCase();

  // Prevent INSERT, UPDATE, DELETE, DROP, ALTER, TRUNCATE, and CREATE
  const forbiddenKeywords = ['INSERT', 'UPDATE', 'DELETE', 'DROP', 'ALTER', 'TRUNCATE', 'CREATE'];
  for (const kw of forbiddenKeywords) {
    const regex = new RegExp(`\\b${kw}\\b`, 'i');
    if (regex.test(stripped)) {
      return {
        success: false,
        columns: [],
        rows: [],
        error: `Security Violation: ${kw} operations are prohibited. Only SELECT queries are allowed.`
      };
    }
  }

  // Must start with SELECT or WITH (for CTEs)
  if (!upperStripped.startsWith('SELECT') && !upperStripped.startsWith('WITH')) {
    return {
      success: false,
      columns: [],
      rows: [],
      error: 'Security Violation: Only SELECT queries are allowed. INSERT, UPDATE, DELETE, DROP, ALTER, and TRUNCATE statements are prohibited.'
    };
  }

  try {
    const statements = SEED_DATABASE_SQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0);

    // Execute all seeding instructions to set up the context
    statements.forEach(stmt => {
      alasql(stmt);
    });

    // Run student/reference SQL query with precise timing
    const qStartTime = performance.now();
    const data = alasql(sql);
    const qEndTime = performance.now();
    const executionTime = parseFloat((qEndTime - qStartTime).toFixed(2));

    // Clean up tables to keep global sandbox clear
    const tableMatches = (SEED_DATABASE_SQL.match(/CREATE TABLE\s+(\w+)/gi) || []) as string[];
    tableMatches.forEach(match => {
      const tableName = match.replace(/CREATE TABLE\s+/i, '').trim();
      try {
        alasql(`DROP TABLE IF EXISTS ${tableName}`);
      } catch (e) {}
    });

    if (!data || !Array.isArray(data)) {
      const rows = data ? [data] : [];
      const cols = rows.length > 0 ? Object.keys(rows[0]) : [];
      return {
        success: true,
        columns: cols,
        rows: rows,
        executionTime
      };
    }

    const columns = data.length > 0 ? Object.keys(data[0]) : [];

    return {
      success: true,
      columns,
      rows: data,
      executionTime
    };
  } catch (err: any) {
    // Clean up on catch as well
    const tableMatches = (SEED_DATABASE_SQL.match(/CREATE TABLE\s+(\w+)/gi) || []) as string[];
    tableMatches.forEach(match => {
      const tableName = match.replace(/CREATE TABLE\s+/i, '').trim();
      try {
        alasql(`DROP TABLE IF EXISTS ${tableName}`);
      } catch (e) {}
    });

    return {
      success: false,
      columns: [],
      rows: [],
      error: err.message || 'Syntax error near query execution.'
    };
  }
};

export default function QueryEditor({ 
  stats, 
  onSolveProblem, 
  selectedProblemId, 
  setSelectedProblemId, 
  setLastQueryError 
}: QueryEditorProps) {
  
  // Sync selected problem if changed from outside
  const initialIndex = selectedProblemId 
    ? SQL_QUESTIONS.findIndex(q => q.id === selectedProblemId) 
    : 0;

  const [currentIndex, setCurrentIndex] = useState<number>(initialIndex !== -1 ? initialIndex : 0);
  const [userQuery, setUserQuery] = useState<string>('SELECT * FROM Product;');
  const [queryResult, setQueryResult] = useState<QueryResult | null>(null);
  const [expectedResult, setExpectedResult] = useState<QueryResult | null>(null);
  const [verificationError, setVerificationError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  const currentQuestion: SQLQuestion = SQL_QUESTIONS[currentIndex] || SQL_QUESTIONS[0];
  const awardedMarks = getQuestionMarks(currentQuestion.difficulty);

  // Sync index from outer prop change
  useEffect(() => {
    if (selectedProblemId) {
      const idx = SQL_QUESTIONS.findIndex(q => q.id === selectedProblemId);
      if (idx !== -1) {
        setCurrentIndex(idx);
      }
    }
  }, [selectedProblemId]);

  // Handle current question change
  useEffect(() => {
    setQueryResult(null);
    setVerificationError(null);
    setIsSuccess(false);
    setShowHint(false);
    setLastQueryError(undefined);

    // Try loading saved query from localStorage or set default
    const saved = localStorage.getItem(`sql_query_editor_${currentQuestion.id}`);
    if (saved) {
      setUserQuery(saved);
    } else {
      setUserQuery('SELECT * FROM Product;');
    }

    // Set expected result from dynamically executing expected SQL
    const expectedRes = executeSQL(currentQuestion.expectedSQL);
    setExpectedResult(expectedRes);
  }, [currentIndex, currentQuestion]);

  // Save typed query to local storage
  const handleQueryChange = (val: string) => {
    setUserQuery(val);
    localStorage.setItem(`sql_query_editor_${currentQuestion.id}`, val);
  };

  const handleRunQuery = () => {
    setVerificationError(null);
    setIsSuccess(false);
    const res = executeSQL(userQuery);
    setQueryResult(res);
    if (!res.success) {
      setLastQueryError(res.error);
    }
  };

  const handleSubmit = () => {
    setVerificationError(null);
    setIsSuccess(false);
    setLastQueryError(undefined);

    const studentRes = executeSQL(userQuery);
    setQueryResult(studentRes);

    if (!studentRes.success) {
      setLastQueryError(studentRes.error);
      setVerificationError(`Query Compilation Error: ${studentRes.error}`);
      return;
    }

    // Run the expected SQL dynamically
    const expectedRes = executeSQL(currentQuestion.expectedSQL);
    if (!expectedRes.success) {
      setVerificationError(`Internal Evaluation Error: Reference query failed. ${expectedRes.error}`);
      return;
    }

    // Compare row counts
    if (studentRes.rows.length !== expectedRes.rows.length) {
      setVerificationError(`Row count mismatch. Expected ${expectedRes.rows.length} rows, but got ${studentRes.rows.length} rows.`);
      return;
    }

    // Compare columns
    const userColsSorted = [...studentRes.columns].map(c => c.toLowerCase()).sort();
    const expectedColsSorted = [...expectedRes.columns].map(c => c.toLowerCase()).sort();

    if (userColsSorted.length !== expectedColsSorted.length) {
      setVerificationError(`Column count mismatch. Expected ${expectedColsSorted.length} columns, but got ${userColsSorted.length} columns.`);
      return;
    }

    for (let i = 0; i < userColsSorted.length; i++) {
      if (userColsSorted[i] !== expectedColsSorted[i]) {
        setVerificationError(`Columns mismatch. Expected columns: [${expectedRes.columns.join(', ')}].`);
        return;
      }
    }

    // Canonicalize helper for comparing values safely
    const canonicalizeRow = (row: any) => {
      const ordered: any = {};
      Object.keys(row).sort().forEach(key => {
        const val = row[key];
        if (typeof val === 'number' && !Number.isInteger(val)) {
          ordered[key.toLowerCase()] = parseFloat(val.toFixed(2));
        } else {
          ordered[key.toLowerCase()] = typeof val === 'string' ? val.trim() : val;
        }
      });
      return JSON.stringify(ordered);
    };

    const userCanon = studentRes.rows.map(r => canonicalizeRow(r));
    const expectedCanon = expectedRes.rows.map(r => canonicalizeRow(r));

    const isOrderDependent = currentQuestion.topic === 'ORDER BY' || currentQuestion.expectedSQL.toLowerCase().includes('order by');

    if (isOrderDependent) {
      for (let i = 0; i < expectedCanon.length; i++) {
        if (userCanon[i] !== expectedCanon[i]) {
          setVerificationError(`Sorting mismatch at row ${i + 1}. Please verify your ORDER BY rules.`);
          return;
        }
      }
    } else {
      const sortedUser = [...userCanon].sort();
      const sortedExpected = [...expectedCanon].sort();
      for (let i = 0; i < sortedExpected.length; i++) {
        if (sortedUser[i] !== sortedExpected[i]) {
          setVerificationError(`Data content mismatch. The rows returned do not match the expected dataset.`);
          return;
        }
      }
    }

    // Success!
    setIsSuccess(true);
    onSolveProblem(currentQuestion.id, awardedMarks);
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const newIdx = currentIndex - 1;
      setCurrentIndex(newIdx);
      if (setSelectedProblemId) {
        setSelectedProblemId(SQL_QUESTIONS[newIdx].id);
      }
    }
  };

  const handleNext = () => {
    if (currentIndex < SQL_QUESTIONS.length - 1) {
      const newIdx = currentIndex + 1;
      setCurrentIndex(newIdx);
      if (setSelectedProblemId) {
        setSelectedProblemId(SQL_QUESTIONS[newIdx].id);
      }
    }
  };

  // Quick navigation buttons or snippets to assist
  const snippets = ['SELECT', 'FROM', 'WHERE', 'ORDER BY', 'GROUP BY', 'HAVING', 'AND', 'OR', 'LIKE', 'BETWEEN', 'COUNT(*)', 'SUM', 'AVG'];

  const isCurrentSolved = stats.solvedProblems.includes(currentQuestion.id);

  return (
    <div id="query-editor-tab" className="flex flex-1 flex-col lg:flex-row bg-[#080B11] text-gray-200 overflow-hidden h-screen font-sans">
      
      {/* LEFT COLUMN: Question Info, Details, Marks, Difficulty, Hint */}
      <div className="w-full lg:w-5/12 border-b lg:border-b-0 lg:border-r border-gray-800 flex flex-col h-1/2 lg:h-full bg-[#090D16] overflow-y-auto p-6 space-y-6">
        
        {/* Navigation & Header */}
        <div className="flex items-center justify-between border-b border-gray-800 pb-4">
          <div>
            <div className="flex items-center gap-1.5 text-blue-400 mb-1">
              <Terminal className="h-4 w-4" />
              <span className="text-[10px] uppercase tracking-wider font-bold font-mono">SQL Practice Arena</span>
            </div>
            <h1 className="text-lg font-black text-white tracking-tight">Question {currentIndex + 1} of {SQL_QUESTIONS.length}</h1>
          </div>
          
          {/* Marks display */}
          <div className="flex items-center space-x-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-lg shadow-sm">
            <Award className="h-4 w-4" />
            <span className="text-xs font-bold font-mono">Marks: {awardedMarks}</span>
          </div>
        </div>

        {/* Topic & Difficulty */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#0E1524]/60 border border-gray-800 p-3.5 rounded-xl space-y-1">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold font-mono">Topic</span>
            <p className="text-sm font-extrabold text-blue-400 font-mono">{currentQuestion.topic}</p>
          </div>
          
          <div className="bg-[#0E1524]/60 border border-gray-800 p-3.5 rounded-xl space-y-1">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold font-mono">Difficulty</span>
            <div>
              <span className={`inline-block text-xs font-black font-mono uppercase px-2.5 py-0.5 rounded ${
                currentQuestion.difficulty === 'Easy' 
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20' 
                  : currentQuestion.difficulty === 'Medium'
                    ? 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/20'
                    : 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
              }`}>
                {currentQuestion.difficulty}
              </span>
            </div>
          </div>
        </div>

        {/* Question Prompt */}
        <div className="space-y-2">
          <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider font-mono">Question</h4>
          <div className="bg-[#0E1524] border border-gray-800 p-4 rounded-xl shadow-lg">
            <p className="text-sm text-gray-200 leading-relaxed font-sans font-medium whitespace-pre-wrap">
              {currentQuestion.question}
            </p>
          </div>
        </div>

        {/* Hint Disclosure */}
        <div className="space-y-2">
          <div className="border border-yellow-500/20 bg-yellow-950/10 rounded-xl overflow-hidden shadow-lg">
            <button
              onClick={() => setShowHint(!showHint)}
              className="w-full flex items-center justify-between px-4 py-3 bg-yellow-500/5 hover:bg-yellow-500/10 transition-all text-xs font-bold text-yellow-400 cursor-pointer focus:outline-none"
            >
              <span className="flex items-center gap-2 font-mono uppercase tracking-wider text-[10px]">
                <Lightbulb className="h-4 w-4 text-yellow-500" />
                <span>Hint</span>
              </span>
              {showHint ? <EyeOff className="h-4 w-4 text-yellow-500" /> : <Eye className="h-4 w-4 text-yellow-500" />}
            </button>
            {showHint && (
              <div className="p-4 border-t border-yellow-500/10 bg-yellow-950/5 text-xs text-yellow-200/95 leading-relaxed font-medium">
                {currentQuestion.hint}
              </div>
            )}
          </div>
        </div>

        {/* Correct Answer & Explanation */}
        <div className="space-y-4 pt-4 border-t border-gray-800">
          <div className="bg-[#0E1524]/40 border border-gray-800 rounded-xl p-4 space-y-3.5">
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider font-mono">Correct Answer (Expected SQL)</span>
              <div className="bg-black/45 p-3 rounded-lg border border-gray-850 font-mono text-[11px] text-emerald-400 select-all whitespace-pre-wrap leading-relaxed shadow-inner">
                {currentQuestion.expectedSQL}
              </div>
            </div>
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider font-mono">Explanation</span>
              <p className="text-xs text-gray-300 leading-relaxed font-sans font-medium">
                {getExplanationForQuestion(currentQuestion)}
              </p>
            </div>
          </div>
        </div>

        {/* Solve Status Progress Card */}
        <div className="pt-4 border-t border-gray-850">
          <div className="flex items-center justify-between p-3 rounded-lg bg-[#0E1524]/40 border border-gray-800">
            <span className="text-xs text-gray-400 font-medium">Status for Current Question:</span>
            {isCurrentSolved ? (
              <span className="text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-md font-bold font-mono">SOLVED ✓</span>
            ) : (
              <span className="text-[10px] bg-gray-850 text-gray-400 border border-gray-800 px-2 py-0.5 rounded-md font-bold font-mono">UNSOLVED</span>
            )}
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: SQL Editor & Output Grids (Student Output & Expected Output) */}
      <div className="flex-1 flex flex-col h-1/2 lg:h-full bg-[#080B12] overflow-hidden">
        
        {/* TOP PANEL: SQL Editor */}
        <div className="flex-1 flex flex-col relative min-h-[220px] bg-[#090D15] border-b border-gray-800">
          
          {/* Editor Header / Title & Snippet Helpers */}
          <div className="flex items-center justify-between bg-[#0B101C] px-4 py-2.5 border-b border-gray-800">
            <span className="text-xs font-bold text-gray-300 font-mono tracking-tight uppercase">SQL Editor</span>
            <div className="flex items-center space-x-1.5 overflow-x-auto text-[9px] font-mono max-w-[70%]">
              {snippets.map(s => (
                <button
                  key={s}
                  onClick={() => handleQueryChange(userQuery + ' ' + s)}
                  className="bg-[#111827] text-indigo-300 hover:text-white px-1.5 py-0.5 rounded border border-gray-800 hover:border-indigo-500/30 cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Text Area Editor */}
          <div className="flex-1 flex relative">
            <div className="w-10 bg-[#080B12]/80 text-gray-600 text-[10px] font-mono text-right pr-2.5 select-none pt-4 space-y-1 border-r border-gray-850">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            
            <textarea
              id="sql-query-textarea"
              value={userQuery}
              onChange={(e) => handleQueryChange(e.target.value)}
              className="flex-1 bg-[#090D15] p-4 font-mono text-xs text-gray-200 resize-none outline-none focus:ring-0 placeholder-gray-600 leading-relaxed"
              placeholder="-- Write your SQL query here...&#10;SELECT * FROM Product;"
              spellCheck="false"
            />
          </div>

          {/* Action Row: Previous, Next, Run Query, Submit */}
          <div className="p-3 bg-[#0B101C] border-t border-gray-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <button
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="bg-[#1F2937] hover:bg-gray-700 text-gray-200 disabled:opacity-30 disabled:hover:bg-[#1F2937] border border-gray-750 font-bold text-xs px-3.5 py-2 rounded-lg flex items-center space-x-1 cursor-pointer transition-all"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              <button
                onClick={handleNext}
                disabled={currentIndex === SQL_QUESTIONS.length - 1}
                className="bg-[#1F2937] hover:bg-gray-700 text-gray-200 disabled:opacity-30 disabled:hover:bg-[#1F2937] border border-gray-750 font-bold text-xs px-3.5 py-2 rounded-lg flex items-center space-x-1 cursor-pointer transition-all"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button
                id="btn-run-sql"
                onClick={handleRunQuery}
                className="bg-[#1D2B4A] hover:bg-[#25375E] text-blue-300 font-bold text-xs px-4 py-2 rounded-lg flex items-center space-x-1.5 cursor-pointer border border-blue-500/20 transition-all shadow-sm"
              >
                <Play className="h-3.5 w-3.5 fill-current text-blue-400" />
                <span>Run Query</span>
              </button>

              <button
                id="btn-submit-sql"
                onClick={handleSubmit}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-5 py-2 rounded-lg flex items-center space-x-1.5 cursor-pointer shadow-lg shadow-emerald-600/15 transition-all"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-white" />
                <span>Submit</span>
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM PANEL: Double-output grids side-by-side */}
        <div className="h-2/5 border-t border-gray-800 flex flex-col bg-[#080B12] min-h-[220px]">
          
          {/* Submission and Mismatch feedback line if present */}
          {(verificationError || isSuccess) && (
            <div className="px-5 py-2.5 border-b border-gray-850">
              {isSuccess ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono font-bold bg-emerald-500/10 px-3.5 py-2 rounded-lg border border-emerald-500/20">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Success! Matched the expected output perfectly. {awardedMarks} Marks awarded.</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-xs text-yellow-400 font-mono font-bold bg-yellow-500/10 px-3.5 py-2 rounded-lg border border-yellow-500/20">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="truncate">{verificationError}</span>
                </div>
              )}
            </div>
          )}

          {/* Grids row container */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 p-4 overflow-hidden h-full">
            
            {/* Student Output Area */}
            <div className="flex flex-col bg-[#0B0F19] border border-gray-800 rounded-xl overflow-hidden h-full">
              <div className="bg-[#0F1524] px-4 py-2 border-b border-gray-800 flex justify-between items-center text-[10px] text-gray-400 font-mono uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <Code2 className="h-3 w-3 text-indigo-400" />
                  <span>Student Output</span>
                </span>
                {queryResult && queryResult.success && (
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-bold font-mono">
                      {queryResult.rows.length} {queryResult.rows.length === 1 ? 'row' : 'rows'}
                    </span>
                    <span className="text-[9px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded font-bold font-mono">
                      {queryResult.executionTime} ms
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex-1 overflow-hidden p-1 flex flex-col h-full bg-[#080B11]">
                {queryResult ? (
                  queryResult.success ? (
                    <div style={{ height: '100%', width: '100%' }}>
                      <DataGrid
                        rows={queryResult.rows.map((row, idx) => ({
                          ...row,
                          __synthetic_id__: row.id !== undefined ? `${row.id}_${idx}` : idx,
                        }))}
                        columns={queryResult.columns.map(col => ({
                          field: col,
                          headerName: col,
                          flex: 1,
                          minWidth: 110,
                          renderCell: (params) => {
                            const val = params.value;
                            if (val === null || val === undefined) {
                              return <span className="text-gray-500 italic font-mono text-xs">null</span>;
                            }
                            return <span className="font-mono text-xs text-gray-200">{typeof val === 'object' ? JSON.stringify(val) : String(val)}</span>;
                          },
                        }))}
                        getRowId={(row: any) => row.__synthetic_id__}
                        density="compact"
                        autoHeight={false}
                        hideFooter={queryResult.rows.length <= 100}
                        sx={{
                          border: 'none',
                          color: '#D1D5DB',
                          fontFamily: 'monospace',
                          fontSize: '11px',
                          backgroundColor: '#0B0F19',
                          '& .MuiDataGrid-cell': {
                            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                            color: '#D1D5DB',
                            py: '4px',
                          },
                          '& .MuiDataGrid-columnHeaders': {
                            backgroundColor: '#0F1524',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                          },
                          '& .MuiDataGrid-columnHeader': {
                            backgroundColor: '#0F1524',
                          },
                          '& .MuiDataGrid-columnHeaderTitle': {
                            fontWeight: 'bold',
                            color: '#818CF8',
                          },
                          '& .MuiDataGrid-row:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.03)',
                          },
                          '& .MuiDataGrid-footerContainer': {
                            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                            backgroundColor: '#0F1524',
                            color: '#9CA3AF',
                          },
                          '& .MuiTablePagination-root': {
                            color: '#9CA3AF',
                          },
                          '& .MuiIconButton-root': {
                            color: '#9CA3AF',
                          },
                        }}
                      />
                    </div>
                  ) : (
                    <div className="p-4 bg-rose-500/5 text-rose-400 border border-rose-500/10 rounded-lg text-[11px] font-mono leading-relaxed whitespace-pre-wrap overflow-auto h-full">
                      {queryResult.error}
                    </div>
                  )
                ) : (
                  <div className="h-full flex items-center justify-center text-center text-xs text-gray-500 font-mono p-4">
                    <span>No student output. Write query and click Run Query.</span>
                  </div>
                )}
              </div>
            </div>

            {/* Expected Output Area */}
            <div className="flex flex-col bg-[#0B0F19] border border-gray-800 rounded-xl overflow-hidden h-full">
              <div className="bg-[#0F1524] px-4 py-2 border-b border-gray-800 flex justify-between items-center text-[10px] text-gray-400 font-mono uppercase tracking-wider">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                  <span>Expected Output</span>
                </span>
                {expectedResult && expectedResult.success && (
                  <span className="text-[9px] bg-slate-850 px-1.5 py-0.5 rounded border border-gray-800 text-gray-300">
                    {expectedResult.rows.length} rows
                  </span>
                )}
              </div>
              
              <div className="flex-1 overflow-hidden p-1 flex flex-col h-full bg-[#080B11]">
                {expectedResult ? (
                  expectedResult.success ? (
                    <div style={{ height: '100%', width: '100%' }}>
                      <DataGrid
                        rows={expectedResult.rows.map((row, idx) => ({
                          ...row,
                          __synthetic_id__: row.id !== undefined ? `${row.id}_${idx}` : idx,
                        }))}
                        columns={expectedResult.columns.map(col => ({
                          field: col,
                          headerName: col,
                          flex: 1,
                          minWidth: 110,
                          renderCell: (params) => {
                            const val = params.value;
                            if (val === null || val === undefined) {
                              return <span className="text-gray-500 italic font-mono text-xs">null</span>;
                            }
                            return <span className="font-mono text-xs text-gray-200">{typeof val === 'object' ? JSON.stringify(val) : String(val)}</span>;
                          },
                        }))}
                        getRowId={(row: any) => row.__synthetic_id__}
                        density="compact"
                        autoHeight={false}
                        hideFooter={expectedResult.rows.length <= 100}
                        sx={{
                          border: 'none',
                          color: '#D1D5DB',
                          fontFamily: 'monospace',
                          fontSize: '11px',
                          backgroundColor: '#0B0F19',
                          '& .MuiDataGrid-cell': {
                            borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                            color: '#D1D5DB',
                            py: '4px',
                          },
                          '& .MuiDataGrid-columnHeaders': {
                            backgroundColor: '#0F1524',
                            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                          },
                          '& .MuiDataGrid-columnHeader': {
                            backgroundColor: '#0F1524',
                          },
                          '& .MuiDataGrid-columnHeaderTitle': {
                            fontWeight: 'bold',
                            color: '#10B981',
                          },
                          '& .MuiDataGrid-row:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.03)',
                          },
                          '& .MuiDataGrid-footerContainer': {
                            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                            backgroundColor: '#0F1524',
                            color: '#9CA3AF',
                          },
                          '& .MuiTablePagination-root': {
                            color: '#9CA3AF',
                          },
                          '& .MuiIconButton-root': {
                            color: '#9CA3AF',
                          },
                        }}
                      />
                    </div>
                  ) : (
                    <div className="p-4 bg-rose-500/5 text-rose-400 border border-rose-500/10 rounded-lg text-[11px] font-mono leading-relaxed whitespace-pre-wrap overflow-auto h-full">
                      {expectedResult.error}
                    </div>
                  )
                ) : (
                  <div className="h-full flex items-center justify-center text-center text-xs text-gray-500 font-mono p-4">
                    <span>Loading expected output...</span>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
