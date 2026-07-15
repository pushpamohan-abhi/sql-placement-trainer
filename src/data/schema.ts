/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DatabaseSchema } from '../types';

export const mockDatabase: DatabaseSchema = {
  Customers: {
    tableName: 'Customers',
    description: 'Stores information about registered e-commerce customers.',
    columns: [
      { name: 'customer_id', type: 'INT', isPrimaryKey: true, description: 'Unique identifier for the customer.' },
      { name: 'first_name', type: 'VARCHAR(50)', description: 'First name of the customer.' },
      { name: 'last_name', type: 'VARCHAR(50)', description: 'Last name of the customer.' },
      { name: 'email', type: 'VARCHAR(100)', description: 'Email address of the customer (must be unique).' },
      { name: 'city', type: 'VARCHAR(50)', description: 'City where the customer resides.' },
      { name: 'join_date', type: 'DATE', description: 'The date the customer registered.' },
      { name: 'status', type: 'VARCHAR(20)', description: "Account status ('Active', 'Inactive')." },
    ],
    rows: [
      { customer_id: 1, first_name: 'John', last_name: 'Doe', email: 'john.doe@email.com', city: 'New York', join_date: '2023-01-15', status: 'Active' },
      { customer_id: 2, first_name: 'Jane', last_name: 'Smith', email: 'jane.smith@email.com', city: 'San Francisco', join_date: '2023-02-20', status: 'Active' },
      { customer_id: 3, first_name: 'Robert', last_name: 'Johnson', email: 'robert.j@email.com', city: 'Chicago', join_date: '2023-03-05', status: 'Inactive' },
      { customer_id: 4, first_name: 'Emily', last_name: 'Davis', email: 'emily.d@email.com', city: 'New York', join_date: '2023-04-12', status: 'Active' },
      { customer_id: 5, first_name: 'Michael', last_name: 'Brown', email: 'michael.b@email.com', city: 'Miami', join_date: '2023-05-18', status: 'Active' },
      { customer_id: 6, first_name: 'Sarah', last_name: 'Miller', email: 'sarah.m@email.com', city: 'Austin', join_date: '2023-06-22', status: 'Active' },
      { customer_id: 7, first_name: 'David', last_name: 'Wilson', email: 'david.w@email.com', city: 'Seattle', join_date: '2023-07-30', status: 'Inactive' },
      { customer_id: 8, first_name: 'Jessica', last_name: 'Taylor', email: 'jessica.t@email.com', city: 'Boston', join_date: '2023-08-14', status: 'Active' },
      { customer_id: 9, first_name: 'James', last_name: 'Anderson', email: 'james.a@email.com', city: 'Los Angeles', join_date: '2023-09-05', status: 'Active' },
      { customer_id: 10, first_name: 'Linda', last_name: 'Thomas', email: 'linda.t@email.com', city: 'Dallas', join_date: '2023-10-10', status: 'Active' },
    ],
  },
  Orders: {
    tableName: 'Orders',
    description: 'Stores transaction records of customer orders.',
    columns: [
      { name: 'order_id', type: 'INT', isPrimaryKey: true, description: 'Unique identifier for the order.' },
      { name: 'customer_id', type: 'INT', isForeignKey: true, references: 'Customers(customer_id)', description: 'ID of the customer who placed the order.' },
      { name: 'order_date', type: 'DATE', description: 'The date the order was placed.' },
      { name: 'total_amount', type: 'DECIMAL(10,2)', description: 'Total price of the order in USD.' },
      { name: 'status', type: 'VARCHAR(20)', description: "Status of the order ('Completed', 'Shipped', 'Pending', 'Cancelled')." },
    ],
    rows: [
      { order_id: 501, customer_id: 1, order_date: '2023-11-01', total_amount: 1449.98, status: 'Completed' },
      { order_id: 502, customer_id: 2, order_date: '2023-11-03', total_amount: 799.99, status: 'Completed' },
      { order_id: 503, customer_id: 4, order_date: '2023-11-05', total_amount: 249.99, status: 'Shipped' },
      { order_id: 504, customer_id: 1, order_date: '2023-11-10', total_amount: 45.00, status: 'Completed' },
      { order_id: 505, customer_id: 5, order_date: '2023-11-12', total_amount: 999.98, status: 'Completed' },
      { order_id: 506, customer_id: 6, order_date: '2023-11-15', total_amount: 89.99, status: 'Pending' },
      { order_id: 507, customer_id: 8, order_date: '2023-11-18', total_amount: 120.00, status: 'Completed' },
      { order_id: 508, customer_id: 2, order_date: '2023-11-20', total_amount: 149.99, status: 'Cancelled' },
      { order_id: 509, customer_id: 9, order_date: '2023-11-22', total_amount: 449.99, status: 'Completed' },
      { order_id: 510, customer_id: 10, order_date: '2023-11-25', total_amount: 179.99, status: 'Shipped' },
    ],
  },
  Products: {
    tableName: 'Products',
    description: 'Stores details about items available for sale.',
    columns: [
      { name: 'product_id', type: 'INT', isPrimaryKey: true, description: 'Unique identifier for the product.' },
      { name: 'product_name', type: 'VARCHAR(100)', description: 'Name of the product.' },
      { name: 'category', type: 'VARCHAR(50)', description: 'Product category (Electronics, Furniture, etc.).' },
      { name: 'price', type: 'DECIMAL(10,2)', description: 'Unit price of the product.' },
      { name: 'stock_quantity', type: 'INT', description: 'Quantity of items currently in inventory.' },
    ],
    rows: [
      { product_id: 201, product_name: 'Laptop Pro', category: 'Electronics', price: 1299.99, stock_quantity: 45 },
      { product_id: 202, product_name: 'Smartphone X', category: 'Electronics', price: 799.99, stock_quantity: 120 },
      { product_id: 203, product_name: 'Wireless Headphones', category: 'Electronics', price: 149.99, stock_quantity: 80 },
      { product_id: 204, product_name: 'Office Desk Chair', category: 'Furniture', price: 249.99, stock_quantity: 30 },
      { product_id: 205, product_name: 'Ergonomic Desk', category: 'Furniture', price: 449.99, stock_quantity: 15 },
      { product_id: 206, product_name: 'Coffee Maker Duo', category: 'Appliances', price: 89.99, stock_quantity: 50 },
      { product_id: 207, product_name: 'Smart Watch', category: 'Electronics', price: 199.99, stock_quantity: 65 },
      { product_id: 208, product_name: 'Running Shoes', category: 'Apparel', price: 120.00, stock_quantity: 100 },
      { product_id: 209, product_name: 'Leather Wallet', category: 'Apparel', price: 45.00, stock_quantity: 150 },
      { product_id: 210, product_name: 'Vacuum Cleaner', category: 'Appliances', price: 179.99, stock_quantity: 25 },
    ],
  },
  Employees: {
    tableName: 'Employees',
    description: 'Stores details about the store staff and corporate organization.',
    columns: [
      { name: 'employee_id', type: 'INT', isPrimaryKey: true, description: 'Unique identifier for the employee.' },
      { name: 'first_name', type: 'VARCHAR(50)', description: 'First name of the employee.' },
      { name: 'last_name', type: 'VARCHAR(50)', description: 'Last name of the employee.' },
      { name: 'email', type: 'VARCHAR(100)', description: 'Corporate email address.' },
      { name: 'job_title', type: 'VARCHAR(50)', description: 'Corporate role designation.' },
      { name: 'department_id', type: 'INT', isForeignKey: true, references: 'Departments(department_id)', description: 'ID of the department the employee belongs to.' },
      { name: 'salary', type: 'INT', description: 'Annual employee salary in USD.' },
      { name: 'hire_date', type: 'DATE', description: 'The date the employee was hired.' },
      { name: 'manager_id', type: 'INT', isForeignKey: true, references: 'Employees(employee_id)', description: 'Employee ID of this employee’s manager.' },
    ],
    rows: [
      { employee_id: 101, first_name: 'Alice', last_name: 'Smith', email: 'alice.s@ecommerce.com', job_title: 'Engineering Director', department_id: 2, salary: 140000, hire_date: '2022-03-15', manager_id: null },
      { employee_id: 102, first_name: 'Bob', last_name: 'Jones', email: 'bob.j@ecommerce.com', job_title: 'Software Engineer', department_id: 2, salary: 95000, hire_date: '2023-01-10', manager_id: 101 },
      { employee_id: 103, first_name: 'Charlie', last_name: 'Brown', email: 'charlie.b@ecommerce.com', job_title: 'Sales Associate', department_id: 1, salary: 60000, hire_date: '2021-06-01', manager_id: 105 },
      { employee_id: 104, first_name: 'Diana', last_name: 'Prince', email: 'diana.p@ecommerce.com', job_title: 'Marketing Specialist', department_id: 3, salary: 85000, hire_date: '2022-11-20', manager_id: null },
      { employee_id: 105, first_name: 'Evan', last_name: 'Wright', email: 'evan.w@ecommerce.com', job_title: 'Sales Director', department_id: 1, salary: 110000, hire_date: '2020-05-12', manager_id: null },
      { employee_id: 106, first_name: 'Fiona', last_name: 'Gallagher', email: 'fiona.g@ecommerce.com', job_title: 'HR Manager', department_id: 4, salary: 75000, hire_date: '2023-05-01', manager_id: null },
      { employee_id: 107, first_name: 'George', last_name: 'Costanza', email: 'george.c@ecommerce.com', job_title: 'QA Engineer', department_id: 2, salary: 80000, hire_date: '2022-08-15', manager_id: 101 },
      { employee_id: 108, first_name: 'Hannah', last_name: 'Abbott', email: 'hannah.a@ecommerce.com', job_title: 'Support Specialist', department_id: 5, salary: 55000, hire_date: '2024-02-10', manager_id: null },
      { employee_id: 109, first_name: 'Ian', last_name: 'Malcolm', email: 'ian.m@ecommerce.com', job_title: 'Data Scientist', department_id: 2, salary: 125000, hire_date: '2021-01-15', manager_id: 101 },
      { employee_id: 110, first_name: 'Julia', last_name: 'Roberts', email: 'julia.r@ecommerce.com', job_title: 'Sales Executive', department_id: 1, salary: 85000, hire_date: '2022-04-18', manager_id: 105 },
    ],
  },
  Departments: {
    tableName: 'Departments',
    description: 'Stores department roles, operating budgets, and office locations.',
    columns: [
      { name: 'department_id', type: 'INT', isPrimaryKey: true, description: 'Unique identifier for the department.' },
      { name: 'department_name', type: 'VARCHAR(50)', description: 'Name of the corporate department.' },
      { name: 'budget', type: 'INT', description: 'Annual operating budget in USD.' },
      { name: 'location', type: 'VARCHAR(50)', description: 'Physical office location city.' },
    ],
    rows: [
      { department_id: 1, department_name: 'Sales', budget: 500000, location: 'New York' },
      { department_id: 2, department_name: 'Engineering', budget: 1200000, location: 'San Francisco' },
      { department_id: 3, department_name: 'Marketing', budget: 300000, location: 'Chicago' },
      { department_id: 4, department_name: 'HR', budget: 150000, location: 'New York' },
      { department_id: 5, department_name: 'Support', budget: 200000, location: 'Austin' },
    ],
  },
};
