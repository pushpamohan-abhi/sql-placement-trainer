export interface CategoryRecord {
  CategoryID: number;
  CategoryName: string;
}

export interface SupplierRecord {
  SupplierID: number;
  SupplierName: string;
  City: string;
}

export interface ProductRecord {
  ProductID: number;
  ProductName: string;
  CategoryID: number;
  SupplierID: number;
  Price: number;
  Stock: number;
}

export interface CustomerRecord {
  CustomerID: number;
  CustomerName: string;
  City: string;
}

export interface OrderRecord {
  OrderID: number;
  CustomerID: number;
  OrderDate: string;
}

export interface OrderDetailRecord {
  OrderID: number;
  ProductID: number;
  Quantity: number;
}

// ----------------------------------------------------------------------------
// STATIC DATA ARRAYS
// ----------------------------------------------------------------------------

export const CATEGORIES: CategoryRecord[] = [
  { CategoryID: 1, CategoryName: "Electronics" },
  { CategoryID: 2, CategoryName: "Apparel & Clothing" },
  { CategoryID: 3, CategoryName: "Home & Kitchen" },
  { CategoryID: 4, CategoryName: "Books & Stationery" },
  { CategoryID: 5, CategoryName: "Beauty & Personal Care" },
  { CategoryID: 6, CategoryName: "Sports & Fitness" }
];

export const SUPPLIERS: SupplierRecord[] = [
  { SupplierID: 1, SupplierName: "Apex Electronics Co.", City: "San Francisco" },
  { SupplierID: 2, SupplierName: "Vogue Textiles Group", City: "New York" },
  { SupplierID: 3, SupplierName: "SmartLiving Solutions", City: "Seattle" },
  { SupplierID: 4, SupplierName: "Beacon Book Distributors", City: "Boston" },
  { SupplierID: 5, SupplierName: "Radiant Cosmetics LLC", City: "Los Angeles" },
  { SupplierID: 6, SupplierName: "Everest Outdoor Gear", City: "Denver" },
  { SupplierID: 7, SupplierName: "Wonderland Toy Factory", City: "Chicago" },
  { SupplierID: 8, SupplierName: "MotorShield Components", City: "Detroit" },
  { SupplierID: 9, SupplierName: "Harvest Valley Markets", City: "Miami" },
  { SupplierID: 10, SupplierName: "TheraHealth Essentials", City: "Philadelphia" },
  { SupplierID: 11, SupplierName: "Stationery Hub Ltd.", City: "Atlanta" },
  { SupplierID: 12, SupplierName: "TerraFirma Landscaping", City: "Portland" },
  { SupplierID: 13, SupplierName: "Bark & Meow Supplies", City: "Austin" },
  { SupplierID: 14, SupplierName: "IronClad Hardware Inc.", City: "Dallas" },
  { SupplierID: 15, SupplierName: "Artisanal Pigments", City: "San Diego" },
  { SupplierID: 16, SupplierName: "Virtuoso Sound Lab", City: "Nashville" },
  { SupplierID: 17, SupplierName: "Precision Instruments", City: "Houston" },
  { SupplierID: 18, SupplierName: "Lullaby Baby Essentials", City: "Phoenix" },
  { SupplierID: 19, SupplierName: "Pathfinder Gear Co.", City: "Denver" },
  { SupplierID: 20, SupplierName: "PixelPulse Interactive", City: "San Jose" }
];

export const PRODUCTS: ProductRecord[] = [
  { ProductID: 1, ProductName: "Wireless Bluetooth Headphones", CategoryID: 1, SupplierID: 1, Price: 89.99, Stock: 120 },
  { ProductID: 2, ProductName: "Smartphone X1", CategoryID: 1, SupplierID: 1, Price: 799.00, Stock: 45 },
  { ProductID: 3, ProductName: "Slim-Fit Bomber Jacket", CategoryID: 2, SupplierID: 2, Price: 120.50, Stock: 65 },
  { ProductID: 4, ProductName: "Organic Linen Summer Dress", CategoryID: 2, SupplierID: 2, Price: 55.00, Stock: 110 },
  { ProductID: 5, ProductName: "Cyclonic Robotic Vacuum", CategoryID: 3, SupplierID: 3, Price: 349.99, Stock: 35 },
  { ProductID: 6, ProductName: "Espresso Machine 15-Bar", CategoryID: 3, SupplierID: 3, Price: 199.00, Stock: 50 },
  { ProductID: 7, ProductName: "Mastering SQL Textbook", CategoryID: 4, SupplierID: 4, Price: 45.00, Stock: 180 },
  { ProductID: 8, ProductName: "Classic Hardcover Notebook", CategoryID: 4, SupplierID: 11, Price: 12.99, Stock: 250 },
  { ProductID: 9, ProductName: "Anti-Aging Hyaluronic Acid", CategoryID: 5, SupplierID: 5, Price: 29.50, Stock: 90 },
  { ProductID: 10, ProductName: "Hydrating Facial Mask", CategoryID: 5, SupplierID: 5, Price: 18.00, Stock: 140 },
  { ProductID: 11, ProductName: "Pro Grip Yoga Mat", CategoryID: 6, SupplierID: 6, Price: 35.00, Stock: 80 },
  { ProductID: 12, ProductName: "Adjustable Dumbbells Set", CategoryID: 6, SupplierID: 6, Price: 219.99, Stock: 20 },
  { ProductID: 13, ProductName: "4K Ultra HD Smart TV", CategoryID: 1, SupplierID: 1, Price: 549.99, Stock: 30 },
  { ProductID: 14, ProductName: "Mechanical Gaming Keyboard", CategoryID: 1, SupplierID: 20, Price: 79.99, Stock: 85 },
  { ProductID: 15, ProductName: "Ergonomic Wireless Mouse", CategoryID: 1, SupplierID: 20, Price: 49.99, Stock: 150 },
  { ProductID: 16, ProductName: "Cotton Crewneck T-Shirt", CategoryID: 2, SupplierID: 2, Price: 19.99, Stock: 300 },
  { ProductID: 17, ProductName: "Denim Slim Fit Jeans", CategoryID: 2, SupplierID: 2, Price: 49.99, Stock: 180 },
  { ProductID: 18, ProductName: "Waterproof Winter Parka", CategoryID: 2, SupplierID: 19, Price: 159.99, Stock: 40 },
  { ProductID: 19, ProductName: "Non-Stick Ceramic Frying Pan", CategoryID: 3, SupplierID: 3, Price: 39.99, Stock: 95 },
  { ProductID: 20, ProductName: "Stainless Steel Electric Kettle", CategoryID: 3, SupplierID: 3, Price: 29.99, Stock: 115 },
  { ProductID: 21, ProductName: "Memory Foam Sleep Pillow", CategoryID: 3, SupplierID: 10, Price: 34.99, Stock: 75 },
  { ProductID: 22, ProductName: "Data Science with Python Manual", CategoryID: 4, SupplierID: 4, Price: 54.99, Stock: 120 },
  { ProductID: 23, ProductName: "Watercolor Painting Kit", CategoryID: 4, SupplierID: 11, Price: 24.99, Stock: 60 },
  { ProductID: 24, ProductName: "Pocket Leather Journal", CategoryID: 4, SupplierID: 11, Price: 15.99, Stock: 200 },
  { ProductID: 25, ProductName: "Tea Tree Face Wash Cleanser", CategoryID: 5, SupplierID: 5, Price: 14.99, Stock: 160 },
  { ProductID: 26, ProductName: "Shea Butter Hand Cream", CategoryID: 5, SupplierID: 5, Price: 9.99, Stock: 220 },
  { ProductID: 27, ProductName: "Mineral Zinc Sunscreen SPF50", CategoryID: 5, SupplierID: 5, Price: 22.50, Stock: 105 },
  { ProductID: 28, ProductName: "Resistance Bands Set of 5", CategoryID: 6, SupplierID: 6, Price: 18.99, Stock: 250 },
  { ProductID: 29, ProductName: "Adult Mountain Bicycle 21-Speed", CategoryID: 6, SupplierID: 6, Price: 329.99, Stock: 15 },
  { ProductID: 30, ProductName: "Insulated Stainless Water Bottle", CategoryID: 6, SupplierID: 19, Price: 24.99, Stock: 140 },
  { ProductID: 31, ProductName: "Noise Cancelling Earbuds", CategoryID: 1, SupplierID: 1, Price: 129.99, Stock: 90 },
  { ProductID: 32, ProductName: "Smart Sports Watch GPS", CategoryID: 1, SupplierID: 20, Price: 189.99, Stock: 55 },
  { ProductID: 33, ProductName: "Leather Casual Loafers", CategoryID: 2, SupplierID: 2, Price: 85.00, Stock: 70 },
  { ProductID: 34, ProductName: "Wool Knit Beanie Hat", CategoryID: 2, SupplierID: 2, Price: 14.99, Stock: 120 },
  { ProductID: 35, ProductName: "Air Purifier HEPA Filter", CategoryID: 3, SupplierID: 3, Price: 119.99, Stock: 40 },
  { ProductID: 36, ProductName: "Premium Blender 1200W", CategoryID: 3, SupplierID: 3, Price: 89.99, Stock: 65 },
  { ProductID: 37, ProductName: "Pocket SQL Cheat-Sheet Notebook", CategoryID: 4, SupplierID: 4, Price: 8.99, Stock: 500 },
  { ProductID: 38, ProductName: "Financial Accounting Workbook", CategoryID: 4, SupplierID: 4, Price: 39.99, Stock: 85 },
  { ProductID: 39, ProductName: "Herbal Lavender Body Wash", CategoryID: 5, SupplierID: 5, Price: 12.49, Stock: 180 },
  { ProductID: 40, ProductName: "Coconut Oil Hair Conditioner", CategoryID: 5, SupplierID: 5, Price: 16.99, Stock: 135 },
  { ProductID: 41, ProductName: "Yoga Foam Block Set", CategoryID: 6, SupplierID: 6, Price: 14.99, Stock: 110 },
  { ProductID: 42, ProductName: "Ab Roller Fitness Wheel", CategoryID: 6, SupplierID: 6, Price: 19.99, Stock: 95 },
  { ProductID: 43, ProductName: "Dual USB-C Wall Charger", CategoryID: 1, SupplierID: 1, Price: 29.99, Stock: 210 },
  { ProductID: 44, ProductName: "Ultra-Lightweight Running Shoes", CategoryID: 6, SupplierID: 6, Price: 79.99, Stock: 80 },
  { ProductID: 45, ProductName: "Automatic Bread Maker Machine", CategoryID: 3, SupplierID: 3, Price: 149.99, Stock: 25 },
  { ProductID: 46, ProductName: "Charcoal Detoxifying Face Mask", CategoryID: 5, SupplierID: 5, Price: 15.00, Stock: 150 },
  { ProductID: 47, ProductName: "Advanced Organic Chemistry", CategoryID: 4, SupplierID: 4, Price: 95.00, Stock: 40 },
  { ProductID: 48, ProductName: "All-Natural Soy Candle Set", CategoryID: 3, SupplierID: 10, Price: 18.50, Stock: 130 },
  { ProductID: 49, ProductName: "Heavy Duty Jump Rope", CategoryID: 6, SupplierID: 6, Price: 11.99, Stock: 175 },
  { ProductID: 50, ProductName: "High-Speed HDMI 2.1 Cable", CategoryID: 1, SupplierID: 1, Price: 14.99, Stock: 350 }
];

export const CUSTOMERS: CustomerRecord[] = [
  { CustomerID: 1, CustomerName: "Alice Smith", City: "New York" },
  { CustomerID: 2, CustomerName: "Bob Johnson", City: "San Francisco" },
  { CustomerID: 3, CustomerName: "Charlie Brown", City: "Seattle" },
  { CustomerID: 4, CustomerName: "Diana Prince", City: "Los Angeles" },
  { CustomerID: 5, CustomerName: "Evan Wright", City: "Chicago" },
  { CustomerID: 6, CustomerName: "Fiona Gallagher", City: "Chicago" },
  { CustomerID: 7, CustomerName: "George Miller", City: "Houston" },
  { CustomerID: 8, CustomerName: "Hannah Abbott", City: "Boston" },
  { CustomerID: 9, CustomerName: "Ian Malcolm", City: "Austin" },
  { CustomerID: 10, CustomerName: "Julia Roberts", City: "New York" },
  { CustomerID: 11, CustomerName: "Kevin Hart", City: "Philadelphia" },
  { CustomerID: 12, CustomerName: "Laura Croft", City: "Denver" },
  { CustomerID: 13, CustomerName: "Michael Scott", City: "Scranton" },
  { CustomerID: 14, CustomerName: "Nancy Wheeler", City: "Atlanta" },
  { CustomerID: 15, CustomerName: "Oscar Martinez", City: "Scranton" },
  { CustomerID: 16, CustomerName: "Pam Beesly", City: "Scranton" },
  { CustomerID: 17, CustomerName: "Quentin Smith", City: "Los Angeles" },
  { CustomerID: 18, CustomerName: "Rachel Green", City: "New York" },
  { CustomerID: 19, CustomerName: "Steve Rogers", City: "Brooklyn" },
  { CustomerID: 20, CustomerName: "Tony Stark", City: "Malibu" },
  { CustomerID: 21, CustomerName: "Bruce Wayne", City: "Gotham" },
  { CustomerID: 22, CustomerName: "Clark Kent", City: "Metropolis" },
  { CustomerID: 23, CustomerName: "Barry Allen", City: "Central City" },
  { CustomerID: 24, CustomerName: "Hal Jordan", City: "Coast City" },
  { CustomerID: 25, CustomerName: "Arthur Curry", City: "Amity Cove" },
  { CustomerID: 26, CustomerName: "Oliver Queen", City: "Starling City" },
  { CustomerID: 27, CustomerName: "Peter Parker", City: "New York" },
  { CustomerID: 28, CustomerName: "Wade Wilson", City: "New York" },
  { CustomerID: 29, CustomerName: "Matt Murdock", City: "New York" },
  { CustomerID: 30, CustomerName: "Jessica Jones", City: "New York" },
  { CustomerID: 31, CustomerName: "Luke Cage", City: "New York" },
  { CustomerID: 32, CustomerName: "Danny Rand", City: "New York" },
  { CustomerID: 33, CustomerName: "Frank Castle", City: "New York" },
  { CustomerID: 34, CustomerName: "Logan Howlett", City: "Seattle" },
  { CustomerID: 35, CustomerName: "Scott Summers", City: "Boston" },
  { CustomerID: 36, CustomerName: "Jean Grey", City: "Boston" },
  { CustomerID: 37, CustomerName: "Orography Smith", City: "San Francisco" },
  { CustomerID: 38, CustomerName: "Bobby Drake", City: "Miami" },
  { CustomerID: 39, CustomerName: "Kurt Wagner", City: "Munich" },
  { CustomerID: 40, CustomerName: "Ororo Munroe", City: "Cairo" },
  { CustomerID: 41, CustomerName: "Piotr Rasputin", City: "Siberia" },
  { CustomerID: 42, CustomerName: "Kitty Pryde", City: "Chicago" },
  { CustomerID: 43, CustomerName: "Remy LeBeau", City: "New Orleans" },
  { CustomerID: 44, CustomerName: "Anna Marie", City: "Caldecott" },
  { CustomerID: 45, CustomerName: "Charles Xavier", City: "Westchester" },
  { CustomerID: 46, CustomerName: "Erik Lehnsherr", City: "Dusseldorf" },
  { CustomerID: 47, CustomerName: "Reed Richards", City: "New York" },
  { CustomerID: 48, CustomerName: "Sue Storm", City: "New York" },
  { CustomerID: 49, CustomerName: "Johnny Storm", City: "New York" },
  { CustomerID: 50, CustomerName: "Ben Grimm", City: "Brooklyn" }
];

export const ORDERS: OrderRecord[] = [
  { OrderID: 1001, CustomerID: 1, OrderDate: "2025-01-01" },
  { OrderID: 1002, CustomerID: 2, OrderDate: "2025-01-02" },
  { OrderID: 1003, CustomerID: 3, OrderDate: "2025-01-03" },
  { OrderID: 1004, CustomerID: 4, OrderDate: "2025-01-04" },
  { OrderID: 1005, CustomerID: 5, OrderDate: "2025-01-05" },
  { OrderID: 1006, CustomerID: 6, OrderDate: "2025-01-06" },
  { OrderID: 1007, CustomerID: 7, OrderDate: "2025-01-07" },
  { OrderID: 1008, CustomerID: 8, OrderDate: "2025-01-08" },
  { OrderID: 1009, CustomerID: 9, OrderDate: "2025-01-09" },
  { OrderID: 1010, CustomerID: 10, OrderDate: "2025-01-10" },
  { OrderID: 1011, CustomerID: 11, OrderDate: "2025-01-11" },
  { OrderID: 1012, CustomerID: 12, OrderDate: "2025-01-12" },
  { OrderID: 1013, CustomerID: 13, OrderDate: "2025-01-13" },
  { OrderID: 1014, CustomerID: 14, OrderDate: "2025-01-14" },
  { OrderID: 1015, CustomerID: 15, OrderDate: "2025-01-15" },
  { OrderID: 1016, CustomerID: 16, OrderDate: "2025-01-16" },
  { OrderID: 1017, CustomerID: 17, OrderDate: "2025-01-17" },
  { OrderID: 1018, CustomerID: 18, OrderDate: "2025-01-18" },
  { OrderID: 1019, CustomerID: 19, OrderDate: "2025-01-19" },
  { OrderID: 1020, CustomerID: 20, OrderDate: "2025-01-20" },
  { OrderID: 1021, CustomerID: 21, OrderDate: "2025-01-21" },
  { OrderID: 1022, CustomerID: 22, OrderDate: "2025-01-22" },
  { OrderID: 1023, CustomerID: 23, OrderDate: "2025-01-23" },
  { OrderID: 1024, CustomerID: 24, OrderDate: "2025-01-24" },
  { OrderID: 1025, CustomerID: 25, OrderDate: "2025-01-25" },
  { OrderID: 1026, CustomerID: 26, OrderDate: "2025-01-26" },
  { OrderID: 1027, CustomerID: 27, OrderDate: "2025-01-27" },
  { OrderID: 1028, CustomerID: 28, OrderDate: "2025-01-28" },
  { OrderID: 1029, CustomerID: 29, OrderDate: "2025-01-29" },
  { OrderID: 1030, CustomerID: 30, OrderDate: "2025-01-30" },
  { OrderID: 1031, CustomerID: 31, OrderDate: "2025-01-31" },
  { OrderID: 1032, CustomerID: 32, OrderDate: "2025-02-01" },
  { OrderID: 1033, CustomerID: 33, OrderDate: "2025-02-02" },
  { OrderID: 1034, CustomerID: 34, OrderDate: "2025-02-03" },
  { OrderID: 1035, CustomerID: 35, OrderDate: "2025-02-04" },
  { OrderID: 1036, CustomerID: 36, OrderDate: "2025-02-05" },
  { OrderID: 1037, CustomerID: 37, OrderDate: "2025-02-06" },
  { OrderID: 1038, CustomerID: 38, OrderDate: "2025-02-07" },
  { OrderID: 1039, CustomerID: 39, OrderDate: "2025-02-08" },
  { OrderID: 1040, CustomerID: 40, OrderDate: "2025-02-09" },
  { OrderID: 1041, CustomerID: 41, OrderDate: "2025-02-10" },
  { OrderID: 1042, CustomerID: 42, OrderDate: "2025-02-11" },
  { OrderID: 1043, CustomerID: 43, OrderDate: "2025-02-12" },
  { OrderID: 1044, CustomerID: 44, OrderDate: "2025-02-13" },
  { OrderID: 1045, CustomerID: 45, OrderDate: "2025-02-14" },
  { OrderID: 1046, CustomerID: 46, OrderDate: "2025-02-15" },
  { OrderID: 1047, CustomerID: 47, OrderDate: "2025-02-16" },
  { OrderID: 1048, CustomerID: 48, OrderDate: "2025-02-17" },
  { OrderID: 1049, CustomerID: 49, OrderDate: "2025-02-18" },
  { OrderID: 1050, CustomerID: 50, OrderDate: "2025-02-19" },
  { OrderID: 1051, CustomerID: 1, OrderDate: "2025-02-20" },
  { OrderID: 1052, CustomerID: 2, OrderDate: "2025-02-21" },
  { OrderID: 1053, CustomerID: 3, OrderDate: "2025-02-22" },
  { OrderID: 1054, CustomerID: 4, OrderDate: "2025-02-23" },
  { OrderID: 1055, CustomerID: 5, OrderDate: "2025-02-24" },
  { OrderID: 1056, CustomerID: 6, OrderDate: "2025-02-25" },
  { OrderID: 1057, CustomerID: 7, OrderDate: "2025-02-26" },
  { OrderID: 1058, CustomerID: 8, OrderDate: "2025-02-27" },
  { OrderID: 1059, CustomerID: 9, OrderDate: "2025-02-28" },
  { OrderID: 1060, CustomerID: 10, OrderDate: "2025-03-01" },
  { OrderID: 1061, CustomerID: 11, OrderDate: "2025-03-02" },
  { OrderID: 1062, CustomerID: 12, OrderDate: "2025-03-03" },
  { OrderID: 1063, CustomerID: 13, OrderDate: "2025-03-04" },
  { OrderID: 1064, CustomerID: 14, OrderDate: "2025-03-05" },
  { OrderID: 1065, CustomerID: 15, OrderDate: "2025-03-06" },
  { OrderID: 1066, CustomerID: 16, OrderDate: "2025-03-07" },
  { OrderID: 1067, CustomerID: 17, OrderDate: "2025-03-08" },
  { OrderID: 1068, CustomerID: 18, OrderDate: "2025-03-09" },
  { OrderID: 1069, CustomerID: 19, OrderDate: "2025-03-10" },
  { OrderID: 1070, CustomerID: 20, OrderDate: "2025-03-11" },
  { OrderID: 1071, CustomerID: 21, OrderDate: "2025-03-12" },
  { OrderID: 1072, CustomerID: 22, OrderDate: "2025-03-13" },
  { OrderID: 1073, CustomerID: 23, OrderDate: "2025-03-14" },
  { OrderID: 1074, CustomerID: 24, OrderDate: "2025-03-15" },
  { OrderID: 1075, CustomerID: 25, OrderDate: "2025-03-16" },
  { OrderID: 1076, CustomerID: 26, OrderDate: "2025-03-17" },
  { OrderID: 1077, CustomerID: 27, OrderDate: "2025-03-18" },
  { OrderID: 1078, CustomerID: 28, OrderDate: "2025-03-19" },
  { OrderID: 1079, CustomerID: 29, OrderDate: "2025-03-20" },
  { OrderID: 1080, CustomerID: 30, OrderDate: "2025-03-21" },
  { OrderID: 1081, CustomerID: 31, OrderDate: "2025-03-22" },
  { OrderID: 1082, CustomerID: 32, OrderDate: "2025-03-23" },
  { OrderID: 1083, CustomerID: 33, OrderDate: "2025-03-24" },
  { OrderID: 1084, CustomerID: 34, OrderDate: "2025-03-25" },
  { OrderID: 1085, CustomerID: 35, OrderDate: "2025-03-26" },
  { OrderID: 1086, CustomerID: 36, OrderDate: "2025-03-27" },
  { OrderID: 1087, CustomerID: 37, OrderDate: "2025-03-28" },
  { OrderID: 1088, CustomerID: 38, OrderDate: "2025-03-29" },
  { OrderID: 1089, CustomerID: 39, OrderDate: "2025-03-30" },
  { OrderID: 1090, CustomerID: 40, OrderDate: "2025-03-31" },
  { OrderID: 1091, CustomerID: 41, OrderDate: "2025-04-01" },
  { OrderID: 1092, CustomerID: 42, OrderDate: "2025-04-02" },
  { OrderID: 1093, CustomerID: 43, OrderDate: "2025-04-03" },
  { OrderID: 1094, CustomerID: 44, OrderDate: "2025-04-04" },
  { OrderID: 1095, CustomerID: 45, OrderDate: "2025-04-05" },
  { OrderID: 1096, CustomerID: 46, OrderDate: "2025-04-06" },
  { OrderID: 1097, CustomerID: 47, OrderDate: "2025-04-07" },
  { OrderID: 1098, CustomerID: 48, OrderDate: "2025-04-08" },
  { OrderID: 1099, CustomerID: 49, OrderDate: "2025-04-09" },
  { OrderID: 1100, CustomerID: 50, OrderDate: "2025-04-10" }
];

export const ORDER_DETAILS: OrderDetailRecord[] = [
  // Order 1001
  { OrderID: 1001, ProductID: 1, Quantity: 2 },
  { OrderID: 1001, ProductID: 2, Quantity: 1 },
  // Order 1002
  { OrderID: 1002, ProductID: 3, Quantity: 1 },
  { OrderID: 1002, ProductID: 4, Quantity: 2 },
  // Order 1003
  { OrderID: 1003, ProductID: 5, Quantity: 3 },
  { OrderID: 1003, ProductID: 6, Quantity: 1 },
  // Order 1004
  { OrderID: 1004, ProductID: 7, Quantity: 2 },
  { OrderID: 1004, ProductID: 8, Quantity: 5 },
  // Order 1005
  { OrderID: 1005, ProductID: 9, Quantity: 1 },
  { OrderID: 1005, ProductID: 10, Quantity: 4 },
  // Order 1006
  { OrderID: 1006, ProductID: 11, Quantity: 1 },
  { OrderID: 1006, ProductID: 12, Quantity: 1 },
  // Order 1007
  { OrderID: 1007, ProductID: 13, Quantity: 2 },
  { OrderID: 1007, ProductID: 14, Quantity: 3 },
  // Order 1008
  { OrderID: 1008, ProductID: 15, Quantity: 1 },
  { OrderID: 1008, ProductID: 16, Quantity: 10 },
  // Order 1009
  { OrderID: 1009, ProductID: 17, Quantity: 2 },
  { OrderID: 1009, ProductID: 18, Quantity: 1 },
  // Order 1010
  { OrderID: 1010, ProductID: 19, Quantity: 4 },
  { OrderID: 1010, ProductID: 20, Quantity: 2 },
  // Order 1011
  { OrderID: 1011, ProductID: 21, Quantity: 1 },
  { OrderID: 1011, ProductID: 22, Quantity: 1 },
  // Order 1012
  { OrderID: 1012, ProductID: 23, Quantity: 3 },
  { OrderID: 1012, ProductID: 24, Quantity: 2 },
  // Order 1013
  { OrderID: 1013, ProductID: 25, Quantity: 1 },
  { OrderID: 1013, ProductID: 26, Quantity: 5 },
  // Order 1014
  { OrderID: 1014, ProductID: 27, Quantity: 2 },
  { OrderID: 1014, ProductID: 28, Quantity: 1 },
  // Order 1015
  { OrderID: 1015, ProductID: 29, Quantity: 1 },
  { OrderID: 1015, ProductID: 30, Quantity: 3 },
  // Order 1016
  { OrderID: 1016, ProductID: 31, Quantity: 2 },
  { OrderID: 1016, ProductID: 32, Quantity: 1 },
  // Order 1017
  { OrderID: 1017, ProductID: 33, Quantity: 1 },
  { OrderID: 1017, ProductID: 34, Quantity: 4 },
  // Order 1018
  { OrderID: 1018, ProductID: 35, Quantity: 2 },
  { OrderID: 1018, ProductID: 36, Quantity: 1 },
  // Order 1019
  { OrderID: 1019, ProductID: 37, Quantity: 5 },
  { OrderID: 1019, ProductID: 38, Quantity: 2 },
  // Order 1020
  { OrderID: 1020, ProductID: 39, Quantity: 1 },
  { OrderID: 1020, ProductID: 40, Quantity: 3 },
  // Order 1021
  { OrderID: 1021, ProductID: 41, Quantity: 2 },
  { OrderID: 1021, ProductID: 42, Quantity: 1 },
  // Order 1022
  { OrderID: 1022, ProductID: 43, Quantity: 4 },
  { OrderID: 1022, ProductID: 44, Quantity: 2 },
  // Order 1023
  { OrderID: 1023, ProductID: 45, Quantity: 1 },
  { OrderID: 1023, ProductID: 46, Quantity: 2 },
  // Order 1024
  { OrderID: 1024, ProductID: 47, Quantity: 1 },
  { OrderID: 1024, ProductID: 48, Quantity: 3 },
  // Order 1025
  { OrderID: 1025, ProductID: 49, Quantity: 5 },
  { OrderID: 1025, ProductID: 50, Quantity: 2 },
  // Order 1026
  { OrderID: 1026, ProductID: 1, Quantity: 3 },
  { OrderID: 1026, ProductID: 3, Quantity: 1 },
  // Order 1027
  { OrderID: 1027, ProductID: 5, Quantity: 2 },
  { OrderID: 1027, ProductID: 7, Quantity: 2 },
  // Order 1028
  { OrderID: 1028, ProductID: 9, Quantity: 1 },
  { OrderID: 1028, ProductID: 11, Quantity: 4 },
  // Order 1029
  { OrderID: 1029, ProductID: 13, Quantity: 1 },
  { OrderID: 1029, ProductID: 15, Quantity: 1 },
  // Order 1030
  { OrderID: 1030, ProductID: 17, Quantity: 2 },
  { OrderID: 1030, ProductID: 19, Quantity: 3 },
  // Order 1031
  { OrderID: 1031, ProductID: 21, Quantity: 1 },
  { OrderID: 1031, ProductID: 23, Quantity: 5 },
  // Order 1032
  { OrderID: 1032, ProductID: 25, Quantity: 2 },
  { OrderID: 1032, ProductID: 27, Quantity: 1 },
  // Order 1033
  { OrderID: 1033, ProductID: 29, Quantity: 1 },
  { OrderID: 1033, ProductID: 31, Quantity: 3 },
  // Order 1034
  { OrderID: 1034, ProductID: 33, Quantity: 2 },
  { OrderID: 1034, ProductID: 35, Quantity: 1 },
  // Order 1035
  { OrderID: 1035, ProductID: 37, Quantity: 4 },
  { OrderID: 1035, ProductID: 39, Quantity: 2 },
  // Order 1036
  { OrderID: 1036, ProductID: 41, Quantity: 1 },
  { OrderID: 1036, ProductID: 43, Quantity: 2 },
  // Order 1037
  { OrderID: 1037, ProductID: 45, Quantity: 1 },
  { OrderID: 1037, ProductID: 47, Quantity: 1 },
  // Order 1038
  { OrderID: 1038, ProductID: 49, Quantity: 2 },
  { OrderID: 1038, ProductID: 2, Quantity: 3 },
  // Order 1039
  { OrderID: 1039, ProductID: 4, Quantity: 1 },
  { OrderID: 1039, ProductID: 6, Quantity: 5 },
  // Order 1040
  { OrderID: 1040, ProductID: 8, Quantity: 2 },
  { OrderID: 1040, ProductID: 10, Quantity: 1 },
  // Order 1041
  { OrderID: 1041, ProductID: 12, Quantity: 1 },
  { OrderID: 1041, ProductID: 14, Quantity: 3 },
  // Order 1042
  { OrderID: 1042, ProductID: 16, Quantity: 6 },
  { OrderID: 1042, ProductID: 18, Quantity: 1 },
  // Order 1043
  { OrderID: 1043, ProductID: 20, Quantity: 2 },
  { OrderID: 1043, ProductID: 22, Quantity: 2 },
  // Order 1044
  { OrderID: 1044, ProductID: 24, Quantity: 1 },
  { OrderID: 1044, ProductID: 26, Quantity: 4 },
  // Order 1045
  { OrderID: 1045, ProductID: 28, Quantity: 3 },
  { OrderID: 1045, ProductID: 30, Quantity: 1 },
  // Order 1046
  { OrderID: 1046, ProductID: 32, Quantity: 1 },
  { OrderID: 1046, ProductID: 34, Quantity: 5 },
  // Order 1047
  { OrderID: 1047, ProductID: 36, Quantity: 2 },
  { OrderID: 1047, ProductID: 38, Quantity: 1 },
  // Order 1048
  { OrderID: 1048, ProductID: 40, Quantity: 1 },
  { OrderID: 1048, ProductID: 42, Quantity: 3 },
  // Order 1049
  { OrderID: 1049, ProductID: 44, Quantity: 2 },
  { OrderID: 1049, ProductID: 46, Quantity: 1 },
  // Order 1050
  { OrderID: 1050, ProductID: 48, Quantity: 4 },
  { OrderID: 1050, ProductID: 50, Quantity: 2 },
  // Order 1051
  { OrderID: 1051, ProductID: 2, Quantity: 1 },
  { OrderID: 1051, ProductID: 4, Quantity: 3 },
  // Order 1052
  { OrderID: 1052, ProductID: 6, Quantity: 1 },
  { OrderID: 1052, ProductID: 8, Quantity: 2 },
  // Order 1053
  { OrderID: 1053, ProductID: 10, Quantity: 1 },
  { OrderID: 1053, ProductID: 12, Quantity: 1 },
  // Order 1054
  { OrderID: 1054, ProductID: 14, Quantity: 3 },
  { OrderID: 1054, ProductID: 16, Quantity: 5 },
  // Order 1055
  { OrderID: 1055, ProductID: 18, Quantity: 1 },
  { OrderID: 1055, ProductID: 20, Quantity: 2 },
  // Order 1056
  { OrderID: 1056, ProductID: 22, Quantity: 2 },
  { OrderID: 1056, ProductID: 24, Quantity: 1 },
  // Order 1057
  { OrderID: 1057, ProductID: 26, Quantity: 4 },
  { OrderID: 1057, ProductID: 28, Quantity: 1 },
  // Order 1058
  { OrderID: 1058, ProductID: 30, Quantity: 1 },
  { OrderID: 1058, ProductID: 32, Quantity: 3 },
  // Order 1059
  { OrderID: 1059, ProductID: 34, Quantity: 2 },
  { OrderID: 1059, ProductID: 36, Quantity: 1 },
  // Order 1060
  { OrderID: 1060, ProductID: 38, Quantity: 1 },
  { OrderID: 1060, ProductID: 40, Quantity: 2 },
  // Order 1061
  { OrderID: 1061, ProductID: 42, Quantity: 3 },
  { OrderID: 1061, ProductID: 44, Quantity: 1 },
  // Order 1062
  { OrderID: 1062, ProductID: 46, Quantity: 2 },
  { OrderID: 1062, ProductID: 48, Quantity: 2 },
  // Order 1063
  { OrderID: 1063, ProductID: 50, Quantity: 1 },
  { OrderID: 1063, ProductID: 1, Quantity: 4 },
  // Order 1064
  { OrderID: 1064, ProductID: 3, Quantity: 2 },
  { OrderID: 1064, ProductID: 5, Quantity: 1 },
  // Order 1065
  { OrderID: 1065, ProductID: 7, Quantity: 1 },
  { OrderID: 1065, ProductID: 9, Quantity: 3 },
  // Order 1066
  { OrderID: 1066, ProductID: 11, Quantity: 2 },
  { OrderID: 1066, ProductID: 13, Quantity: 1 },
  // Order 1067
  { OrderID: 1067, ProductID: 15, Quantity: 1 },
  { OrderID: 1067, ProductID: 17, Quantity: 2 },
  // Order 1068
  { OrderID: 1068, ProductID: 19, Quantity: 5 },
  { OrderID: 1068, ProductID: 21, Quantity: 1 },
  // Order 1069
  { OrderID: 1069, ProductID: 23, Quantity: 1 },
  { OrderID: 1069, ProductID: 25, Quantity: 3 },
  // Order 1070
  { OrderID: 1070, ProductID: 27, Quantity: 2 },
  { OrderID: 1070, ProductID: 29, Quantity: 1 },
  // Order 1071
  { OrderID: 1071, ProductID: 31, Quantity: 1 },
  { OrderID: 1071, ProductID: 33, Quantity: 4 },
  // Order 1072
  { OrderID: 1072, ProductID: 35, Quantity: 2 },
  { OrderID: 1072, ProductID: 37, Quantity: 1 },
  // Order 1073
  { OrderID: 1073, ProductID: 39, Quantity: 1 },
  { OrderID: 1073, ProductID: 41, Quantity: 3 },
  // Order 1074
  { OrderID: 1074, ProductID: 43, Quantity: 2 },
  { OrderID: 1074, ProductID: 45, Quantity: 1 },
  // Order 1075
  { OrderID: 1075, ProductID: 47, Quantity: 1 },
  { OrderID: 1075, ProductID: 49, Quantity: 2 },
  // Order 1076
  { OrderID: 1076, ProductID: 2, Quantity: 3 },
  { OrderID: 1076, ProductID: 5, Quantity: 1 },
  // Order 1077
  { OrderID: 1077, ProductID: 8, Quantity: 2 },
  { OrderID: 1077, ProductID: 11, Quantity: 2 },
  // Order 1078
  { OrderID: 1078, ProductID: 14, Quantity: 1 },
  { OrderID: 1078, ProductID: 17, Quantity: 4 },
  // Order 1079
  { OrderID: 1079, ProductID: 20, Quantity: 1 },
  { OrderID: 1079, ProductID: 23, Quantity: 1 },
  // Order 1080
  { OrderID: 1080, ProductID: 26, Quantity: 2 },
  { OrderID: 1080, ProductID: 29, Quantity: 3 },
  // Order 1081
  { OrderID: 1081, ProductID: 32, Quantity: 1 },
  { OrderID: 1081, ProductID: 35, Quantity: 5 },
  // Order 1082
  { OrderID: 1082, ProductID: 38, Quantity: 2 },
  { OrderID: 1082, ProductID: 41, Quantity: 1 },
  // Order 1083
  { OrderID: 1083, ProductID: 44, Quantity: 1 },
  { OrderID: 1083, ProductID: 47, Quantity: 3 },
  // Order 1084
  { OrderID: 1084, ProductID: 50, Quantity: 2 },
  { OrderID: 1084, ProductID: 1, Quantity: 1 },
  // Order 1085
  { OrderID: 1085, ProductID: 4, Quantity: 1 },
  { OrderID: 1085, ProductID: 7, Quantity: 4 },
  // Order 1086
  { OrderID: 1086, ProductID: 10, Quantity: 2 },
  { OrderID: 1086, ProductID: 13, Quantity: 1 },
  // Order 1087
  { OrderID: 1087, ProductID: 16, Quantity: 5 },
  { OrderID: 1087, ProductID: 19, Quantity: 2 },
  // Order 1088
  { OrderID: 1088, ProductID: 22, Quantity: 1 },
  { OrderID: 1088, ProductID: 25, Quantity: 3 },
  // Order 1089
  { OrderID: 1089, ProductID: 28, Quantity: 2 },
  { OrderID: 1089, ProductID: 31, Quantity: 1 },
  // Order 1090
  { OrderID: 1090, ProductID: 34, Quantity: 1 },
  { OrderID: 1090, ProductID: 37, Quantity: 4 },
  // Order 1091
  { OrderID: 1091, ProductID: 40, Quantity: 2 },
  { OrderID: 1091, ProductID: 43, Quantity: 1 },
  // Order 1092
  { OrderID: 1092, ProductID: 46, Quantity: 1 },
  { OrderID: 1092, ProductID: 49, Quantity: 3 },
  // Order 1093
  { OrderID: 1093, ProductID: 3, Quantity: 2 },
  { OrderID: 1093, ProductID: 6, Quantity: 1 },
  // Order 1094
  { OrderID: 1094, ProductID: 9, Quantity: 1 },
  { OrderID: 1094, ProductID: 12, Quantity: 2 },
  // Order 1095
  { OrderID: 1095, ProductID: 15, Quantity: 3 },
  { OrderID: 1095, ProductID: 18, Quantity: 1 },
  // Order 1096
  { OrderID: 1096, ProductID: 21, Quantity: 2 },
  { OrderID: 1096, ProductID: 24, Quantity: 2 },
  // Order 1097
  { OrderID: 1097, ProductID: 27, Quantity: 1 },
  { OrderID: 1097, ProductID: 30, Quantity: 4 },
  // Order 1098
  { OrderID: 1098, ProductID: 33, Quantity: 3 },
  { OrderID: 1098, ProductID: 36, Quantity: 1 },
  // Order 1099
  { OrderID: 1099, ProductID: 39, Quantity: 1 },
  { OrderID: 1099, ProductID: 42, Quantity: 5 },
  // Order 1100
  { OrderID: 1100, ProductID: 45, Quantity: 2 },
  { OrderID: 1100, ProductID: 48, Quantity: 1 }
];

// Master SQL script to set up and seed our database sandbox with standard realistic seeding SQL
export const SEED_DATABASE_SQL = `
  -- Create Category Table
  CREATE TABLE Category (
    CategoryID INT PRIMARY KEY,
    CategoryName VARCHAR(100)
  );

  -- Insert Category Records (6 items)
  ${CATEGORIES.map(c => `INSERT INTO Category (CategoryID, CategoryName) VALUES (${c.CategoryID}, '${c.CategoryName}');`).join('\n  ')}

  -- Create Supplier Table
  CREATE TABLE Supplier (
    SupplierID INT PRIMARY KEY,
    SupplierName VARCHAR(100),
    City VARCHAR(100)
  );

  -- Insert Supplier Records (20 items)
  ${SUPPLIERS.map(s => `INSERT INTO Supplier (SupplierID, SupplierName, City) VALUES (${s.SupplierID}, '${s.SupplierName.replace(/'/g, "''")}', '${s.City}');`).join('\n  ')}

  -- Create Product Table
  CREATE TABLE Product (
    ProductID INT PRIMARY KEY,
    ProductName VARCHAR(100),
    CategoryID INT,
    SupplierID INT,
    Price DECIMAL(10, 2),
    Stock INT
  );

  -- Insert Product Records (50 items)
  ${PRODUCTS.map(p => `INSERT INTO Product (ProductID, ProductName, CategoryID, SupplierID, Price, Stock) VALUES (${p.ProductID}, '${p.ProductName.replace(/'/g, "''")}', ${p.CategoryID}, ${p.SupplierID}, ${p.Price}, ${p.Stock});`).join('\n  ')}

  -- Create Customer Table
  CREATE TABLE Customer (
    CustomerID INT PRIMARY KEY,
    CustomerName VARCHAR(100),
    City VARCHAR(100)
  );

  -- Insert Customer Records (50 items)
  ${CUSTOMERS.map(c => `INSERT INTO Customer (CustomerID, CustomerName, City) VALUES (${c.CustomerID}, '${c.CustomerName.replace(/'/g, "''")}', '${c.City}');`).join('\n  ')}

  -- Create Orders Table
  CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT,
    OrderDate DATE
  );

  -- Insert Orders Records (100 items)
  ${ORDERS.map(o => `INSERT INTO Orders (OrderID, CustomerID, OrderDate) VALUES (${o.OrderID}, ${o.CustomerID}, '${o.OrderDate}');`).join('\n  ')}

  -- Create OrderDetails Table
  CREATE TABLE OrderDetails (
    OrderID INT,
    ProductID INT,
    Quantity INT,
    PRIMARY KEY (OrderID, ProductID)
  );

  -- Insert OrderDetails Records (200 items)
  ${ORDER_DETAILS.map(od => `INSERT INTO OrderDetails (OrderID, ProductID, Quantity) VALUES (${od.OrderID}, ${od.ProductID}, ${od.Quantity});`).join('\n  ')}
`;

// ----------------------------------------------------------------------------
// HELPER FUNCTIONS FOR EXTERNAL INTERFACES
// ----------------------------------------------------------------------------
export function getProducts(): ProductRecord[] {
  return PRODUCTS;
}

export function getCustomers(): CustomerRecord[] {
  return CUSTOMERS;
}

export function getOrders(): OrderRecord[] {
  return ORDERS;
}

export function getSuppliers(): SupplierRecord[] {
  return SUPPLIERS;
}

export function getCategories(): CategoryRecord[] {
  return CATEGORIES;
}

export function getOrderDetail(): OrderDetailRecord[] {
  return ORDER_DETAILS;
}

export function getOrderDetails(): OrderDetailRecord[] {
  return ORDER_DETAILS;
}
