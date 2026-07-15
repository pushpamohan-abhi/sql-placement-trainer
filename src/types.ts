/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type SQLTopic =
  | 'Basic SELECT'
  | 'Filtering & Sorting'
  | 'Aggregate Functions'
  | 'GROUP BY'
  | 'HAVING'
  | 'JOINS'
  | 'Subqueries'
  | 'Views'
  | 'Stored Procedures'
  | 'Triggers';

export interface ColumnDefinition {
  name: string;
  type: string;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
  references?: string;
  description: string;
}

export interface TableSchema {
  tableName: string;
  description: string;
  columns: ColumnDefinition[];
  rows: Record<string, any>[];
}

export interface DatabaseSchema {
  Customers: TableSchema;
  Orders: TableSchema;
  Products: TableSchema;
  Employees: TableSchema;
  Departments: TableSchema;
}

export interface SQLQuestion {
  id: number;
  title: string;
  topic: SQLTopic;
  difficulty: Difficulty;
  question: string;
  hint: string;
  explanation: string;
  correctSql: string;
  initialCode?: string;
  // Fallback precomputed results if query execution exceeds engine capability
  precomputedResults?: {
    columns: string[];
    rows: Record<string, any>[];
  };
}

export interface UserProgress {
  completedQuestionIds: number[];
  starredQuestionIds: number[];
  querySubmissions: Record<number, {
    status: 'success' | 'failed';
    userSql: string;
    timestamp: string;
  }>;
  streakCount: number;
  lastActiveDate: string | null;
  readinessScore: number;
}

export interface MockTestQuestion {
  questionId: number;
  userAnswer: string;
  isCompleted: boolean;
  isFlagged: boolean;
}

export interface MockTest {
  id: string;
  title: string;
  durationMinutes: number;
  timeRemainingSeconds: number;
  difficulty: 'Mixed' | 'Easy' | 'Medium' | 'Hard';
  questions: MockTestQuestion[];
  isSubmitted: boolean;
  submittedAt?: string;
  score?: number; // percentage
  correctCount?: number;
  totalCount?: number;
}

export interface MockTestHistoryItem {
  id: string;
  title: string;
  date: string;
  score: number;
  difficulty: string;
  timeTakenMinutes: number;
}
