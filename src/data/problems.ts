import { SQLProblem, DatabaseSchema, LeaderboardUser } from '../types';
import { SQL_QUESTIONS } from './questions';
import { SEED_DATABASE_SQL } from './database';

// ----------------------------------------------------------------------------
// UNIFIED DATABASE SCHEMA DEFINITION FOR 6-TABLE COMMERCIAL DB
// ----------------------------------------------------------------------------
export const DATABASE_SCHEMAS: DatabaseSchema[] = [
  {
    id: 'commerce_db',
    name: 'Unified Commercial Database',
    description: 'A comprehensive commercial system containing product categories, manufacturing suppliers, products, customer accounts, order transactions, and line details.',
    tables: [
      {
        name: 'Category',
        description: 'High-level product classification categories for catalog taxonomy.',
        columns: [
          { name: 'CategoryID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique category identifier.' },
          { name: 'CategoryName', type: 'VARCHAR(100)', description: 'Display name of the category.' }
        ]
      },
      {
        name: 'Supplier',
        description: 'Corporate manufacturing vendors supplying physical inventory.',
        columns: [
          { name: 'SupplierID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique supplier identifier.' },
          { name: 'SupplierName', type: 'VARCHAR(100)', description: 'Legal name of the supplier business.' },
          { name: 'City', type: 'VARCHAR(100)', description: 'City where supplier headquarters is located.' }
        ]
      },
      {
        name: 'Product',
        description: 'Commercial catalog products, tracked by price, stock levels, category, and supplier.',
        columns: [
          { name: 'ProductID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique product catalog SKU.' },
          { name: 'ProductName', type: 'VARCHAR(100)', description: 'Commercial title name of the product.' },
          { name: 'CategoryID', type: 'INT', isForeignKey: true, references: 'Category.CategoryID', description: 'Foreign Key. Links to its catalog category.' },
          { name: 'SupplierID', type: 'INT', isForeignKey: true, references: 'Supplier.SupplierID', description: 'Foreign Key. Links to its sourcing supplier.' },
          { name: 'Price', type: 'DECIMAL(10,2)', description: 'Retail price in USD.' },
          { name: 'Stock', type: 'INT', description: 'Current physical quantity remaining in warehouses.' }
        ]
      },
      {
        name: 'Customer',
        description: 'Registered buyer profiles including full names and shipping cities.',
        columns: [
          { name: 'CustomerID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique customer account reference.' },
          { name: 'CustomerName', type: 'VARCHAR(100)', description: 'Full billing name of the individual customer.' },
          { name: 'City', type: 'VARCHAR(100)', description: 'Primary shipping city.' }
        ]
      },
      {
        name: 'Orders',
        description: 'Historical records of customer checkout transactions.',
        columns: [
          { name: 'OrderID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique checkout purchase order invoice.' },
          { name: 'CustomerID', type: 'INT', isForeignKey: true, references: 'Customer.CustomerID', description: 'Foreign Key. Associated customer ID.' },
          { name: 'OrderDate', type: 'DATE', description: 'Date the order transaction was completed.' }
        ]
      },
      {
        name: 'OrderDetails',
        description: 'Granular checkout order line items linking purchases to SKU items and quantities.',
        columns: [
          { name: 'OrderID', type: 'INT', isForeignKey: true, references: 'Orders.OrderID', description: 'Foreign Key. Associated parent order invoice.' },
          { name: 'ProductID', type: 'INT', isForeignKey: true, references: 'Product.ProductID', description: 'Foreign Key. Purchased catalog item SKU code.' },
          { name: 'Quantity', type: 'INT', description: 'Number of unit items purchased on this order line.' }
        ]
      }
    ]
  }
];

// ----------------------------------------------------------------------------
// SQL PROBLEMS GENERATION
// Mapped exactly to the 27 hand-crafted SQL questions (WHERE, ORDER BY, GROUP BY)
// ----------------------------------------------------------------------------
export const SQL_PROBLEMS: SQLProblem[] = SQL_QUESTIONS.map((q, idx) => {
  const cleanId = `q_${q.topic.toLowerCase().replace(' ', '_')}_${q.difficulty.toLowerCase()}_${idx + 1}`;
  
  // Choose category representation
  let category: 'Basic Select' | 'Joins' | 'Aggregations' | 'Window Functions' | 'Subqueries & CTEs' = 'Basic Select';
  if (q.topic === 'GROUP BY') {
    category = 'Aggregations';
  }

  // Create highly specific, beautiful tips for each question
  const tips = [
    `Ensure columns are matched case-sensitively in the AlaSQL parser.`,
    `Double check spelling of key elements like Table names (e.g. Product, Customer).`
  ];
  if (q.difficulty === 'Medium') {
    tips.push(`Verify column lists are correctly specified and filter ranges are inclusive.`);
  } else if (q.difficulty === 'Hard') {
    tips.push(`Make sure aggregations count precisely, grouping by all selected non-aggregate columns.`);
  }

  return {
    id: cleanId,
    title: `${q.topic} - Case Study #${(idx % 3) + 1}`,
    difficulty: q.difficulty.toLowerCase() as any,
    category,
    points: q.marks,
    description: q.question,
    databaseSchemaId: 'commerce_db',
    seedSql: SEED_DATABASE_SQL,
    expectedQuery: q.expectedSQL,
    hint: `Construct a valid SQL statement querying from the correct tables, utilizing the ${q.topic} operator. Remember to use exact criteria.`,
    interviewPrepFocus: `${q.topic} Clause Optimization`,
    tips
  };
});

// ----------------------------------------------------------------------------
// SIMULATED LEADERBOARD DATA
// Scaled realistically to match the total marks of the 27 tasks (up to ~540 points)
// ----------------------------------------------------------------------------
export const MOCK_LEADERBOARD_USERS: LeaderboardUser[] = [
  { id: '1', name: 'Rohan Sharma', rank: 1, solvedCount: 25, points: 510, avatarColor: 'bg-emerald-500', companyPlaced: 'Google', department: 'Computer Science' },
  { id: '2', name: 'Tanvi Hegde', rank: 2, solvedCount: 23, points: 460, avatarColor: 'bg-indigo-500', companyPlaced: 'Meta', department: 'Information Science' },
  { id: '3', name: 'Priya Patel', rank: 3, solvedCount: 20, points: 410, avatarColor: 'bg-amber-500', companyPlaced: 'Microsoft', department: 'Computer Science' },
  { id: '4', name: 'Michael Scott', rank: 4, solvedCount: 18, points: 350, avatarColor: 'bg-rose-500', companyPlaced: 'Amazon', department: 'Electronics' },
  { id: '5', name: 'Abhishek Kumar', rank: 5, solvedCount: 15, points: 290, avatarColor: 'bg-teal-500', companyPlaced: 'Netflix', department: 'Computer Science' },
  { id: '6', name: 'Siddharth Rao', rank: 6, solvedCount: 12, points: 230, avatarColor: 'bg-pink-500', companyPlaced: 'Goldman Sachs', department: 'Information Science' },
  { id: '7', name: 'Ananya S', rank: 7, solvedCount: 10, points: 180, avatarColor: 'bg-purple-500', companyPlaced: 'Stripe', department: 'Electronics' },
  { id: '8', name: 'Devendra Gowda', rank: 8, solvedCount: 8, points: 130, avatarColor: 'bg-blue-500', companyPlaced: 'J.P. Morgan', department: 'Mechanical' },
  { id: '9', name: 'Kavita Iyer', rank: 9, solvedCount: 5, points: 80, avatarColor: 'bg-cyan-500', department: 'Mechanical' }
];
