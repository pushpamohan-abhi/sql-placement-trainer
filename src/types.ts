export type Difficulty = 'easy' | 'medium' | 'hard';

export interface TableColumn {
  name: string;
  type: string;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
  references?: string;
  description?: string;
}

export interface TableSchema {
  name: string;
  columns: TableColumn[];
  description: string;
}

export interface DatabaseSchema {
  id: string;
  name: string;
  description: string;
  tables: TableSchema[];
}

export interface SQLProblem {
  id: string;
  title: string;
  difficulty: Difficulty;
  category: 'Basic Select' | 'Joins' | 'Aggregations' | 'Window Functions' | 'Subqueries & CTEs';
  points: number;
  description: string;
  databaseSchemaId: string;
  seedSql: string; // SQL statements to set up tables and insert mock data
  expectedQuery: string; // SQL query that produces the correct output
  hint: string;
  interviewPrepFocus: string; // e.g. "Google Interview prep", "Goldman Sachs Tech Round"
  tips: string[];
}

export interface LeaderboardUser {
  id: string;
  name: string;
  rank: number;
  solvedCount: number;
  points: number;
  avatarColor: string;
  companyPlaced?: string;
  department: 'Computer Science' | 'Information Science' | 'Electronics' | 'Mechanical';
  isCurrentUser?: boolean;
}

export interface UserStats {
  solvedProblems: string[]; // List of problem IDs solved
  score: number;
  streak: number;
  lastActiveDate: string;
  categoryProgress: { [category: string]: number };
  dailyActivity: { date: string; solved: number; score: number }[];
}

export interface QueryResult {
  success: boolean;
  columns: string[];
  rows: any[];
  error?: string;
  executionTime?: number;
}
