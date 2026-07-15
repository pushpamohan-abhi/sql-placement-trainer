/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SQLQuestion } from '../types';

export const sqlQuestions: SQLQuestion[] = [
  // ==========================================
  // TOPIC 1: Basic SELECT (1-10)
  // ==========================================
  {
    id: 1,
    title: 'Select All Customers',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'Write a query to retrieve all columns and records from the Customers table.',
    hint: 'Use the asterisk (*) wildcard operator after SELECT to select all columns.',
    explanation: 'The SELECT * statement is used to fetch all columns and rows from a target table. Here, Customers is our target.',
    correctSql: 'SELECT * FROM Customers;',
    initialCode: '-- Write your query here\n'
  },
  {
    id: 2,
    title: 'Select Specific Columns',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'Retrieve only the first_name and last_name of all customers.',
    hint: 'List the column names first_name and last_name separated by a comma after the SELECT keyword.',
    explanation: 'By specifying columns instead of using *, we retrieve a projected subset of columns, which is a best practice for database performance.',
    correctSql: 'SELECT first_name, last_name FROM Customers;',
    initialCode: 'SELECT ___ , ___ FROM Customers;'
  },
  {
    id: 3,
    title: 'Retrieve Product Offerings',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'Get the product_name and price of all products available in the inventory.',
    hint: 'Select the column names product_name and price from the Products table.',
    explanation: 'This statement projects only the name and price dimensions from the Products table for all inventory items.',
    correctSql: 'SELECT product_name, price FROM Products;',
    initialCode: '-- Get product name and price\n'
  },
  {
    id: 4,
    title: 'Retrieve Departments and Budgets',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'Select the department_name and budget from the Departments table.',
    hint: 'Identify the columns department_name and budget from the Departments table.',
    explanation: 'Selects the departments and their corresponding budgets to give a quick overview of corporate funding allocations.',
    correctSql: 'SELECT department_name, budget FROM Departments;',
    initialCode: 'SELECT ___ , ___ FROM ___ ;'
  },
  {
    id: 5,
    title: 'Unique Customer Cities',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'List all unique cities where your customers reside. Eliminate duplicates.',
    hint: 'Use the DISTINCT keyword before the column name city.',
    explanation: 'The DISTINCT keyword in SQL is used to return only unique (different) values from a specific column, removing all duplicates.',
    correctSql: 'SELECT DISTINCT city FROM Customers;',
    initialCode: 'SELECT DISTINCT ___ FROM Customers;'
  },
  {
    id: 6,
    title: 'Unique Employee Job Titles',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'Find all unique job titles among the employees in the organization.',
    hint: 'Select the DISTINCT values from the job_title column of the Employees table.',
    explanation: 'This query identifies all distinct occupational roles present in the Employees database table.',
    correctSql: 'SELECT DISTINCT job_title FROM Employees;',
    initialCode: '-- Retrieve distinct job titles\n'
  },
  {
    id: 7,
    title: 'Distinct Product Categories',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'Select all distinct product categories available in the inventory.',
    hint: 'Apply the DISTINCT keyword to the category column in the Products table.',
    explanation: 'Returns a unique list of categories represented by active product items in stock.',
    correctSql: 'SELECT DISTINCT category FROM Products;',
    initialCode: 'SELECT ___ category FROM Products;'
  },
  {
    id: 8,
    title: 'Represented Departments',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'Find the distinct department IDs represented in the Employees table.',
    hint: 'Query distinct department_id values from the Employees table.',
    explanation: 'Allows HR to see which departments currently have at least one assigned employee.',
    correctSql: 'SELECT DISTINCT department_id FROM Employees;',
    initialCode: '-- Write distinct query\n'
  },
  {
    id: 9,
    title: 'Employee Names and Emails',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'List the first_name, last_name, and corporate email of all employees.',
    hint: 'Specify first_name, last_name, and email from the Employees table.',
    explanation: 'Retrieves corporate contact credentials for all staff members.',
    correctSql: 'SELECT first_name, last_name, email FROM Employees;',
    initialCode: 'SELECT first_name, ___ , ___ FROM Employees;'
  },
  {
    id: 10,
    title: 'Retrieve Complete Department Details',
    topic: 'Basic SELECT',
    difficulty: 'Easy',
    question: 'Retrieve all columns from the Departments table.',
    hint: 'Use SELECT * from the Departments table.',
    explanation: 'Fetches the complete directory details of all organizational departments.',
    correctSql: 'SELECT * FROM Departments;',
    initialCode: '-- Select all departments\n'
  },

  // ==========================================
  // TOPIC 2: Filtering & Sorting (11-20)
  // ==========================================
  {
    id: 11,
    title: 'Filter Customers by City',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: "Find all details of customers who reside in 'New York'.",
    hint: "Use a WHERE clause to check if city equals 'New York'. Note that string literals must be in single quotes.",
    explanation: "The WHERE clause filters rows that meet a specific condition. Here, city must equal the literal string 'New York'.",
    correctSql: "SELECT * FROM Customers WHERE city = 'New York';",
    initialCode: 'SELECT * FROM Customers WHERE ___ = \'New York\';'
  },
  {
    id: 12,
    title: 'High-Priced Products',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: 'Find all products that have a price strictly greater than 200.',
    hint: 'Use a WHERE clause with the greater-than (>) comparison operator on the price column.',
    explanation: 'Filters the rows of the Products table, returning only products whose price is strictly greater than 200.00.',
    correctSql: 'SELECT * FROM Products WHERE price > 200;',
    initialCode: 'SELECT * FROM Products WHERE price ___ 200;'
  },
  {
    id: 13,
    title: 'Active Customers Sorted by Join Date',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: "Get all details of 'Active' customers, sorted by their join_date in descending order.",
    hint: "Use WHERE status = 'Active' and ORDER BY join_date DESC at the end of the query.",
    explanation: "The ORDER BY clause is used to sort results. Adding the DESC keyword sorts them from newest to oldest join dates.",
    correctSql: "SELECT * FROM Customers WHERE status = 'Active' ORDER BY join_date DESC;",
    initialCode: 'SELECT * FROM Customers WHERE status = \'Active\' ORDER BY ___ DESC;'
  },
  {
    id: 14,
    title: 'High Salary Staff Search',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: 'List all employees with an annual salary of at least 90,000, sorted by salary in descending order.',
    hint: 'Use the >= (greater than or equal to) operator in the WHERE clause and order by salary DESC.',
    explanation: 'Filters employees earning $90,000 or more, presenting them starting with the highest-paid individuals.',
    correctSql: 'SELECT * FROM Employees WHERE salary >= 90000 ORDER BY salary DESC;',
    initialCode: '-- Filter salaries and sort\n'
  },
  {
    id: 15,
    title: 'Find Completed Orders',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: "Retrieve all order records from the Orders table that have a status of 'Completed'.",
    hint: "Filter where status equals 'Completed' using the WHERE clause.",
    explanation: "Restricts order receipts to completed transactions only, helping isolate successful checkout events.",
    correctSql: "SELECT * FROM Orders WHERE status = 'Completed';",
    initialCode: 'SELECT * FROM Orders WHERE status = ___ ;'
  },
  {
    id: 16,
    title: 'Budget Electronics Filter',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: "Find all products in the 'Electronics' category with a price strictly under 500.",
    hint: "Combine two conditions in the WHERE clause using the logical AND operator: category = 'Electronics' AND price < 500.",
    explanation: 'The logical AND operator requires both filtering criteria (category matching and price thresholds) to evaluate as true for a record to be returned.',
    correctSql: "SELECT * FROM Products WHERE category = 'Electronics' AND price < 500;",
    initialCode: '-- Select budget electronics\n'
  },
  {
    id: 17,
    title: 'Pattern Matching Names',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: 'List all customers whose first name begins with the letter J.',
    hint: "Use the LIKE operator in your WHERE clause combined with the percentage wildcard: WHERE first_name LIKE 'J%'.",
    explanation: "The LIKE operator is used in WHERE clauses to search for specific character patterns. The '%' wildcard represents zero, one, or multiple characters.",
    correctSql: "SELECT * FROM Customers WHERE first_name LIKE 'J%';",
    initialCode: 'SELECT * FROM Customers WHERE first_name LIKE ___ ;'
  },
  {
    id: 18,
    title: 'Mid-Range Autumn Orders',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: 'Find all orders placed between 100 and 1000 in total amount.',
    hint: 'Use the BETWEEN operator on the total_amount column: WHERE total_amount BETWEEN 100 AND 1000.',
    explanation: 'The BETWEEN operator selects values within a given range (inclusive of endpoints), serving as a clean alternative to >= and <= combination.',
    correctSql: 'SELECT * FROM Orders WHERE total_amount BETWEEN 100 AND 1000;',
    initialCode: 'SELECT * FROM Orders WHERE total_amount BETWEEN ___ AND ___ ;'
  },
  {
    id: 19,
    title: 'Filter Recent Employees',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: "List all employees hired after '2022-01-01', sorted chronologically by their hire_date.",
    hint: "Filter with hire_date > '2022-01-01' and sort using ORDER BY hire_date ASC (or simply ORDER BY hire_date).",
    explanation: 'Chronological filtering compares dates as ISO-standard strings. Sorting defaults to ascending (ASC) order, starting with the earliest hire date.',
    correctSql: "SELECT * FROM Employees WHERE hire_date > '2022-01-01' ORDER BY hire_date;",
    initialCode: '-- Sort chronologically\n'
  },
  {
    id: 20,
    title: 'Low Stock Warnings',
    topic: 'Filtering & Sorting',
    difficulty: 'Easy',
    question: 'Find all products that have a stock quantity strictly less than 35, sorted by stock_quantity in ascending order.',
    hint: 'Use WHERE stock_quantity < 35 and ORDER BY stock_quantity.',
    explanation: 'Isolates inventory items that are running low in stock to alert operations, presenting the lowest stock items first.',
    correctSql: 'SELECT * FROM Products WHERE stock_quantity < 35 ORDER BY stock_quantity;',
    initialCode: 'SELECT * FROM Products WHERE stock_quantity ___ ORDER BY ___ ;'
  },

  // ==========================================
  // TOPIC 3: Aggregate Functions (21-30)
  // ==========================================
  {
    id: 21,
    title: 'Total Customer Count',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: 'Count the total number of customers registered in the database.',
    hint: 'Use the COUNT() aggregate function. You can pass * or customer_id inside the function.',
    explanation: 'COUNT(*) counts every row in the table, returning the total tally of customers.',
    correctSql: 'SELECT COUNT(*) FROM Customers;',
    initialCode: 'SELECT COUNT(___) FROM Customers;'
  },
  {
    id: 22,
    title: 'Sum of Corporate Budgets',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: 'Calculate the total budget of all departments combined.',
    hint: 'Use the SUM() function on the budget column from the Departments table.',
    explanation: 'The SUM() function adds up all numeric entries in a column across the selected rows.',
    correctSql: 'SELECT SUM(budget) FROM Departments;',
    initialCode: 'SELECT SUM(___) FROM Departments;'
  },
  {
    id: 23,
    title: 'Average Product Price',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: 'Find the average price of all products in the catalog.',
    hint: 'Use the AVG() aggregate function on the price column.',
    explanation: 'AVG() computes the mean price of all product rows to give catalog context.',
    correctSql: 'SELECT AVG(price) FROM Products;',
    initialCode: 'SELECT AVG(___) FROM Products;'
  },
  {
    id: 24,
    title: 'Maximum Order Value',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: 'Get the maximum single order total_amount from the Orders table.',
    hint: 'Use the MAX() aggregate function on the total_amount column.',
    explanation: 'MAX() returns the highest numeric value in the specified column, showing the single largest purchase amount.',
    correctSql: 'SELECT MAX(total_amount) FROM Orders;',
    initialCode: 'SELECT MAX(___) FROM Orders;'
  },
  {
    id: 25,
    title: 'Minimum Employee Salary',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: 'Find the minimum annual salary among all employees in the organization.',
    hint: 'Use the MIN() aggregate function on the salary column of the Employees table.',
    explanation: 'MIN() extracts the lowest salary figure recorded in the corporate roster.',
    correctSql: 'SELECT MIN(salary) FROM Employees;',
    initialCode: 'SELECT MIN(___) FROM Employees;'
  },
  {
    id: 26,
    title: 'Count Active Customer Base',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: "Count the number of customers whose account status is currently 'Active'.",
    hint: "Use COUNT(*) and add a WHERE status = 'Active' filter.",
    explanation: 'Combines an aggregate count with a conditional WHERE filter to isolate the size of the active user base.',
    correctSql: "SELECT COUNT(*) FROM Customers WHERE status = 'Active';",
    initialCode: 'SELECT COUNT(*) FROM Customers WHERE status = ___ ;'
  },
  {
    id: 27,
    title: 'Sum of Completed Revenues',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: "Calculate the sum of all order totals for transactions with a status of 'Completed'.",
    hint: "Sum the total_amount column and filter by WHERE status = 'Completed'.",
    explanation: 'Calculates actual corporate revenue by summing only successful, completed checkouts.',
    correctSql: "SELECT SUM(total_amount) FROM Orders WHERE status = 'Completed';",
    initialCode: 'SELECT SUM(total_amount) FROM Orders WHERE ___ = \'Completed\';'
  },
  {
    id: 28,
    title: 'Average Employee Compensation',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: 'Find the average annual salary of all employees.',
    hint: 'Use the AVG() function on the salary column of the Employees table.',
    explanation: 'Computes the standard mean salary for employee overhead budget planning.',
    correctSql: 'SELECT AVG(salary) FROM Employees;',
    initialCode: '-- Find average employee salary\n'
  },
  {
    id: 29,
    title: 'Most Expensive Product Cost',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: 'Find the highest product price in the catalog.',
    hint: 'Use MAX(price) on the Products table.',
    explanation: 'Retrieves the absolute peak price point in the current retail catalog.',
    correctSql: 'SELECT MAX(price) FROM Products;',
    initialCode: 'SELECT MAX(price) FROM ___ ;'
  },
  {
    id: 30,
    title: 'Cancelled Orders Counter',
    topic: 'Aggregate Functions',
    difficulty: 'Easy',
    question: "Count the total number of orders that have been 'Cancelled'.",
    hint: "Filter WHERE status = 'Cancelled' and use COUNT(*).",
    explanation: 'Monitors friction points by checking the volume of terminated client order transactions.',
    correctSql: "SELECT COUNT(*) FROM Orders WHERE status = 'Cancelled';",
    initialCode: '-- Count cancelled orders\n'
  },

  // ==========================================
  // TOPIC 4: GROUP BY (31-40)
  // ==========================================
  {
    id: 31,
    title: 'City-wise Customer Distribution',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Count the number of customers residing in each city. Project city and the customer count.',
    hint: 'Select city and COUNT(*), and include a GROUP BY city clause at the end.',
    explanation: 'The GROUP BY clause groups rows that have the same values into summary rows. Here, it counts customers separately for each city.',
    correctSql: 'SELECT city, COUNT(*) FROM Customers GROUP BY city;',
    initialCode: 'SELECT city, COUNT(*) FROM Customers GROUP BY ___ ;'
  },
  {
    id: 32,
    title: 'Average Category Pricing',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Find the average product price for each product category.',
    hint: 'Select category and AVG(price) from Products, and GROUP BY category.',
    explanation: 'Groups products by their inventory categories to discover the mean retail cost of items inside each category.',
    correctSql: 'SELECT category, AVG(price) FROM Products GROUP BY category;',
    initialCode: 'SELECT category, AVG(price) FROM Products GROUP BY ___ ;'
  },
  {
    id: 33,
    title: 'Total Order Spending By Customer',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Calculate the total amount spent on orders by each customer_id.',
    hint: 'Select customer_id and SUM(total_amount) from Orders, and group by customer_id.',
    explanation: 'Summing transaction values grouped by buyer IDs shows total gross customer lifetime value.',
    correctSql: 'SELECT customer_id, SUM(total_amount) FROM Orders GROUP BY customer_id;',
    initialCode: '-- Group orders by customer\n'
  },
  {
    id: 34,
    title: 'Department Headcount',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Count the number of employees currently hired in each department_id.',
    hint: 'Select department_id and COUNT(*) from Employees, and GROUP BY department_id.',
    explanation: 'Extracts team-size counts across corporate department IDs.',
    correctSql: 'SELECT department_id, COUNT(*) FROM Employees GROUP BY department_id;',
    initialCode: 'SELECT department_id, COUNT(*) FROM Employees GROUP BY ___ ;'
  },
  {
    id: 35,
    title: 'Budget Allocation By Location',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Find the sum of budgets for each department location.',
    hint: 'Select location and SUM(budget) from Departments, and GROUP BY location.',
    explanation: 'Collates department financial records by geographic office hub locations.',
    correctSql: 'SELECT location, SUM(budget) FROM Departments GROUP BY location;',
    initialCode: '-- Group budget by location\n'
  },
  {
    id: 36,
    title: 'Peak Salary By Role',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Find the maximum employee salary for each distinct job_title.',
    hint: 'Select job_title and MAX(salary) from Employees, grouping by job_title.',
    explanation: 'Gives insight into compensation ceilings across different operational titles.',
    correctSql: 'SELECT job_title, MAX(salary) FROM Employees GROUP BY job_title;',
    initialCode: 'SELECT job_title, MAX(salary) FROM Employees GROUP BY ___ ;'
  },
  {
    id: 37,
    title: 'Stock Volume By Category',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Calculate the total sum of stock_quantity for each product category.',
    hint: 'Select category and SUM(stock_quantity) from Products, and group by category.',
    explanation: 'Assesses product categories to determine total physical inventory storage allocations.',
    correctSql: 'SELECT category, SUM(stock_quantity) FROM Products GROUP BY category;',
    initialCode: '-- Group stock by category\n'
  },
  {
    id: 38,
    title: 'Order Status Counts',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Count how many orders exist in each order status category.',
    hint: 'Select status and COUNT(*) from Orders, and GROUP BY status.',
    explanation: 'Helps fulfillment teams evaluate open order load by state counts.',
    correctSql: 'SELECT status, COUNT(*) FROM Orders GROUP BY status;',
    initialCode: 'SELECT status, COUNT(*) FROM Orders GROUP BY ___ ;'
  },
  {
    id: 39,
    title: 'Manager Headcount Control',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Group employees by manager_id to find how many employees report directly to each manager. Exclude employees with no manager.',
    hint: 'Select manager_id and COUNT(*), group by manager_id, and filter out NULL managers using WHERE manager_id IS NOT NULL.',
    explanation: 'Aggregates team reporting lines to check supervisor headcount load, skipping top-level executives.',
    correctSql: 'SELECT manager_id, COUNT(*) FROM Employees WHERE manager_id IS NOT NULL GROUP BY manager_id;',
    initialCode: 'SELECT manager_id, COUNT(*) FROM Employees WHERE manager_id IS NOT NULL GROUP BY ___ ;'
  },
  {
    id: 40,
    title: 'Earliest Join Date By Status',
    topic: 'GROUP BY',
    difficulty: 'Medium',
    question: 'Find the earliest join_date for each customer status group.',
    hint: 'Select status and MIN(join_date) from Customers, grouped by status.',
    explanation: 'Calculates the age of the oldest account registration within active and inactive cohort pools.',
    correctSql: 'SELECT status, MIN(join_date) FROM Customers GROUP BY status;',
    initialCode: '-- Find earliest join date by status\n'
  },

  // ==========================================
  // TOPIC 5: HAVING (41-50)
  // ==========================================
  {
    id: 41,
    title: 'Densely Populated Cities',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'Find all cities that have more than 1 registered customer. Output city and customer count.',
    hint: 'Use GROUP BY city and a HAVING clause checking COUNT(*) > 1.',
    explanation: 'The HAVING clause filters grouped summaries. Unlike WHERE, HAVING applies directly to aggregated expressions (like COUNT).',
    correctSql: 'SELECT city, COUNT(*) FROM Customers GROUP BY city HAVING COUNT(*) > 1;',
    initialCode: 'SELECT city, COUNT(*) FROM Customers GROUP BY city HAVING COUNT(*) ___ 1;'
  },
  {
    id: 42,
    title: 'Premium Product Categories',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'List all product categories that have an average unit price strictly greater than 150.',
    hint: 'Group by category, select average price, and add HAVING AVG(price) > 150.',
    explanation: 'Isolates and filters product categories where the general average listing price qualifies as premium grade.',
    correctSql: 'SELECT category, AVG(price) FROM Products GROUP BY category HAVING AVG(price) > 150;',
    initialCode: 'SELECT category, AVG(price) FROM Products GROUP BY category HAVING ___ > 150;'
  },
  {
    id: 43,
    title: 'High-Value Customer Orders',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'Find the customer_ids whose total order amount spent in aggregate across all orders is strictly greater than 500.',
    hint: 'Group by customer_id, select SUM(total_amount), and filter with HAVING SUM(total_amount) > 500.',
    explanation: 'Calculates the total aggregate spend per customer, filtering out accounts whose lifecycle spend is $500 or less.',
    correctSql: 'SELECT customer_id, SUM(total_amount) FROM Orders GROUP BY customer_id HAVING SUM(total_amount) > 500;',
    initialCode: '-- Filter spenders with HAVING\n'
  },
  {
    id: 44,
    title: 'High-Cost Departments',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'List department_ids where the total salary expenditure of all their employees combined is strictly greater than 150,000.',
    hint: 'Group Employees by department_id, summing salaries, and filter with HAVING SUM(salary) > 150000.',
    explanation: 'Helps finance detect high-overhead groups where annual combined salary output exceeds $150,000.',
    correctSql: 'SELECT department_id, SUM(salary) FROM Employees GROUP BY department_id HAVING SUM(salary) > 150000;',
    initialCode: 'SELECT department_id, SUM(salary) FROM Employees GROUP BY department_id HAVING ___ > 150000;'
  },
  {
    id: 45,
    title: 'Luxury Categories Check',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'Find product categories where the highest single product price is strictly greater than 500.',
    hint: 'Group Products by category, select category and MAX(price), and filter HAVING MAX(price) > 500.',
    explanation: 'Queries categories to see which ones stock at least one high-tier luxury item.',
    correctSql: 'SELECT category, MAX(price) FROM Products GROUP BY category HAVING MAX(price) > 500;',
    initialCode: '-- Check luxury categories\n'
  },
  {
    id: 46,
    title: 'Active Hub Cities',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'Find cities with strictly more than 1 active customer. Filter the customers before grouping.',
    hint: "Use WHERE status = 'Active', then GROUP BY city, and add HAVING COUNT(*) > 1.",
    explanation: 'Shows how WHERE filters individual records (active status) before GROUP BY combines them, and HAVING filters the final group counts.',
    correctSql: "SELECT city, COUNT(*) FROM Customers WHERE status = 'Active' GROUP BY city HAVING COUNT(*) > 1;",
    initialCode: 'SELECT city, COUNT(*) FROM Customers WHERE status = \'Active\' GROUP BY city HAVING ___ > 1;'
  },
  {
    id: 47,
    title: 'High Direct-Reports Supervisors',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'Identify the manager_ids who supervise strictly more than 1 employee directly.',
    hint: 'Group Employees by manager_id, filter WHERE manager_id IS NOT NULL, and apply HAVING COUNT(*) > 1.',
    explanation: 'Pinpoints supervisors who have a heavy managerial load, meaning multiple direct reports.',
    correctSql: 'SELECT manager_id, COUNT(*) FROM Employees WHERE manager_id IS NOT NULL GROUP BY manager_id HAVING COUNT(*) > 1;',
    initialCode: '-- Find supervisors with multiple reports\n'
  },
  {
    id: 48,
    title: 'Highly Utilized Order Statuses',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'Get order statuses that have strictly more than 2 orders registered under them.',
    hint: 'Group Orders by status and filter HAVING COUNT(*) > 2.',
    explanation: 'Displays transaction statuses that represent the bulk of business activities.',
    correctSql: 'SELECT status, COUNT(*) FROM Orders GROUP BY status HAVING COUNT(*) > 2;',
    initialCode: 'SELECT status, COUNT(*) FROM Orders GROUP BY status HAVING ___ ;'
  },
  {
    id: 49,
    title: 'High-Minimum Salary Departments',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'List department_ids where the minimum employee salary within that department is strictly greater than 60,000.',
    hint: 'Group by department_id and filter HAVING MIN(salary) > 60000.',
    explanation: 'Locates departments that have highly specialized or well-compensated entry roles with base salaries over $60,000.',
    correctSql: 'SELECT department_id, MIN(salary) FROM Employees GROUP BY department_id HAVING MIN(salary) > 60000;',
    initialCode: '-- Filter minimum salary by department\n'
  },
  {
    id: 50,
    title: 'Densely Populated Status Cohorts',
    topic: 'HAVING',
    difficulty: 'Medium',
    question: 'Find customer status groups that have strictly more than 5 registered customers.',
    hint: 'Group Customers by status, selecting status and COUNT(*), and filter HAVING COUNT(*) > 5.',
    explanation: 'Validates which customer cohorts hold majorities of the registered profile base.',
    correctSql: 'SELECT status, COUNT(*) FROM Customers GROUP BY status HAVING COUNT(*) > 5;',
    initialCode: 'SELECT status, COUNT(*) FROM Customers GROUP BY status HAVING ___ > 5;'
  },

  // ==========================================
  // TOPIC 6: JOINS (51-60)
  // ==========================================
  {
    id: 51,
    title: 'Retrieve Orders with Customer Names',
    topic: 'JOINS',
    difficulty: 'Medium',
    question: "Retrieve each order's order_id, order_date, total_amount, alongside its buyer's first_name and last_name.",
    hint: 'Perform an INNER JOIN between Orders and Customers ON Orders.customer_id = Customers.customer_id.',
    explanation: 'An INNER JOIN matches records from two tables based on a common key. Here, customer_id links the transactions to buyer accounts.',
    correctSql: 'SELECT Orders.order_id, Orders.order_date, Orders.total_amount, Customers.first_name, Customers.last_name FROM Orders INNER JOIN Customers ON Orders.customer_id = Customers.customer_id;',
    initialCode: 'SELECT O.order_id, O.order_date, O.total_amount, C.first_name, C.last_name FROM Orders O INNER JOIN Customers C ON ___ = ___ ;'
  },
  {
    id: 52,
    title: 'List Employees and Department Names',
    topic: 'JOINS',
    difficulty: 'Medium',
    question: "Retrieve all employee first_name, last_name, job_title, and their corresponding department_name.",
    hint: 'Join the Employees and Departments tables on department_id.',
    explanation: 'Joins corporate staff records with department profiles to display the actual division name instead of just its ID.',
    correctSql: 'SELECT Employees.first_name, Employees.last_name, Employees.job_title, Departments.department_name FROM Employees INNER JOIN Departments ON Employees.department_id = Departments.department_id;',
    initialCode: 'SELECT E.first_name, E.last_name, E.job_title, D.department_name FROM Employees E INNER JOIN Departments D ON ___ ;'
  },
  {
    id: 53,
    title: 'New York Orders Search',
    topic: 'JOINS',
    difficulty: 'Medium',
    question: "Find all order details (order_id, total_amount, order_date) placed specifically by customers who reside in 'New York'.",
    hint: "Join Orders with Customers ON Orders.customer_id = Customers.customer_id and add a WHERE Customers.city = 'New York' filter.",
    explanation: 'Uses a JOIN combined with a WHERE condition to filter transactions originating from a specific regional city.',
    correctSql: "SELECT Orders.order_id, Orders.total_amount, Orders.order_date FROM Orders INNER JOIN Customers ON Orders.customer_id = Customers.customer_id WHERE Customers.city = 'New York';",
    initialCode: '-- Select NY orders\n'
  },
  {
    id: 54,
    title: 'Fulfillment Audit (LEFT JOIN)',
    topic: 'JOINS',
    difficulty: 'Medium',
    question: 'List all customers (first_name, last_name, email) and their order_id records. Include customers who have never placed an order.',
    hint: 'Use a LEFT JOIN from Customers to Orders. This ensures all rows from the left table (Customers) are kept even if no matches exist on the right.',
    explanation: 'A LEFT JOIN returns all records from the left table and matched records from the right. If there is no match, the result is NULL on the right side.',
    correctSql: 'SELECT Customers.first_name, Customers.last_name, Customers.email, Orders.order_id FROM Customers LEFT JOIN Orders ON Customers.customer_id = Orders.customer_id;',
    initialCode: 'SELECT C.first_name, C.last_name, C.email, O.order_id FROM Customers C LEFT JOIN Orders O ON ___ ;'
  },
  {
    id: 55,
    title: 'Manager Names (Self Join)',
    topic: 'JOINS',
    difficulty: 'Hard',
    question: "Retrieve employee first_name, last_name and their manager's first_name and last_name from the Employees table.",
    hint: 'Alias the Employees table twice (e.g., E for employee, M for manager) and join ON E.manager_id = M.employee_id.',
    explanation: 'A self join is a regular join in which a table is joined with itself. This is useful for querying hierarchical or relational dependencies inside a single table.',
    correctSql: 'SELECT E.first_name AS employee_first, E.last_name AS employee_last, M.first_name AS manager_first, M.last_name AS manager_last FROM Employees E INNER JOIN Employees M ON E.manager_id = M.employee_id;',
    initialCode: 'SELECT E.first_name AS employee_first, E.last_name AS employee_last, M.first_name AS manager_first, M.last_name AS manager_last FROM Employees E INNER JOIN Employees M ON ___ ;'
  },
  {
    id: 56,
    title: 'Department Locations and Budgets',
    topic: 'JOINS',
    difficulty: 'Medium',
    question: 'Find all employee names (first_name, last_name) alongside their department budget and department location.',
    hint: 'Join Employees and Departments on department_id, projecting employee names, budget, and location.',
    explanation: 'Exposes financial context of staff overhead by connecting personnel data directly with corporate regional properties.',
    correctSql: 'SELECT Employees.first_name, Employees.last_name, Departments.budget, Departments.location FROM Employees INNER JOIN Departments ON Employees.department_id = Departments.department_id;',
    initialCode: '-- Join staff and department details\n'
  },
  {
    id: 57,
    title: 'Department Salary Allocations',
    topic: 'JOINS',
    difficulty: 'Medium',
    question: 'Find the total sum of employee salaries for each department_name. Output department_name and total_salary.',
    hint: 'Join Employees and Departments on department_id, group the results by D.department_name, and select SUM(E.salary).',
    explanation: 'Calculates active salary overhead per named department by joining and grouping datasets.',
    correctSql: 'SELECT Departments.department_name, SUM(Employees.salary) AS total_salary FROM Departments INNER JOIN Employees ON Departments.department_id = Employees.department_id GROUP BY Departments.department_name;',
    initialCode: 'SELECT D.department_name, SUM(E.salary) AS total_salary FROM Departments D INNER JOIN Employees E ON ___ GROUP BY ___ ;'
  },
  {
    id: 58,
    title: 'San Francisco Office Employees',
    topic: 'JOINS',
    difficulty: 'Medium',
    question: "List first_name, last_name, and job_title of all employees who work in departments located in 'San Francisco'.",
    hint: "Join Employees with Departments ON Employees.department_id = Departments.department_id and filter WHERE Departments.location = 'San Francisco'.",
    explanation: 'Locates staff in specific office locations, resolving department addresses through relational joins.',
    correctSql: "SELECT Employees.first_name, Employees.last_name, Employees.job_title FROM Employees INNER JOIN Departments ON Employees.department_id = Departments.department_id WHERE Departments.location = 'San Francisco';",
    initialCode: '-- SF employees query\n'
  },
  {
    id: 59,
    title: 'Idle Customer Audit (LEFT JOIN and NULL Filter)',
    topic: 'JOINS',
    difficulty: 'Medium',
    question: 'Find first_name, last_name, and email of customers who have never placed any orders.',
    hint: 'Perform a LEFT JOIN from Customers to Orders on customer_id, and filter with a WHERE clause checking WHERE Orders.order_id IS NULL.',
    explanation: 'Using a LEFT JOIN and filtering right-table keys for NULL isolates records on the left that have no matching records on the right.',
    correctSql: 'SELECT Customers.first_name, Customers.last_name, Customers.email FROM Customers LEFT JOIN Orders ON Customers.customer_id = Orders.customer_id WHERE Orders.order_id IS NULL;',
    initialCode: 'SELECT C.first_name, C.last_name, C.email FROM Customers C LEFT JOIN Orders O ON C.customer_id = O.customer_id WHERE ___ IS NULL;'
  },
  {
    id: 60,
    title: 'Completed Order Details and Location',
    topic: 'JOINS',
    difficulty: 'Medium',
    question: "Get details of all 'Completed' orders, showing order_id, order_date, total_amount, alongside the customer's city.",
    hint: "Join Orders with Customers on customer_id, filtering WHERE Orders.status = 'Completed'.",
    explanation: 'Connects completed transactions to geographical markets to aid sales regional research.',
    correctSql: "SELECT Orders.order_id, Orders.order_date, Orders.total_amount, Customers.city FROM Orders INNER JOIN Customers ON Orders.customer_id = Customers.customer_id WHERE Orders.status = 'Completed';",
    initialCode: '-- Get city for completed orders\n'
  },

  // ==========================================
  // TOPIC 7: Subqueries (61-70)
  // ==========================================
  {
    id: 61,
    title: 'Highly Compensated Employees',
    topic: 'Subqueries',
    difficulty: 'Medium',
    question: 'Find first_name, last_name, and salary of employees who earn strictly more than the global average salary.',
    hint: 'Use a subquery in the WHERE clause: WHERE salary > (SELECT AVG(salary) FROM Employees).',
    explanation: 'A subquery is a query nested inside another query. The inner query calculates the global average salary ($94,000), which the outer query uses to filter.',
    correctSql: 'SELECT first_name, last_name, salary FROM Employees WHERE salary > (SELECT AVG(salary) FROM Employees);',
    initialCode: 'SELECT first_name, last_name, salary FROM Employees WHERE salary > (SELECT AVG(___) FROM Employees);'
  },
  {
    id: 62,
    title: 'Customer Purchases Check (Subquery)',
    topic: 'Subqueries',
    difficulty: 'Medium',
    question: 'Find the first_name, last_name, and email of customers who have placed at least one order using an IN subquery.',
    hint: 'Filter customers WHERE customer_id IN (SELECT customer_id FROM Orders).',
    explanation: 'The IN operator checks if a value matches any value in a subquery list. This returns customers with associated order activity.',
    correctSql: 'SELECT first_name, last_name, email FROM Customers WHERE customer_id IN (SELECT customer_id FROM Orders);',
    initialCode: 'SELECT first_name, last_name, email FROM Customers WHERE customer_id IN (SELECT ___ FROM Orders);'
  },
  {
    id: 63,
    title: 'Ultra-Premium Products Check',
    topic: 'Subqueries',
    difficulty: 'Medium',
    question: "Find all products with a price strictly greater than the maximum price in the 'Furniture' category.",
    hint: "Use a subquery to find the peak price in furniture: WHERE price > (SELECT MAX(price) FROM Products WHERE category = 'Furniture').",
    explanation: 'Computes the absolute peak price point of the furniture catalog, then finds catalog products listed higher.',
    correctSql: "SELECT * FROM Products WHERE price > (SELECT MAX(price) FROM Products WHERE category = 'Furniture');",
    initialCode: '-- Products higher than maximum furniture price\n'
  },
  {
    id: 64,
    title: 'Co-resident of John Doe',
    topic: 'Subqueries',
    difficulty: 'Medium',
    question: "Find first_name, last_name, and city of customers who reside in the same city as John Doe (customer_id = 1). Exclude John Doe from the results.",
    hint: "Filter where city = (SELECT city FROM Customers WHERE customer_id = 1) AND customer_id != 1.",
    explanation: 'Dynamic query filtering: queries John Doe’s city, uses it to locate neighbors, and excludes the reference person.',
    correctSql: 'SELECT first_name, last_name, city FROM Customers WHERE city = (SELECT city FROM Customers WHERE customer_id = 1) AND customer_id != 1;',
    initialCode: 'SELECT first_name, last_name, city FROM Customers WHERE city = (SELECT city FROM Customers WHERE customer_id = 1) AND customer_id ___ ;'
  },
  {
    id: 65,
    title: 'Max-Budget Department Finder',
    topic: 'Subqueries',
    difficulty: 'Hard',
    question: 'Find department_name, budget, and location of the department(s) with the highest budget.',
    hint: 'Use a subquery in the WHERE clause: WHERE budget = (SELECT MAX(budget) FROM Departments).',
    explanation: 'Extracts departments matching the maximum budget limit, dynamically handling ties if multiple departments share the peak budget.',
    correctSql: 'SELECT department_name, budget, location FROM Departments WHERE budget = (SELECT MAX(budget) FROM Departments);',
    initialCode: 'SELECT department_name, budget, location FROM Departments WHERE budget = (SELECT ___ FROM Departments);'
  },
  {
    id: 66,
    title: 'Above-Average Orders',
    topic: 'Subqueries',
    difficulty: 'Medium',
    question: 'Retrieve order_id and total_amount for orders that are strictly above the average total amount of all orders.',
    hint: 'Use a subquery inside the WHERE clause comparing total_amount to AVG(total_amount).',
    explanation: 'Nested aggregate evaluation: dynamically computes the mean order total ($448.49), showing only higher-than-average checkouts.',
    correctSql: 'SELECT order_id, total_amount FROM Orders WHERE total_amount > (SELECT AVG(total_amount) FROM Orders);',
    initialCode: '-- Select above average orders\n'
  },
  {
    id: 67,
    title: 'Budget Electronics Alternatives',
    topic: 'Subqueries',
    difficulty: 'Medium',
    question: "Find products that have a price lower than the average price of all 'Electronics' category products.",
    hint: "Find average electronics cost first: WHERE price < (SELECT AVG(price) FROM Products WHERE category = 'Electronics').",
    explanation: 'Filters for items that are cheaper than the average of the electronics category specifically.',
    correctSql: "SELECT * FROM Products WHERE price < (SELECT AVG(price) FROM Products WHERE category = 'Electronics');",
    initialCode: 'SELECT * FROM Products WHERE price < (SELECT AVG(price) FROM Products WHERE category = ___ );'
  },
  {
    id: 68,
    title: 'Second Highest Salary',
    topic: 'Subqueries',
    difficulty: 'Hard',
    question: 'Find the second highest salary among all employees in the organization.',
    hint: 'Select MAX(salary) from Employees where salary < (SELECT MAX(salary) FROM Employees).',
    explanation: 'Classic interview question. Subquery extracts the absolute top salary ($140,000), and the outer query grabs the maximum salary that is strictly less than that peak.',
    correctSql: 'SELECT MAX(salary) AS second_highest FROM Employees WHERE salary < (SELECT MAX(salary) FROM Employees);',
    initialCode: 'SELECT MAX(salary) FROM Employees WHERE salary < (SELECT MAX(salary) FROM ___ );'
  },
  {
    id: 69,
    title: 'Employees in Wealthy Departments',
    topic: 'Subqueries',
    difficulty: 'Medium',
    question: 'Retrieve first_name, last_name, and job_title of employees who belong to departments with an operating budget strictly greater than 400,000.',
    hint: 'Use a subquery: WHERE department_id IN (SELECT department_id FROM Departments WHERE budget > 400000).',
    explanation: 'Filters staff by checking if their department belongs to the high-budget subset generated by the subquery.',
    correctSql: 'SELECT first_name, last_name, job_title FROM Employees WHERE department_id IN (SELECT department_id FROM Departments WHERE budget > 400000);',
    initialCode: '-- Write query with subquery\n'
  },
  {
    id: 70,
    title: 'Idle Customer Profiles (Subquery)',
    topic: 'Subqueries',
    difficulty: 'Medium',
    question: 'Find the first_name, last_name, and email of customers who have never placed any orders, using a NOT IN subquery.',
    hint: 'Filter customers WHERE customer_id NOT IN (SELECT customer_id FROM Orders).',
    explanation: 'The NOT IN operator filters out customer IDs who have corresponding orders, isolating completely idle customer accounts.',
    correctSql: 'SELECT first_name, last_name, email FROM Customers WHERE customer_id NOT IN (SELECT customer_id FROM Orders);',
    initialCode: 'SELECT first_name, last_name, email FROM Customers WHERE customer_id NOT IN (SELECT ___ FROM Orders);'
  },

  // ==========================================
  // TOPIC 8: Views (71-80)
  // ==========================================
  {
    id: 71,
    title: 'Create Active Customers View',
    topic: 'Views',
    difficulty: 'Medium',
    question: "Create a database VIEW named 'ActiveCustomers' that projects all columns of customers whose status is 'Active'.",
    hint: "Use CREATE VIEW ActiveCustomers AS followed by the SELECT query: SELECT * FROM Customers WHERE status = 'Active'.",
    explanation: 'A VIEW is a virtual table based on the result-set of an SQL statement. It simplifies data access and encapsulates filtering logic.',
    correctSql: "CREATE VIEW ActiveCustomers AS SELECT * FROM Customers WHERE status = 'Active';",
    initialCode: 'CREATE VIEW ActiveCustomers AS SELECT * FROM Customers WHERE ___ = \'Active\';'
  },
  {
    id: 72,
    title: 'Create High Value Orders View',
    topic: 'Views',
    difficulty: 'Medium',
    question: "Create a database VIEW named 'HighValueOrders' that contains orders with a total_amount strictly greater than 500.",
    hint: 'Use CREATE VIEW HighValueOrders AS SELECT * FROM Orders WHERE total_amount > 500.',
    explanation: 'Creates a reusable schema-level virtual table that abstracts transactions filtering, focusing on high-revenue orders.',
    correctSql: 'CREATE VIEW HighValueOrders AS SELECT * FROM Orders WHERE total_amount > 500;',
    initialCode: 'CREATE VIEW HighValueOrders AS ___ ;'
  },
  {
    id: 73,
    title: 'Staffing Directory View',
    topic: 'Views',
    difficulty: 'Hard',
    question: "Create a database VIEW named 'EmployeeDepartments' that joins Employees and Departments to show employee_id, first_name, last_name, job_title, and department_name.",
    hint: 'Join Employees and Departments, and prefix the statement with CREATE VIEW EmployeeDepartments AS.',
    explanation: 'Encapsulates a relational join into a virtual entity, allowing developers to query flat directories instead of writing joins repeatedly.',
    correctSql: 'CREATE VIEW EmployeeDepartments AS SELECT Employees.employee_id, Employees.first_name, Employees.last_name, Employees.job_title, Departments.department_name FROM Employees INNER JOIN Departments ON Employees.department_id = Departments.department_id;',
    initialCode: 'CREATE VIEW EmployeeDepartments AS SELECT ___ FROM Employees INNER JOIN Departments ON ___ ;'
  },
  {
    id: 74,
    title: 'Create Electronics Inventory View',
    topic: 'Views',
    difficulty: 'Medium',
    question: "Create a database VIEW named 'ElectronicsInventory' that selects all product columns for items belonging to the 'Electronics' category.",
    hint: "Use CREATE VIEW ElectronicsInventory AS SELECT * FROM Products WHERE category = 'Electronics'.",
    explanation: 'Exposes category-specific inventory dimensions, shielding client operations from other inventory sectors.',
    correctSql: "CREATE VIEW ElectronicsInventory AS SELECT * FROM Products WHERE category = 'Electronics';",
    initialCode: '-- Create electronics view\n'
  },
  {
    id: 75,
    title: 'Customer Order Count Summary View',
    topic: 'Views',
    difficulty: 'Hard',
    question: "Create a database VIEW named 'CustomerOrderSummary' showing customer_id, first_name, last_name, and a count of their orders as 'order_count'.",
    hint: 'Perform a LEFT JOIN from Customers to Orders, group by C.customer_id, C.first_name, C.last_name, and aggregate COUNT(O.order_id) AS order_count.',
    explanation: 'Aggregates statistics into a virtual view, streamlining customer metrics lookup.',
    correctSql: 'CREATE VIEW CustomerOrderSummary AS SELECT Customers.customer_id, Customers.first_name, Customers.last_name, COUNT(Orders.order_id) AS order_count FROM Customers LEFT JOIN Orders ON Customers.customer_id = Orders.customer_id GROUP BY Customers.customer_id, Customers.first_name, Customers.last_name;',
    initialCode: 'CREATE VIEW CustomerOrderSummary AS SELECT C.customer_id, C.first_name, C.last_name, COUNT(O.order_id) AS order_count FROM Customers C LEFT JOIN Orders O ON C.customer_id = O.customer_id GROUP BY ___ ;'
  },
  {
    id: 76,
    title: 'Drop View Statement',
    topic: 'Views',
    difficulty: 'Easy',
    question: "Drop the VIEW named 'ActiveCustomers' if it currently exists in the schema.",
    hint: 'Use the statement: DROP VIEW IF EXISTS ActiveCustomers;.',
    explanation: 'The DROP VIEW statement removes a virtual view definition from the schema safely without affecting physical records.',
    correctSql: 'DROP VIEW IF EXISTS ActiveCustomers;',
    initialCode: 'DROP VIEW ___ ActiveCustomers;'
  },
  {
    id: 77,
    title: 'Query View Data',
    topic: 'Views',
    difficulty: 'Easy',
    question: "Query all columns and records from the view named 'EmployeeDepartments'.",
    hint: 'Treat the view exactly like a normal table: SELECT * FROM EmployeeDepartments;.',
    explanation: 'Once a view is created, it can be queried using standard SELECT statements just like physical database tables.',
    correctSql: 'SELECT * FROM EmployeeDepartments;',
    initialCode: 'SELECT * FROM ___ ;'
  },
  {
    id: 78,
    title: 'Create Boston Customers View',
    topic: 'Views',
    difficulty: 'Medium',
    question: "Create a database VIEW named 'BostonCustomers' displaying customers residing in 'Boston'.",
    hint: "Use CREATE VIEW BostonCustomers AS SELECT * FROM Customers WHERE city = 'Boston'.",
    explanation: 'Encapsulates demographic filters for localized customer groups.',
    correctSql: "CREATE VIEW BostonCustomers AS SELECT * FROM Customers WHERE city = 'Boston';",
    initialCode: '-- Create Boston customers view\n'
  },
  {
    id: 79,
    title: 'Create Highly Paid Employees View',
    topic: 'Views',
    difficulty: 'Medium',
    question: "Create a database VIEW named 'HighlyPaidEmployees' containing details of employees with salary strictly greater than 100,000.",
    hint: 'Use CREATE VIEW HighlyPaidEmployees AS SELECT * FROM Employees WHERE salary > 100000.',
    explanation: 'Saves filter parameters for high compensation brackets into a virtual table.',
    correctSql: 'CREATE VIEW HighlyPaidEmployees AS SELECT * FROM Employees WHERE salary > 100000;',
    initialCode: 'CREATE VIEW HighlyPaidEmployees AS SELECT * FROM Employees WHERE ___ > 100000;'
  },
  {
    id: 80,
    title: 'Create Regional Department Budgets View',
    topic: 'Views',
    difficulty: 'Hard',
    question: "Create a database VIEW named 'RegionalBudgets' that displays each location alongside the sum of budgets in that location as 'total_budget'.",
    hint: 'Use CREATE VIEW RegionalBudgets AS SELECT location, SUM(budget) AS total_budget FROM Departments GROUP BY location.',
    explanation: 'Exposes financial regional budgets without sharing internal granular department details.',
    correctSql: 'CREATE VIEW RegionalBudgets AS SELECT location, SUM(budget) AS total_budget FROM Departments GROUP BY location;',
    initialCode: '-- Create regional budgets view\n'
  },

  // ==========================================
  // TOPIC 9: Stored Procedures (81-90)
  // ==========================================
  {
    id: 81,
    title: 'Create Get All Customers Stored Procedure',
    topic: 'Stored Procedures',
    difficulty: 'Medium',
    question: "Create a stored procedure named 'GetAllCustomers' that executes a SELECT * FROM Customers statement.",
    hint: 'Use CREATE PROCEDURE GetAllCustomers() BEGIN SELECT * FROM Customers; END;',
    explanation: 'A stored procedure is a prepared SQL code block that you can save and reuse. It acts as an executable function inside the database server.',
    correctSql: 'CREATE PROCEDURE GetAllCustomers() BEGIN SELECT * FROM Customers; END;',
    initialCode: 'CREATE PROCEDURE GetAllCustomers() BEGIN ___ ; END;'
  },
  {
    id: 82,
    title: 'Stored Procedure with Parameter',
    topic: 'Stored Procedures',
    difficulty: 'Hard',
    question: "Create a stored procedure named 'GetProductsByCategory' that accepts an input VARCHAR(50) parameter named 'cat_name' and returns matching products.",
    hint: 'Use CREATE PROCEDURE GetProductsByCategory(IN cat_name VARCHAR(50)) BEGIN SELECT * FROM Products WHERE category = cat_name; END;.',
    explanation: 'Procedures can accept parameters (IN) to customize actions. Here, cat_name allows dynamically filtering inventory queries.',
    correctSql: 'CREATE PROCEDURE GetProductsByCategory(IN cat_name VARCHAR(50)) BEGIN SELECT * FROM Products WHERE category = cat_name; END;',
    initialCode: 'CREATE PROCEDURE GetProductsByCategory(IN cat_name VARCHAR(50)) BEGIN SELECT * FROM Products WHERE category = ___ ; END;'
  },
  {
    id: 83,
    title: 'Procedure for Salary Updates',
    topic: 'Stored Procedures',
    difficulty: 'Hard',
    question: 'Create a stored procedure named `UpdateEmployeeSalary` that takes an INT parameter `emp_id` and an INT parameter `new_salary`, and updates the matching employee record.',
    hint: 'Use UPDATE Employees SET salary = new_salary WHERE employee_id = emp_id inside the BEGIN/END block.',
    explanation: 'Demonstrates a stored procedure performing a transactional UPDATE write, centralizing the authorization logic for compensation adjustments.',
    correctSql: 'CREATE PROCEDURE UpdateEmployeeSalary(IN emp_id INT, IN new_salary INT) BEGIN UPDATE Employees SET salary = new_salary WHERE employee_id = emp_id; END;',
    initialCode: 'CREATE PROCEDURE UpdateEmployeeSalary(IN emp_id INT, IN new_salary INT) BEGIN UPDATE Employees SET salary = ___ WHERE ___ = ___ ; END;'
  },
  {
    id: 84,
    title: 'Procedure for Customer Spend Aggregation',
    topic: 'Stored Procedures',
    difficulty: 'Hard',
    question: 'Create a stored procedure `GetCustomerOrderTotal` that takes an INT parameter `cust_id` and outputs the sum of order totals as a SELECT result.',
    hint: 'Select SUM(total_amount) from Orders where customer_id = cust_id inside the BEGIN/END block.',
    explanation: 'Uses a procedural macro to fetch aggregated business figures for a specific target client.',
    correctSql: 'CREATE PROCEDURE GetCustomerOrderTotal(IN cust_id INT) BEGIN SELECT SUM(total_amount) FROM Orders WHERE customer_id = cust_id; END;',
    initialCode: '-- Create procedural query\n'
  },
  {
    id: 85,
    title: 'Procedure to Clean Inactive Profiles',
    topic: 'Stored Procedures',
    difficulty: 'Hard',
    question: "Create a stored procedure `DeleteInactiveCustomers` that deletes customers whose status is 'Inactive'.",
    hint: "Use DELETE FROM Customers WHERE status = 'Inactive' inside the procedure BEGIN/END block.",
    explanation: 'Exposes database maintenance routines as a unified macro operation.',
    correctSql: "CREATE PROCEDURE DeleteInactiveCustomers() BEGIN DELETE FROM Customers WHERE status = 'Inactive'; END;",
    initialCode: 'CREATE PROCEDURE DeleteInactiveCustomers() BEGIN ___ ; END;'
  },
  {
    id: 86,
    title: 'Procedure for Employee Headcount',
    topic: 'Stored Procedures',
    difficulty: 'Hard',
    question: "Create a stored procedure `GetEmployeeCountByDept` that accepts an INT parameter `dept_id` and returns the COUNT of matching employees.",
    hint: 'Query SELECT COUNT(*) FROM Employees WHERE department_id = dept_id inside BEGIN/END.',
    explanation: 'Encapsulates counting logic, safeguarding physical tables under an execution procedure.',
    correctSql: 'CREATE PROCEDURE GetEmployeeCountByDept(IN dept_id INT) BEGIN SELECT COUNT(*) FROM Employees WHERE department_id = dept_id; END;',
    initialCode: '-- Create procedure with IN dept_id\n'
  },
  {
    id: 87,
    title: 'Drop Stored Procedure',
    topic: 'Stored Procedures',
    difficulty: 'Easy',
    question: "Drop the stored procedure named 'GetAllCustomers' if it currently exists.",
    hint: 'Use the statement: DROP PROCEDURE IF EXISTS GetAllCustomers;.',
    explanation: 'Safely removes stored procedure configurations from database metadata catalogues.',
    correctSql: 'DROP PROCEDURE IF EXISTS GetAllCustomers;',
    initialCode: 'DROP PROCEDURE ___ GetAllCustomers;'
  },
  {
    id: 88,
    title: 'Procedure for High Stock Filtering',
    topic: 'Stored Procedures',
    difficulty: 'Hard',
    question: 'Create a stored procedure `GetProductsInStock` that returns all products with stock strictly above an INT parameter threshold `min_stock`.',
    hint: 'Query Products table filtering with stock_quantity > min_stock inside BEGIN/END.',
    explanation: 'Aids operations manager with dynamic stock threshold evaluations.',
    correctSql: 'CREATE PROCEDURE GetProductsInStock(IN min_stock INT) BEGIN SELECT * FROM Products WHERE stock_quantity > min_stock; END;',
    initialCode: 'CREATE PROCEDURE GetProductsInStock(IN min_stock INT) BEGIN ___ ; END;'
  },
  {
    id: 89,
    title: 'Procedure for Department Raise',
    topic: 'Stored Procedures',
    difficulty: 'Hard',
    question: 'Create a stored procedure `GiveRaiseToDepartment` that increases the salary of all employees in department_id `dept_id` by a decimal percentage parameter `multiplier`.',
    hint: 'Inside BEGIN/END, execute: UPDATE Employees SET salary = salary * multiplier WHERE department_id = dept_id;.',
    explanation: 'Multi-row update procedure implementing department compensation changes.',
    correctSql: 'CREATE PROCEDURE GiveRaiseToDepartment(IN dept_id INT, IN multiplier DECIMAL(3,2)) BEGIN UPDATE Employees SET salary = salary * multiplier WHERE department_id = dept_id; END;',
    initialCode: '-- Give salary raise procedure\n'
  },
  {
    id: 90,
    title: 'Procedure for Successful Purchases',
    topic: 'Stored Procedures',
    difficulty: 'Medium',
    question: "Create a stored procedure `GetCompletedOrders` that retrieves all order records where status is 'Completed'.",
    hint: "Use CREATE PROCEDURE GetCompletedOrders() BEGIN SELECT * FROM Orders WHERE status = 'Completed'; END;",
    explanation: 'Encapsulates completed transaction retrievals into a reusable routine.',
    correctSql: "CREATE PROCEDURE GetCompletedOrders() BEGIN SELECT * FROM Orders WHERE status = 'Completed'; END;",
    initialCode: 'CREATE PROCEDURE GetCompletedOrders() ___ ;'
  },

  // ==========================================
  // TOPIC 10: Triggers (91-100)
  // ==========================================
  {
    id: 91,
    title: 'Create After Customer Insert Trigger',
    topic: 'Triggers',
    difficulty: 'Hard',
    question: "Create an AFTER INSERT trigger named 'AfterCustomerInsert' on the Customers table that logs insertion (for our scenario, it can execute an audit insert or be a standard trigger declaration).",
    hint: 'Use CREATE TRIGGER AfterCustomerInsert AFTER INSERT ON Customers FOR EACH ROW BEGIN ... END (or equivalent syntax).',
    explanation: 'A trigger is a database object that automatically executes in response to certain events on a particular table, such as INSERT, UPDATE, or DELETE.',
    correctSql: 'CREATE TRIGGER AfterCustomerInsert AFTER INSERT ON Customers FOR EACH ROW BEGIN INSERT INTO AuditLogs(event) VALUES(\'New Customer\'); END;',
    initialCode: 'CREATE TRIGGER AfterCustomerInsert AFTER INSERT ON Customers FOR EACH ROW BEGIN ___ ; END;'
  },
  {
    id: 92,
    title: 'Before Update Validation Trigger',
    topic: 'Triggers',
    difficulty: 'Hard',
    question: "Create a BEFORE UPDATE trigger named 'ValidateProductPrice' on the Products table that checks if NEW.price is negative, and if so, sets it to 0.00.",
    hint: 'Use BEFORE UPDATE ON Products FOR EACH ROW BEGIN IF NEW.price < 0 THEN SET NEW.price = 0; END IF; END;.',
    explanation: 'BEFORE triggers can inspect and modify data values BEFORE they are committed to the disk, which is vital for enforcing business constraints.',
    correctSql: 'CREATE TRIGGER ValidateProductPrice BEFORE UPDATE ON Products FOR EACH ROW BEGIN IF NEW.price < 0 THEN SET NEW.price = 0; END IF; END;',
    initialCode: 'CREATE TRIGGER ValidateProductPrice BEFORE UPDATE ON Products FOR EACH ROW BEGIN IF NEW.price < 0 THEN SET NEW.price = ___ ; END IF; END;'
  },
  {
    id: 93,
    title: 'After Order Deletion Audit Trigger',
    topic: 'Triggers',
    difficulty: 'Hard',
    question: "Create an AFTER DELETE trigger on the Orders table named 'AfterOrderDelete' that writes an audit logging entry for each removed order row.",
    hint: "Trigger AFTER DELETE ON Orders FOR EACH ROW BEGIN INSERT INTO AuditLogs(event) VALUES('Order Deleted'); END;.",
    explanation: 'Fires immediately after orders are deleted, making sure removals are recorded in an audit trail.',
    correctSql: 'CREATE TRIGGER AfterOrderDelete AFTER DELETE ON Orders FOR EACH ROW BEGIN INSERT INTO AuditLogs(event) VALUES(\'Order Deleted\'); END;',
    initialCode: 'CREATE TRIGGER AfterOrderDelete AFTER DELETE ON Orders FOR EACH ROW BEGIN ___ ; END;'
  },
  {
    id: 94,
    title: 'Default Join Date Trigger',
    topic: 'Triggers',
    difficulty: 'Hard',
    question: "Create a BEFORE INSERT trigger named 'UpdateJoinDate' on the Customers table that sets NEW.join_date to CURRENT_DATE if it is inserted as NULL.",
    hint: 'Check IF NEW.join_date IS NULL THEN SET NEW.join_date = CURRENT_DATE; END IF;.',
    explanation: 'Ensures data completeness by automatically filling in timestamps if omitted during registrations.',
    correctSql: 'CREATE TRIGGER UpdateJoinDate BEFORE INSERT ON Customers FOR EACH ROW BEGIN IF NEW.join_date IS NULL THEN SET NEW.join_date = CURRENT_DATE; END IF; END;',
    initialCode: '-- Default timestamp trigger\n'
  },
  {
    id: 95,
    title: 'Salary Change Audit Trigger',
    topic: 'Triggers',
    difficulty: 'Hard',
    question: 'Create a BEFORE UPDATE trigger named `LogSalaryChange` on the Employees table that inserts a record into SalaryAudit when salary changes.',
    hint: "Trigger BEFORE UPDATE ON Employees FOR EACH ROW BEGIN IF OLD.salary != NEW.salary THEN INSERT INTO AuditLogs(event) VALUES('Salary Change'); END IF; END;",
    explanation: 'Tracks adjustments to compensation, creating transaction logs whenever compensation is modified.',
    correctSql: 'CREATE TRIGGER LogSalaryChange BEFORE UPDATE ON Employees FOR EACH ROW BEGIN IF OLD.salary != NEW.salary THEN INSERT INTO AuditLogs(event) VALUES(\'Salary Change\'); END IF; END;',
    initialCode: 'CREATE TRIGGER LogSalaryChange BEFORE UPDATE ON Employees FOR EACH ROW BEGIN IF OLD.salary != NEW.salary THEN ___ ; END IF; END;'
  },
  {
    id: 96,
    title: 'Drop Trigger Statement',
    topic: 'Triggers',
    difficulty: 'Easy',
    question: "Drop the trigger named 'ValidateProductPrice' if it exists on the Products table.",
    hint: 'Use the statement: DROP TRIGGER IF EXISTS ValidateProductPrice;.',
    explanation: 'The DROP TRIGGER statement safely deletes operational automation rules from the database catalog.',
    correctSql: 'DROP TRIGGER IF EXISTS ValidateProductPrice;',
    initialCode: 'DROP TRIGGER ___ ValidateProductPrice;'
  },
  {
    id: 97,
    title: 'Email Format Sanitizer Trigger',
    topic: 'Triggers',
    difficulty: 'Hard',
    question: "Create a BEFORE INSERT trigger named 'EnsureValidEmail' on the Customers table that aborts or logs an error if the email does not contain the '@' character.",
    hint: "Check IF NEW.email NOT LIKE '%@%' THEN SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Invalid Email'; END IF;.",
    explanation: 'Blocks invalid email configurations at the database tier using the SIGNAL SQLSTATE error handling mechanism.',
    correctSql: 'CREATE TRIGGER EnsureValidEmail BEFORE INSERT ON Customers FOR EACH ROW BEGIN IF NEW.email NOT LIKE \'%@%\' THEN SIGNAL SQLSTATE \'45000\' SET MESSAGE_TEXT = \'Invalid Email\'; END IF; END;',
    initialCode: 'CREATE TRIGGER EnsureValidEmail BEFORE INSERT ON Customers FOR EACH ROW BEGIN IF NEW.email NOT LIKE \'%@%\' THEN ___ ; END IF; END;'
  },
  {
    id: 98,
    title: 'Trigger for High Value Order Warning',
    topic: 'Triggers',
    difficulty: 'Hard',
    question: 'Create an AFTER UPDATE trigger on the Orders table named `FlagHighAmount` that logs if NEW.total_amount exceeds 10,000.',
    hint: "Check IF NEW.total_amount > 10000 THEN INSERT INTO AuditLogs(event) VALUES('High Value Order'); END IF;.",
    explanation: 'Alerts financial operations automatically when single transaction limits are crossed.',
    correctSql: 'CREATE TRIGGER FlagHighAmount AFTER UPDATE ON Orders FOR EACH ROW BEGIN IF NEW.total_amount > 10000 THEN INSERT INTO AuditLogs(event) VALUES(\'High Value Order\'); END IF; END;',
    initialCode: '-- Flag high transactions trigger\n'
  },
  {
    id: 99,
    title: 'Corporate Integrity Safeguard Trigger',
    topic: 'Triggers',
    difficulty: 'Hard',
    question: 'Create a BEFORE DELETE trigger on the Departments table named `PreventDepartmentDelete` that raises an error if an attempt is made to delete a department.',
    hint: "Execute SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Cannot Delete Department'; inside BEGIN/END.",
    explanation: 'Shields structural organization profiles from accidental deletion by database administrators.',
    correctSql: 'CREATE TRIGGER PreventDepartmentDelete BEFORE DELETE ON Departments FOR EACH ROW BEGIN SIGNAL SQLSTATE \'45000\' SET MESSAGE_TEXT = \'Cannot Delete Department\'; END;',
    initialCode: 'CREATE TRIGGER PreventDepartmentDelete BEFORE DELETE ON Departments FOR EACH ROW BEGIN ___ ; END;'
  },
  {
    id: 100,
    title: 'Default Customer Status Trigger',
    topic: 'Triggers',
    difficulty: 'Hard',
    question: "Create a BEFORE INSERT trigger named 'SetDefaultStatus' on the Customers table that forces the status of a newly inserted customer to 'Active' if it is inserted as NULL.",
    hint: 'Check IF NEW.status IS NULL THEN SET NEW.status = \'Active\'; END IF;.',
    explanation: 'Safeguards customer database states by defaulting new accounts to an active state.',
    correctSql: 'CREATE TRIGGER SetDefaultStatus BEFORE INSERT ON Customers FOR EACH ROW BEGIN IF NEW.status IS NULL THEN SET NEW.status = \'Active\'; END IF; END;',
    initialCode: 'CREATE TRIGGER SetDefaultStatus BEFORE INSERT ON Customers FOR EACH ROW BEGIN IF NEW.status IS NULL THEN SET NEW.status = ___ ; END IF; END;'
  }
];
