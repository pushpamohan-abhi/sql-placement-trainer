import React, { useState, useEffect, useMemo } from 'react';
import alasql from 'alasql';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { 
  Database, 
  Table2, 
  Layers, 
  RefreshCw, 
  Key, 
  Filter, 
  SlidersHorizontal, 
  Download, 
  Search, 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight, 
  Check, 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  EyeOff, 
  Copy, 
  HelpCircle, 
  CheckCircle2, 
  ChevronDown,
  Info
} from 'lucide-react';

// Define the 6 core tables as requested
type TableNameType = 'Product' | 'Customer' | 'Orders' | 'Supplier' | 'Category' | 'OrderDetails';

interface ColumnMeta {
  name: string;
  type: string;
  isPrimaryKey?: boolean;
  isForeignKey?: boolean;
  references?: string;
  description: string;
}

interface TableSchema {
  name: string;
  description: string;
  columns: ColumnMeta[];
}

// Detailed Metadata for the 6 tables
const SCHEMA_METADATA: Record<TableNameType, TableSchema> = {
  Category: {
    name: 'Category',
    description: 'High-level product classification categories for catalog taxonomy and organization.',
    columns: [
      { name: 'CategoryID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique identifier for each product category.' },
      { name: 'CategoryName', type: 'VARCHAR(100)', description: 'Descriptive display name of the catalog category.' }
    ]
  },
  Supplier: {
    name: 'Supplier',
    description: 'Corporate manufacturing vendors supplying physical catalog inventory and business contacts.',
    columns: [
      { name: 'SupplierID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique supplier partner identifier.' },
      { name: 'SupplierName', type: 'VARCHAR(100)', description: 'Legal trading name of the supplier business.' },
      { name: 'City', type: 'VARCHAR(100)', description: 'Corporate headquarters city of the supplier.' }
    ]
  },
  Product: {
    name: 'Product',
    description: 'Commercial catalog products, tracked by warehouse stock, supplier sourcing, and catalog pricing.',
    columns: [
      { name: 'ProductID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique product catalog serial code.' },
      { name: 'ProductName', type: 'VARCHAR(100)', description: 'Commercial consumer marketing name of the product.' },
      { name: 'CategoryID', type: 'INT', isForeignKey: true, references: 'Category.CategoryID', description: 'Foreign Key. Links item to its product category.' },
      { name: 'SupplierID', type: 'INT', isForeignKey: true, references: 'Supplier.SupplierID', description: 'Foreign Key. Links item to its sourcing manufacturer.' },
      { name: 'Price', type: 'DECIMAL(10,2)', description: 'Retail price catalog in USD.' },
      { name: 'Stock', type: 'INT', description: 'Current physical quantity remaining in fulfillment warehouses.' }
    ]
  },
  Customer: {
    name: 'Customer',
    description: 'Registered buyer profiles including full names and localized billing address cities.',
    columns: [
      { name: 'CustomerID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique customer account reference.' },
      { name: 'CustomerName', type: 'VARCHAR(100)', description: 'Full billing name of the individual customer.' },
      { name: 'City', type: 'VARCHAR(100)', description: 'Primary shipping residential city.' }
    ]
  },
  Orders: {
    name: 'Orders',
    description: 'Historical records of customer checkout transactions, stamped with transaction dates.',
    columns: [
      { name: 'OrderID', type: 'INT', isPrimaryKey: true, description: 'Primary Key. Unique serial purchase invoice code.' },
      { name: 'CustomerID', type: 'INT', isForeignKey: true, references: 'Customer.CustomerID', description: 'Foreign Key. Associated customer who authorized the invoice.' },
      { name: 'OrderDate', type: 'DATE', description: 'Date the checkout transaction order was completed.' }
    ]
  },
  OrderDetails: {
    name: 'OrderDetails',
    description: 'Granular checkout order lines linking individual purchases to physical items and requested quantities.',
    columns: [
      { name: 'OrderID', type: 'INT', isForeignKey: true, references: 'Orders.OrderID', description: 'Foreign Key. Associated parent order checkout invoice.' },
      { name: 'ProductID', type: 'INT', isForeignKey: true, references: 'Product.ProductID', description: 'Foreign Key. Purchased catalog item SKU code.' },
      { name: 'Quantity', type: 'INT', description: 'Number of unit items purchased on this order line.' }
    ]
  }
};

// Robust 20 realistic records for each table
const CATEGORY_RECORDS = [
  { CategoryID: 1, CategoryName: 'Electronics' },
  { CategoryID: 2, CategoryName: 'Apparel' },
  { CategoryID: 3, CategoryName: 'Home & Kitchen' },
  { CategoryID: 4, CategoryName: 'Books' },
  { CategoryID: 5, CategoryName: 'Beauty & Personal Care' },
  { CategoryID: 6, CategoryName: 'Sports & Outdoors' },
  { CategoryID: 7, CategoryName: 'Automotive' },
  { CategoryID: 8, CategoryName: 'Toys & Games' },
  { CategoryID: 9, CategoryName: 'Groceries & Gourmet' },
  { CategoryID: 10, CategoryName: 'Health & Household' },
  { CategoryID: 11, CategoryName: 'Office Supplies' },
  { CategoryID: 12, CategoryName: 'Pet Supplies' },
  { CategoryID: 13, CategoryName: 'Garden & Outdoor' },
  { CategoryID: 14, CategoryName: 'Tools & Home Improvement' },
  { CategoryID: 15, CategoryName: 'Baby Products' },
  { CategoryID: 16, CategoryName: 'Music & Instruments' },
  { CategoryID: 17, CategoryName: 'Jewelry & Watches' },
  { CategoryID: 18, CategoryName: 'Footwear' },
  { CategoryID: 19, CategoryName: 'Luggage & Travel' },
  { CategoryID: 20, CategoryName: 'Software & Games' }
];

const SUPPLIER_RECORDS = [
  { SupplierID: 1, SupplierName: 'TechSource Solutions', City: 'San Francisco' },
  { SupplierID: 2, SupplierName: 'Vogue Fabrics', City: 'New York' },
  { SupplierID: 3, SupplierName: 'Apex Home Products', City: 'Chicago' },
  { SupplierID: 4, SupplierName: 'Global Publishers Ltd', City: 'Boston' },
  { SupplierID: 5, SupplierName: 'Natura Cosmetics', City: 'Los Angeles' },
  { SupplierID: 6, SupplierName: 'Velocity Sports Gear', City: 'Seattle' },
  { SupplierID: 7, SupplierName: 'Alpha Auto Parts', City: 'Detroit' },
  { SupplierID: 8, SupplierName: 'FunTime Toys Inc.', City: 'Orlando' },
  { SupplierID: 9, SupplierName: 'Harvest Foods Group', City: 'Denver' },
  { SupplierID: 10, SupplierName: 'PureLife Pharma', City: 'Philadelphia' },
  { SupplierID: 11, SupplierName: 'Staple Corp Solutions', City: 'Atlanta' },
  { SupplierID: 12, SupplierName: 'HappyPaws Supplies', City: 'Austin' },
  { SupplierID: 13, SupplierName: 'Evergreen Garden Group', City: 'Portland' },
  { SupplierID: 14, SupplierName: 'Titan Tools Corp', City: 'Cleveland' },
  { SupplierID: 15, SupplierName: 'TinyTots Nursery Products', City: 'Dallas' },
  { SupplierID: 16, SupplierName: 'Melody Sound Co.', City: 'Nashville' },
  { SupplierID: 17, SupplierName: 'Gleam & Glow Jewelry', City: 'Miami' },
  { SupplierID: 18, SupplierName: 'StrideRight Footwear', City: 'Phoenix' },
  { SupplierID: 19, SupplierName: 'Pathfinder Gear', City: 'Salt Lake City' },
  { SupplierID: 20, SupplierName: 'ByteStream Software', City: 'San Jose' }
];

const PRODUCT_RECORDS = [
  { ProductID: 101, ProductName: 'Ultrabook Laptop Pro', CategoryID: 1, SupplierID: 1, Price: 1299.99, Stock: 45 },
  { ProductID: 102, ProductName: 'Premium Denim Jacket', CategoryID: 2, SupplierID: 2, Price: 89.50, Stock: 120 },
  { ProductID: 103, ProductName: 'Smart Air Fryer 5L', CategoryID: 3, SupplierID: 3, Price: 119.99, Stock: 60 },
  { ProductID: 104, ProductName: 'SQL Query Master Guide', CategoryID: 4, SupplierID: 4, Price: 34.95, Stock: 350 },
  { ProductID: 105, ProductName: 'Hydrating Face Serum', CategoryID: 5, SupplierID: 5, Price: 24.00, Stock: 200 },
  { ProductID: 106, ProductName: 'Ergonomic Camping Backpack', CategoryID: 6, SupplierID: 6, Price: 79.99, Stock: 85 },
  { ProductID: 107, ProductName: 'High Performance Brake Pads', CategoryID: 7, SupplierID: 7, Price: 49.99, Stock: 150 },
  { ProductID: 108, ProductName: 'Wooden Chess Set Deluxe', CategoryID: 8, SupplierID: 8, Price: 45.00, Stock: 40 },
  { ProductID: 109, ProductName: 'Organic Matcha Green Tea', CategoryID: 9, SupplierID: 9, Price: 18.99, Stock: 300 },
  { ProductID: 110, ProductName: 'Digital Blood Pressure Monitor', CategoryID: 10, SupplierID: 10, Price: 39.95, Stock: 95 },
  { ProductID: 111, ProductName: 'Heavy Duty Paper Shredder', CategoryID: 11, SupplierID: 11, Price: 89.99, Stock: 30 },
  { ProductID: 112, ProductName: 'Orthopedic Memory Foam Dog Bed', CategoryID: 12, SupplierID: 12, Price: 59.99, Stock: 75 },
  { ProductID: 113, ProductName: 'Solar Powered Path Lights (6x)', CategoryID: 13, SupplierID: 13, Price: 29.99, Stock: 180 },
  { ProductID: 114, ProductName: 'Brushless Drill Driver Kit', CategoryID: 14, SupplierID: 14, Price: 129.00, Stock: 50 },
  { ProductID: 115, ProductName: 'Organic Cotton Baby Swaddle', CategoryID: 15, SupplierID: 15, Price: 19.95, Stock: 140 },
  { ProductID: 116, ProductName: 'Acoustic Guitar Bundle', CategoryID: 16, SupplierID: 16, Price: 159.99, Stock: 25 },
  { ProductID: 117, ProductName: 'Sterling Silver Hoop Earrings', CategoryID: 17, SupplierID: 17, Price: 34.50, Stock: 110 },
  { ProductID: 118, ProductName: 'Waterproof Trail Running Shoes', CategoryID: 18, SupplierID: 18, Price: 110.00, Stock: 65 },
  { ProductID: 119, ProductName: 'Hardside Spinner Suitcase 24"', CategoryID: 19, SupplierID: 19, Price: 149.99, Stock: 40 },
  { ProductID: 120, ProductName: 'SQL Database Design Tool', CategoryID: 20, SupplierID: 20, Price: 199.00, Stock: 500 }
];

const CUSTOMER_RECORDS = [
  { CustomerID: 1001, CustomerName: 'Pushpa Mohan', City: 'Bangalore' },
  { CustomerID: 1002, CustomerName: 'Sarah Jenkins', City: 'Boston' },
  { CustomerID: 1003, CustomerName: 'James Foster', City: 'Chicago' },
  { CustomerID: 1004, CustomerName: 'Emily Vance', City: 'New York' },
  { CustomerID: 1005, CustomerName: 'Marcus Aurelius', City: 'Rome' },
  { CustomerID: 1006, CustomerName: 'Olivia Scott', City: 'Los Angeles' },
  { CustomerID: 1007, CustomerName: 'John Doe', City: 'San Francisco' },
  { CustomerID: 1008, CustomerName: 'Jane Smith', City: 'Seattle' },
  { CustomerID: 1009, CustomerName: 'Robert Johnson', City: 'Houston' },
  { CustomerID: 1010, CustomerName: 'Michael Brown', City: 'Miami' },
  { CustomerID: 1011, CustomerName: 'William Davis', City: 'Atlanta' },
  { CustomerID: 1012, CustomerName: 'David Miller', City: 'Austin' },
  { CustomerID: 1013, CustomerName: 'Richard Wilson', City: 'Portland' },
  { CustomerID: 1014, CustomerName: 'Joseph Taylor', City: 'Denver' },
  { CustomerID: 1015, CustomerName: 'Thomas Anderson', City: 'San Jose' },
  { CustomerID: 1016, CustomerName: 'Charles Thomas', City: 'Detroit' },
  { CustomerID: 1017, CustomerName: 'Christopher Jackson', City: 'Cleveland' },
  { CustomerID: 1018, CustomerName: 'Daniel White', City: 'Phoenix' },
  { CustomerID: 1019, CustomerName: 'Matthew Harris', City: 'Salt Lake City' },
  { CustomerID: 1020, CustomerName: 'Anthony Martin', City: 'Dallas' }
];

const ORDERS_RECORDS = [
  { OrderID: 5001, CustomerID: 1001, OrderDate: '2026-06-01' },
  { OrderID: 5002, CustomerID: 1002, OrderDate: '2026-06-02' },
  { OrderID: 5003, CustomerID: 1003, OrderDate: '2026-06-03' },
  { OrderID: 5004, CustomerID: 1004, OrderDate: '2026-06-05' },
  { OrderID: 5005, CustomerID: 1005, OrderDate: '2026-06-06' },
  { OrderID: 5006, CustomerID: 1006, OrderDate: '2026-06-07' },
  { OrderID: 5007, CustomerID: 1007, OrderDate: '2026-06-08' },
  { OrderID: 5008, CustomerID: 1008, OrderDate: '2026-06-09' },
  { OrderID: 5009, CustomerID: 1009, OrderDate: '2026-06-10' },
  { OrderID: 5010, CustomerID: 1010, OrderDate: '2026-06-12' },
  { OrderID: 5011, CustomerID: 1011, OrderDate: '2026-06-14' },
  { OrderID: 5012, CustomerID: 1012, OrderDate: '2026-06-15' },
  { OrderID: 5013, CustomerID: 1013, OrderDate: '2026-06-16' },
  { OrderID: 5014, CustomerID: 1014, OrderDate: '2026-06-18' },
  { OrderID: 5015, CustomerID: 1015, OrderDate: '2026-06-19' },
  { OrderID: 5016, CustomerID: 1016, OrderDate: '2026-06-20' },
  { OrderID: 5017, CustomerID: 1017, OrderDate: '2026-06-21' },
  { OrderID: 5018, CustomerID: 1018, OrderDate: '2026-06-22' },
  { OrderID: 5019, CustomerID: 1019, OrderDate: '2026-06-23' },
  { OrderID: 5020, CustomerID: 1020, OrderDate: '2026-06-24' }
];

const ORDER_DETAILS_RECORDS = [
  { OrderID: 5001, ProductID: 101, Quantity: 1 },
  { OrderID: 5002, ProductID: 102, Quantity: 3 },
  { OrderID: 5003, ProductID: 103, Quantity: 1 },
  { OrderID: 5004, ProductID: 104, Quantity: 2 },
  { OrderID: 5005, ProductID: 105, Quantity: 5 },
  { OrderID: 5006, ProductID: 106, Quantity: 2 },
  { OrderID: 5007, ProductID: 107, Quantity: 4 },
  { OrderID: 5008, ProductID: 108, Quantity: 1 },
  { OrderID: 5009, ProductID: 109, Quantity: 2 },
  { OrderID: 5010, ProductID: 110, Quantity: 1 },
  { OrderID: 5011, ProductID: 111, Quantity: 2 },
  { OrderID: 5012, ProductID: 112, Quantity: 1 },
  { OrderID: 5013, ProductID: 113, Quantity: 10 },
  { OrderID: 5014, ProductID: 114, Quantity: 1 },
  { OrderID: 5015, ProductID: 115, Quantity: 3 },
  { OrderID: 5016, ProductID: 116, Quantity: 1 },
  { OrderID: 5017, ProductID: 117, Quantity: 2 },
  { OrderID: 5018, ProductID: 118, Quantity: 1 },
  { OrderID: 5019, ProductID: 119, Quantity: 1 },
  { OrderID: 5020, ProductID: 120, Quantity: 2 }
];

export default function DatabaseViewer() {
  const [selectedTableName, setSelectedTableName] = useState<TableNameType>('Product');
  const [databaseLoaded, setDatabaseLoaded] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [tableRows, setTableRows] = useState<any[]>([]);
  const [tableColumns, setTableColumns] = useState<string[]>([]);

  // MUI DataGrid Settings
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc' | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [pageSize, setPageSize] = useState<number>(10);
  const [selectedRowIds, setSelectedRowIds] = useState<Set<any>>(new Set());
  const [density, setDensity] = useState<'compact' | 'standard' | 'comfortable'>('standard');

  // Interactive Panel states for MUI Toolbar
  const [showColumnsPanel, setShowColumnsPanel] = useState<boolean>(false);
  const [showFiltersPanel, setShowFiltersPanel] = useState<boolean>(false);
  const [showDensityPanel, setShowDensityPanel] = useState<boolean>(false);
  const [showExportPanel, setShowExportPanel] = useState<boolean>(false);
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(new Set());
  const [alertMessage, setAlertMessage] = useState<{ text: string; type: 'success' | 'info' } | null>(null);

  // Initialize and Seed standard SQLite Database on component load
  useEffect(() => {
    setIsLoading(true);
    try {
      // 1. Drop existing structures
      alasql('DROP TABLE IF EXISTS Category');
      alasql('DROP TABLE IF EXISTS Supplier');
      alasql('DROP TABLE IF EXISTS Product');
      alasql('DROP TABLE IF EXISTS Customer');
      alasql('DROP TABLE IF EXISTS Orders');
      alasql('DROP TABLE IF EXISTS OrderDetails');

      // 2. Create tables using exact schema schemas
      alasql('CREATE TABLE Category (CategoryID INT PRIMARY KEY, CategoryName STRING)');
      alasql('CREATE TABLE Supplier (SupplierID INT PRIMARY KEY, SupplierName STRING, City STRING)');
      alasql('CREATE TABLE Product (ProductID INT PRIMARY KEY, ProductName STRING, CategoryID INT, SupplierID INT, Price DECIMAL(10, 2), Stock INT)');
      alasql('CREATE TABLE Customer (CustomerID INT PRIMARY KEY, CustomerName STRING, City STRING)');
      alasql('CREATE TABLE Orders (OrderID INT PRIMARY KEY, CustomerID INT, OrderDate STRING)');
      alasql('CREATE TABLE OrderDetails (OrderID INT, ProductID INT, Quantity INT)');

      // 3. Populate Category (20 records)
      CATEGORY_RECORDS.forEach(rec => {
        alasql(`INSERT INTO Category VALUES (${rec.CategoryID}, '${rec.CategoryName.replace(/'/g, "''")}')`);
      });

      // 4. Populate Supplier (20 records)
      SUPPLIER_RECORDS.forEach(rec => {
        alasql(`INSERT INTO Supplier VALUES (${rec.SupplierID}, '${rec.SupplierName.replace(/'/g, "''")}', '${rec.City.replace(/'/g, "''")}')`);
      });

      // 5. Populate Product (20 records)
      PRODUCT_RECORDS.forEach(rec => {
        alasql(`INSERT INTO Product VALUES (${rec.ProductID}, '${rec.ProductName.replace(/'/g, "''")}', ${rec.CategoryID}, ${rec.SupplierID}, ${rec.Price}, ${rec.Stock})`);
      });

      // 6. Populate Customer (20 records)
      CUSTOMER_RECORDS.forEach(rec => {
        alasql(`INSERT INTO Customer VALUES (${rec.CustomerID}, '${rec.CustomerName.replace(/'/g, "''")}', '${rec.City.replace(/'/g, "''")}')`);
      });

      // 7. Populate Orders (20 records)
      ORDERS_RECORDS.forEach(rec => {
        alasql(`INSERT INTO Orders VALUES (${rec.OrderID}, ${rec.CustomerID}, '${rec.OrderDate}')`);
      });

      // 8. Populate OrderDetails (20 records)
      ORDER_DETAILS_RECORDS.forEach(rec => {
        alasql(`INSERT INTO OrderDetails VALUES (${rec.OrderID}, ${rec.ProductID}, ${rec.Quantity})`);
      });

      setDatabaseLoaded(true);
    } catch (err) {
      console.error('SQLite Simulation Seeding Error:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Fetch records whenever selectedTableName changes
  useEffect(() => {
    if (!databaseLoaded) return;
    
    setIsLoading(true);
    try {
      // Execute select query via SQLite sandboxed context
      const query = `SELECT * FROM ${selectedTableName}`;
      const data = alasql(query) as any[];
      
      setTableRows(data);
      if (data.length > 0) {
        setTableColumns(Object.keys(data[0]));
      } else {
        setTableColumns([]);
      }

      // Reset grid filters, selections and paging states
      setSelectedRowIds(new Set());
      setSortField(null);
      setSortDirection(null);
      setCurrentPage(0);
      setSearchQuery('');
      setHiddenColumns(new Set());
    } catch (err) {
      console.error('Error executing query:', err);
    } finally {
      setIsLoading(false);
    }
  }, [selectedTableName, databaseLoaded]);

  // Alert temporary display handler
  const triggerAlert = (text: string, type: 'success' | 'info' = 'success') => {
    setAlertMessage({ text, type });
    setTimeout(() => {
      setAlertMessage(null);
    }, 3500);
  };

  // 1. Search Query and Sort Filtration logic
  const processedRows = useMemo(() => {
    let result = [...tableRows];

    // Global Search filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(row => {
        return Object.values(row).some(val => 
          val !== null && String(val).toLowerCase().includes(q)
        );
      });
    }

    // Grid Column Sorting logic
    if (sortField && sortDirection) {
      result.sort((a, b) => {
        const valA = a[sortField];
        const valB = b[sortField];

        if (valA === null || valA === undefined) return 1;
        if (valB === null || valB === undefined) return -1;

        if (typeof valA === 'number' && typeof valB === 'number') {
          return sortDirection === 'asc' ? valA - valB : valB - valA;
        }
        
        const strA = String(valA).toLowerCase();
        const strB = String(valB).toLowerCase();
        
        if (strA < strB) return sortDirection === 'asc' ? -1 : 1;
        if (strA > strB) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [tableRows, searchQuery, sortField, sortDirection]);

  // 2. Pagination split logic
  const paginatedRows = useMemo(() => {
    const startIdx = currentPage * pageSize;
    return processedRows.slice(startIdx, startIdx + pageSize);
  }, [processedRows, currentPage, pageSize]);

  const maxPages = Math.ceil(processedRows.length / pageSize);

  // Sorting controller
  const handleSort = (field: string) => {
    if (sortField !== field) {
      setSortField(field);
      setSortDirection('asc');
    } else if (sortDirection === 'asc') {
      setSortDirection('desc');
    } else {
      setSortField(null);
      setSortDirection(null);
    }
    setCurrentPage(0);
  };

  // Checkbox row toggler
  const toggleRowSelect = (id: any) => {
    const next = new Set(selectedRowIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedRowIds(next);
  };

  // Toggle visible records checkboxes
  const toggleAllVisibleRows = () => {
    const visibleRowKeys = paginatedRows.map((row, idx) => {
      // Find primary key value or default to index
      const pkCol = SCHEMA_METADATA[selectedTableName].columns.find(c => c.isPrimaryKey)?.name || '';
      return row[pkCol] !== undefined ? row[pkCol] : idx;
    });

    const allSelected = visibleRowKeys.every(id => selectedRowIds.has(id));
    const next = new Set(selectedRowIds);

    if (allSelected) {
      visibleRowKeys.forEach(id => next.delete(id));
    } else {
      visibleRowKeys.forEach(id => next.add(id));
    }
    setSelectedRowIds(next);
  };

  // Column visibility toggler
  const toggleColumnVisibility = (col: string) => {
    const next = new Set(hiddenColumns);
    if (next.has(col)) {
      next.delete(col);
    } else {
      // Don't let users hide all columns
      if (next.size < tableColumns.length - 1) {
        next.add(col);
      } else {
        triggerAlert("At least one column must be visible.", "info");
      }
    }
    setHiddenColumns(next);
  };

  // Export as CSV functionality
  const handleExportCSV = () => {
    if (processedRows.length === 0) return;

    // Generate column headers row
    const visibleCols = tableColumns.filter(col => !hiddenColumns.has(col));
    const csvHeaders = visibleCols.join(',');
    
    // Generate rows
    const csvLines = processedRows.map(row => 
      visibleCols.map(col => {
        const val = row[col];
        if (val === null || val === undefined) return '';
        const str = String(val);
        // Escape quotes
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      }).join(',')
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + [csvHeaders, ...csvLines].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sqlite_${selectedTableName.toLowerCase()}_export.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    triggerAlert(`Exported ${processedRows.length} rows to CSV file.`);
    setShowExportPanel(false);
  };

  // Copy rows to clipboard
  const handleCopyClipboard = () => {
    if (processedRows.length === 0) return;

    const visibleCols = tableColumns.filter(col => !hiddenColumns.has(col));
    const headerRow = visibleCols.join('\t');
    const bodyRows = processedRows.map(row => 
      visibleCols.map(col => row[col] === null ? 'NULL' : String(row[col])).join('\t')
    );

    const textToCopy = [headerRow, ...bodyRows].join('\n');
    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        triggerAlert(`Copied ${processedRows.length} records to clipboard!`);
        setShowExportPanel(false);
      })
      .catch(() => {
        triggerAlert("Clipboard copy failed.", "info");
      });
  };

  // Quick reset sorting and query filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSortField(null);
    setSortDirection(null);
    setSelectedRowIds(new Set());
    setHiddenColumns(new Set());
    setCurrentPage(0);
    triggerAlert("Filters, search queries, and hidden columns reset.");
    setShowFiltersPanel(false);
  };

  // Density helper mappings
  const densityStyles = {
    compact: {
      cellPadding: 'py-1.5 px-3',
      headerPadding: 'py-2 px-3',
      textClass: 'text-[11px] font-mono',
      headerClass: 'text-[10px] font-bold'
    },
    standard: {
      cellPadding: 'py-3 px-3.5',
      headerPadding: 'py-3 px-3.5',
      textClass: 'text-[12px] font-mono',
      headerClass: 'text-[11px] font-bold'
    },
    comfortable: {
      cellPadding: 'py-4.5 px-4',
      headerPadding: 'py-4 px-4',
      textClass: 'text-[13px] font-mono',
      headerClass: 'text-[12px] font-bold'
    }
  };

  const selectedMetadata = SCHEMA_METADATA[selectedTableName];

  // DataGrid Columns definition
  const columns: GridColDef[] = useMemo(() => {
    return tableColumns
      .filter(col => !hiddenColumns.has(col))
      .map(col => {
        const isNumeric = col.toLowerCase().includes('id') || col === 'Price' || col === 'Stock' || col === 'Quantity';
        return {
          field: col,
          headerName: col,
          flex: 1,
          minWidth: 130,
          type: isNumeric ? 'number' : 'string',
          renderCell: (params: any) => {
            const val = params.value;
            if (val === null || val === undefined) {
              return <span className="text-gray-500 italic font-mono text-xs">null</span>;
            }
            if (col === 'Price') {
              return (
                <span className="text-emerald-400 font-bold font-mono text-xs">
                  ${parseFloat(String(val)).toFixed(2)}
                </span>
              );
            }
            return <span className="font-mono text-xs text-gray-200">{String(val)}</span>;
          }
        };
      });
  }, [tableColumns, hiddenColumns]);

  // DataGrid Rows definition with custom/synthetic unique IDs
  const rowsWithId = useMemo(() => {
    return processedRows.map((row, idx) => {
      let idVal = '';
      if (selectedTableName === 'OrderDetails') {
        idVal = `${row.OrderID}_${row.ProductID}`;
      } else {
        const pkCol = selectedMetadata.columns.find(c => c.isPrimaryKey)?.name || '';
        idVal = row[pkCol] !== undefined ? String(row[pkCol]) : String(idx);
      }
      return {
        ...row,
        __synthetic_id__: idVal
      };
    });
  }, [processedRows, selectedTableName, selectedMetadata]);

  // Helper checking if all visible rows are selected
  const isAllVisibleSelected = useMemo(() => {
    if (paginatedRows.length === 0) return false;
    const pkCol = selectedMetadata.columns.find(c => c.isPrimaryKey)?.name || '';
    return paginatedRows.every((row, idx) => {
      const id = row[pkCol] !== undefined ? row[pkCol] : idx;
      return selectedRowIds.has(id);
    });
  }, [paginatedRows, selectedRowIds, selectedMetadata]);

  return (
    <div id="database-viewer-tab" className="p-8 overflow-y-auto h-screen bg-[#080B11] text-gray-200">
      
      {/* Toast Alert notification */}
      {alertMessage && (
        <div className={`fixed top-6 right-6 px-4 py-3 rounded-xl border flex items-center gap-2.5 shadow-2xl z-50 animate-slide-in transition-all duration-300 ${
          alertMessage.type === 'success'
            ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-300'
            : 'bg-blue-950/90 border-blue-500/30 text-blue-300'
        }`}>
          <CheckCircle2 className="h-4.5 w-4.5 flex-shrink-0" />
          <span className="text-xs font-semibold">{alertMessage.text}</span>
        </div>
      )}

      {/* Page Title & Breadcrumb header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Database className="h-6 w-6 text-blue-500" />
            <span>Operational Sandbox Database Viewer</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Explore active SQLite tables, entity schemas, primary/foreign key connections, and row attributes below.
          </p>
        </div>
        
        <div className="flex items-center gap-1 text-[10px] text-gray-400 bg-gray-900/60 border border-gray-800 px-3 py-1.5 rounded-lg font-mono">
          <span className="text-blue-500">ENGINE:</span>
          <span>SQLite v3.x sandboxed</span>
        </div>
      </div>

      {/* Main Grid Layout: Left sidebar selection & Right database schema viewer */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 items-start">
        
        {/* Left Side: Table Click Cards Selector (Product, Customer, Orders, Supplier, Category, OrderDetails) */}
        <div className="xl:col-span-1 space-y-3">
          <div className="bg-[#0E1524] border border-gray-800/80 rounded-xl p-4 shadow-lg">
            <h3 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest font-mono mb-3 pb-2 border-b border-gray-800/60 flex items-center justify-between">
              <span>SQL Seeded Tables</span>
              <span className="text-[9px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-full font-bold">6 TABLES</span>
            </h3>

            <div className="space-y-2">
              {(Object.keys(SCHEMA_METADATA) as TableNameType[]).map((tab) => {
                const isSelected = selectedTableName === tab;
                const metadata = SCHEMA_METADATA[tab];
                return (
                  <button
                    key={tab}
                    onClick={() => {
                      setSelectedTableName(tab);
                      setSearchQuery('');
                    }}
                    className={`w-full text-left p-3 rounded-xl border flex items-start gap-3 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-blue-600/10 border-blue-500/50 text-white shadow-md'
                        : 'bg-[#080B11]/50 border-gray-800 hover:border-gray-700 hover:bg-gray-900/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    <div className={`p-2 rounded-lg mt-0.5 ${
                      isSelected ? 'bg-blue-500/15 text-blue-400' : 'bg-gray-800/40 text-gray-500'
                    }`}>
                      <Table2 className="h-4.5 w-4.5" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold font-mono ${isSelected ? 'text-blue-400' : 'text-gray-200'}`}>
                          {tab}
                        </span>
                        <span className="text-[9px] bg-gray-800/70 text-gray-500 px-1.5 py-0.5 rounded font-mono">
                          20 Rows
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-400 leading-snug mt-1 line-clamp-2">
                        {metadata.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick SQLite Sandbox tips */}
          <div className="bg-[#0A0E17] border border-gray-800/60 p-4 rounded-xl space-y-3.5">
            <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 text-indigo-400" />
              <span>Table Relation Map</span>
            </h4>
            <div className="space-y-2.5 text-[11px] text-gray-400 leading-relaxed font-sans">
              <div className="p-2.5 bg-black/20 border border-gray-850 rounded-lg">
                <span className="font-bold text-indigo-300 block font-mono mb-0.5">Product Connections:</span>
                Refers to <span className="text-blue-400 font-mono">Category.CategoryID</span> and <span className="text-blue-400 font-mono">Supplier.SupplierID</span>
              </div>
              <div className="p-2.5 bg-black/20 border border-gray-850 rounded-lg">
                <span className="font-bold text-indigo-300 block font-mono mb-0.5">Orders Connection:</span>
                Refers to <span className="text-blue-400 font-mono">Customer.CustomerID</span>
              </div>
              <div className="p-2.5 bg-black/20 border border-gray-850 rounded-lg">
                <span className="font-bold text-indigo-300 block font-mono mb-0.5">OrderDetails Jointure:</span>
                Composite detail referencing <span className="text-blue-400 font-mono">Orders.OrderID</span> and <span className="text-blue-400 font-mono">Product.ProductID</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Column Spec Directory Table & Interactive MUI DataGrid */}
        <div className="xl:col-span-3 space-y-6">

          {/* Detailed Schema definition table */}
          <div className="bg-[#0E1524] border border-gray-800/80 rounded-xl p-5 shadow-lg">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-800/60">
              <h3 className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono flex items-center gap-2">
                <Layers className="h-4 w-4" />
                <span>Column Dictionary & Definitions: {selectedTableName}</span>
              </h3>
              <span className="text-[9px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded font-mono uppercase">
                {selectedMetadata.columns.length} columns
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[11px] font-sans">
                <thead>
                  <tr className="border-b border-gray-800 bg-black/20 font-mono text-gray-400 uppercase text-[9px] tracking-wider">
                    <th className="py-2.5 px-4">Column Name</th>
                    <th className="py-2.5 px-4">Type</th>
                    <th className="py-2.5 px-4 text-center">Constraints</th>
                    <th className="py-2.5 px-4">Definition & Interview Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-850/40 text-gray-300">
                  {selectedMetadata.columns.map((col) => (
                    <tr key={col.name} className="hover:bg-gray-900/10 transition-colors">
                      <td className="py-3 px-4 font-bold font-mono text-white flex items-center gap-1.5">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500/60"></span>
                        {col.name}
                      </td>
                      <td className="py-3 px-4 text-indigo-400 font-mono text-xs">{col.type}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-1">
                          {col.isPrimaryKey && (
                            <span className="bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase flex items-center gap-0.5" title="Primary Key">
                              <Key className="h-2 w-2" />
                              <span>PK</span>
                            </span>
                          )}
                          {col.isForeignKey && (
                            <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[8px] font-bold px-1.5 py-0.5 rounded uppercase flex items-center gap-0.5" title={`Foreign Key. References ${col.references}`}>
                              <Layers className="h-2 w-2" />
                              <span>FK</span>
                            </span>
                          )}
                          {!col.isPrimaryKey && !col.isForeignKey && (
                            <span className="text-gray-600 font-bold">-</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-400 leading-normal max-w-md">
                        {col.description}
                        {col.isForeignKey && col.references && (
                          <div className="text-[9px] text-blue-400 font-mono mt-0.5">
                            ↳ REFERENCES: {col.references}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Core Feature: The custom interactive Material UI DataGrid */}
          <div className="bg-[#0E1524] border border-gray-800/80 rounded-xl overflow-hidden shadow-2xl relative">
            
            {/* 1. DataGrid Title Header banner */}
            <div className="bg-gradient-to-r from-[#111827] to-[#0F1524] px-5 py-4 border-b border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
                  <Table2 className="h-4 w-4 text-blue-500" />
                  <span>Material-UI DataGrid (MUI X-Grid Model)</span>
                </h3>
                <p className="text-[10px] text-gray-400 mt-0.5">
                  Simulating complete Material React DataGrid core features. Try filtering, sorting, or searching columns.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-md font-mono font-bold">
                  DATABASE: {selectedTableName.toUpperCase()}
                </span>
                <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md font-mono font-bold">
                  RECORDS: 20 INJECTED
                </span>
              </div>
            </div>

            {/* 2. MUI DataGrid Options Toolbar */}
            <div className="p-3 bg-[#0B0F19] border-b border-gray-800 flex flex-col md:flex-row md:items-center justify-between gap-3 z-20">
              
              {/* Left Side: Dynamic Toolbar Menus */}
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                
                {/* Columns Selection Dropdown Toggle */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowColumnsPanel(!showColumnsPanel);
                      setShowFiltersPanel(false);
                      setShowDensityPanel(false);
                      setShowExportPanel(false);
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/60 transition-colors cursor-pointer ${
                      showColumnsPanel ? 'bg-gray-800/80 text-white' : ''
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5 text-blue-400" />
                    <span>Columns</span>
                    <ChevronDown className="h-3 w-3 text-gray-500" />
                  </button>

                  {showColumnsPanel && (
                    <div className="absolute left-0 mt-2 w-56 bg-[#0E1524] border border-gray-800 rounded-xl shadow-2xl p-3.5 space-y-2.5 z-40">
                      <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-850 pb-1.5">Columns Visibility</h4>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {tableColumns.map(col => (
                          <label key={col} className="flex items-center gap-2.5 text-xs text-gray-200 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={!hiddenColumns.has(col)}
                              onChange={() => toggleColumnVisibility(col)}
                              className="accent-blue-500 rounded"
                            />
                            <span>{col}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Filters Option Panel Toggle */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowFiltersPanel(!showFiltersPanel);
                      setShowColumnsPanel(false);
                      setShowDensityPanel(false);
                      setShowExportPanel(false);
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/60 transition-colors cursor-pointer ${
                      showFiltersPanel ? 'bg-gray-800/80 text-white' : ''
                    }`}
                  >
                    <Filter className="h-3.5 w-3.5 text-blue-400" />
                    <span>Filters</span>
                    {(sortField || searchQuery) && (
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
                    )}
                    <ChevronDown className="h-3 w-3 text-gray-500" />
                  </button>

                  {showFiltersPanel && (
                    <div className="absolute left-0 mt-2 w-64 bg-[#0E1524] border border-gray-800 rounded-xl shadow-2xl p-4 space-y-3 z-40">
                      <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider border-b border-gray-850 pb-1.5">Grid Filters</h4>
                      
                      <div className="space-y-2">
                        <div className="text-[10px] text-gray-400">
                          To filter the data grid rows, use the search query field on the right side of the toolbar or click column headers to sort ascending/descending.
                        </div>
                        
                        {(sortField || searchQuery || hiddenColumns.size > 0) ? (
                          <button
                            onClick={handleResetFilters}
                            className="w-full text-center py-2 bg-rose-950/60 hover:bg-rose-900/60 border border-rose-500/25 text-rose-300 rounded-lg text-xs font-bold transition-all cursor-pointer"
                          >
                            Reset All Settings
                          </button>
                        ) : (
                          <div className="text-[9px] text-gray-500 italic">No custom filters active.</div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Density Selection Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowDensityPanel(!showDensityPanel);
                      setShowColumnsPanel(false);
                      setShowFiltersPanel(false);
                      setShowExportPanel(false);
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/60 transition-colors cursor-pointer ${
                      showDensityPanel ? 'bg-gray-800/80 text-white' : ''
                    }`}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 text-blue-400" />
                    <span>Density</span>
                    <span className="text-[10px] text-gray-500 bg-gray-900/80 px-1 rounded uppercase">({density})</span>
                    <ChevronDown className="h-3 w-3 text-gray-500" />
                  </button>

                  {showDensityPanel && (
                    <div className="absolute left-0 mt-2 w-44 bg-[#0E1524] border border-gray-800 rounded-xl shadow-2xl p-2.5 space-y-1 z-40">
                      <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2 pb-1.5 border-b border-gray-850 mb-1">Set Grid Density</h4>
                      {(['compact', 'standard', 'comfortable'] as const).map(option => (
                        <button
                          key={option}
                          onClick={() => {
                            setDensity(option);
                            setShowDensityPanel(false);
                            triggerAlert(`Set row height density to: ${option}`);
                          }}
                          className={`w-full text-left px-2 py-1.5 rounded text-xs transition-all flex items-center justify-between cursor-pointer ${
                            density === option 
                              ? 'bg-blue-600/10 text-blue-400 font-bold font-sans' 
                              : 'text-gray-300 hover:bg-gray-800/40 font-sans'
                          }`}
                        >
                          <span className="capitalize">{option}</span>
                          {density === option && <Check className="h-3.5 w-3.5" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Export Options Toggle */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setShowExportPanel(!showExportPanel);
                      setShowColumnsPanel(false);
                      setShowFiltersPanel(false);
                      setShowDensityPanel(false);
                    }}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800/60 transition-colors cursor-pointer ${
                      showExportPanel ? 'bg-gray-800/80 text-white' : ''
                    }`}
                  >
                    <Download className="h-3.5 w-3.5 text-blue-400" />
                    <span>Export</span>
                    <ChevronDown className="h-3 w-3 text-gray-500" />
                  </button>

                  {showExportPanel && (
                    <div className="absolute left-0 mt-2 w-48 bg-[#0E1524] border border-gray-800 rounded-xl shadow-2xl p-2 space-y-1 z-40">
                      <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-2.5 py-1.5 border-b border-gray-850 mb-1">Export Table</h4>
                      
                      <button
                        onClick={handleExportCSV}
                        className="w-full text-left px-2.5 py-2 hover:bg-gray-800/40 text-xs text-gray-300 hover:text-white flex items-center gap-2 rounded transition-all cursor-pointer font-sans"
                      >
                        <Download className="h-4 w-4 text-emerald-400" />
                        <span>Download CSV File</span>
                      </button>

                      <button
                        onClick={handleCopyClipboard}
                        className="w-full text-left px-2.5 py-2 hover:bg-gray-800/40 text-xs text-gray-300 hover:text-white flex items-center gap-2 rounded transition-all cursor-pointer font-sans"
                      >
                        <Copy className="h-4 w-4 text-blue-400" />
                        <span>Copy All (TSV String)</span>
                      </button>
                    </div>
                  )}
                </div>

              </div>

              {/* Right Side: MUI Search Text Filter Box */}
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(0);
                  }}
                  placeholder="Search DataGrid..."
                  className="w-full bg-[#080B11] border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-xs font-mono text-gray-200 placeholder-gray-600 focus:outline-none focus:border-blue-500/50 transition-colors"
                />
              </div>

            </div>

            {/* 3. The Real Material UI DataGrid */}
            <div style={{ height: 500, width: '100%' }}>
              {isLoading ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-3">
                  <RefreshCw className="h-7 w-7 animate-spin text-blue-500" />
                  <p className="text-xs font-mono">Syncing SQLite engine rows...</p>
                </div>
              ) : rowsWithId.length > 0 ? (
                <DataGrid
                  rows={rowsWithId}
                  columns={columns}
                  getRowId={(row: any) => row.__synthetic_id__}
                  checkboxSelection
                  density={density}
                  initialState={{
                    pagination: {
                      paginationModel: {
                        pageSize: pageSize,
                        page: currentPage,
                      },
                    },
                  }}
                  onPaginationModelChange={(model) => {
                    setPageSize(model.pageSize);
                    setCurrentPage(model.page);
                  }}
                  rowSelectionModel={Array.from(selectedRowIds) as any}
                  onRowSelectionModelChange={(newSelection: any) => {
                    const ids = Array.isArray(newSelection) 
                      ? newSelection 
                      : (newSelection && newSelection.ids ? Array.from(newSelection.ids) : []);
                    setSelectedRowIds(new Set(ids));
                  }}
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
                      display: 'flex',
                      alignItems: 'center',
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
                      color: '#3B82F6',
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
                    '& .MuiCheckbox-root': {
                      color: '#4B5563',
                    },
                    '& .Mui-checked': {
                      color: '#3B82F6 !important',
                    },
                  }}
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-2">
                  <HelpCircle className="h-8 w-8 text-gray-700 animate-pulse" />
                  <p className="text-xs font-mono">Zero Grid records found matching "{searchQuery}".</p>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-blue-400 underline font-semibold mt-1"
                  >
                    Clear Search Query
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
