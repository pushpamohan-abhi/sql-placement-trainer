// ============================================================================
// DATA MODEL TYPES
// ============================================================================

export interface SQLQuestion {
  id: string;
  topic: 'WHERE' | 'ORDER BY' | 'GROUP BY';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  marks: number;
  question: string;
  expectedSQL: string;
  expectedOutput: any[];
  hint: string;
}

export interface SQLCardTopic {
  id: string;
  title: string;
  definition: string;
  syntax: string;
  example: string;
  interviewTips: string[];
}

// ============================================================================
// CORE SQL QUESTIONS DATA (WHERE, ORDER BY, GROUP BY - 3 Easy, 3 Medium, 3 Hard each)
// ============================================================================
export const SQL_QUESTIONS: SQLQuestion[] = [
  {
    "id": "q_where_easy_1",
    "topic": "WHERE",
    "difficulty": "Easy",
    "marks": 10,
    "question": "Find all products with a Price strictly greater than 100.",
    "expectedSQL": "SELECT * FROM Product WHERE Price > 100;",
    "expectedOutput": [
      {
        "ProductID": 2,
        "ProductName": "Smartphone X1",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 799,
        "Stock": 45
      },
      {
        "ProductID": 3,
        "ProductName": "Slim-Fit Bomber Jacket",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 120.5,
        "Stock": 65
      },
      {
        "ProductID": 5,
        "ProductName": "Cyclonic Robotic Vacuum",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 349.99,
        "Stock": 35
      },
      {
        "ProductID": 6,
        "ProductName": "Espresso Machine 15-Bar",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 199,
        "Stock": 50
      },
      {
        "ProductID": 12,
        "ProductName": "Adjustable Dumbbells Set",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 219.99,
        "Stock": 20
      },
      {
        "ProductID": 13,
        "ProductName": "4K Ultra HD Smart TV",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 549.99,
        "Stock": 30
      },
      {
        "ProductID": 18,
        "ProductName": "Waterproof Winter Parka",
        "CategoryID": 2,
        "SupplierID": 19,
        "Price": 159.99,
        "Stock": 40
      },
      {
        "ProductID": 29,
        "ProductName": "Adult Mountain Bicycle 21-Speed",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 329.99,
        "Stock": 15
      },
      {
        "ProductID": 31,
        "ProductName": "Noise Cancelling Earbuds",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 129.99,
        "Stock": 90
      },
      {
        "ProductID": 32,
        "ProductName": "Smart Sports Watch GPS",
        "CategoryID": 1,
        "SupplierID": 20,
        "Price": 189.99,
        "Stock": 55
      },
      {
        "ProductID": 35,
        "ProductName": "Air Purifier HEPA Filter",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 119.99,
        "Stock": 40
      },
      {
        "ProductID": 45,
        "ProductName": "Automatic Bread Maker Machine",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 149.99,
        "Stock": 25
      }
    ],
    "hint": "Use the > operator on the Price column."
  },
  {
    "id": "q_where_easy_2",
    "topic": "WHERE",
    "difficulty": "Easy",
    "marks": 10,
    "question": "Find all customers who live in the city of 'Chicago'.",
    "expectedSQL": "SELECT * FROM Customer WHERE City = 'Chicago';",
    "expectedOutput": [
      {
        "CustomerID": 5,
        "CustomerName": "Evan Wright",
        "City": "Chicago"
      },
      {
        "CustomerID": 6,
        "CustomerName": "Fiona Gallagher",
        "City": "Chicago"
      },
      {
        "CustomerID": 42,
        "CustomerName": "Kitty Pryde",
        "City": "Chicago"
      }
    ],
    "hint": "Filter using City = 'Chicago'."
  },
  {
    "id": "q_where_easy_3",
    "topic": "WHERE",
    "difficulty": "Easy",
    "marks": 10,
    "question": "Find all suppliers who are located in the city of 'San Francisco'.",
    "expectedSQL": "SELECT * FROM Supplier WHERE City = 'San Francisco';",
    "expectedOutput": [
      {
        "SupplierID": 1,
        "SupplierName": "Apex Electronics Co.",
        "City": "San Francisco"
      }
    ],
    "hint": "Filter using City = 'San Francisco'."
  },
  {
    "id": "q_where_medium_1",
    "topic": "WHERE",
    "difficulty": "Medium",
    "marks": 20,
    "question": "Retrieve the names, prices, and stock levels of all products in CategoryID 1 with a Stock level of less than 100.",
    "expectedSQL": "SELECT ProductName, Price, Stock FROM Product WHERE CategoryID = 1 AND Stock < 100;",
    "expectedOutput": [
      {
        "ProductName": "Smartphone X1",
        "Price": 799,
        "Stock": 45
      },
      {
        "ProductName": "4K Ultra HD Smart TV",
        "Price": 549.99,
        "Stock": 30
      },
      {
        "ProductName": "Mechanical Gaming Keyboard",
        "Price": 79.99,
        "Stock": 85
      },
      {
        "ProductName": "Noise Cancelling Earbuds",
        "Price": 129.99,
        "Stock": 90
      },
      {
        "ProductName": "Smart Sports Watch GPS",
        "Price": 189.99,
        "Stock": 55
      }
    ],
    "hint": "Use SELECT ProductName, Price, Stock and combine CategoryID = 1 and Stock < 100 with AND."
  },
  {
    "id": "q_where_medium_2",
    "topic": "WHERE",
    "difficulty": "Medium",
    "marks": 20,
    "question": "Retrieve all records from the OrderDetails table where the Quantity purchased is between 2 and 5 (inclusive).",
    "expectedSQL": "SELECT * FROM OrderDetails WHERE Quantity BETWEEN 2 AND 5;",
    "expectedOutput": [
      {
        "OrderID": 1001,
        "ProductID": 1,
        "Quantity": 2
      },
      {
        "OrderID": 1002,
        "ProductID": 4,
        "Quantity": 2
      },
      {
        "OrderID": 1003,
        "ProductID": 5,
        "Quantity": 3
      },
      {
        "OrderID": 1004,
        "ProductID": 7,
        "Quantity": 2
      },
      {
        "OrderID": 1004,
        "ProductID": 8,
        "Quantity": 5
      },
      {
        "OrderID": 1005,
        "ProductID": 10,
        "Quantity": 4
      },
      {
        "OrderID": 1007,
        "ProductID": 13,
        "Quantity": 2
      },
      {
        "OrderID": 1007,
        "ProductID": 14,
        "Quantity": 3
      },
      {
        "OrderID": 1009,
        "ProductID": 17,
        "Quantity": 2
      },
      {
        "OrderID": 1010,
        "ProductID": 19,
        "Quantity": 4
      },
      {
        "OrderID": 1010,
        "ProductID": 20,
        "Quantity": 2
      },
      {
        "OrderID": 1012,
        "ProductID": 23,
        "Quantity": 3
      },
      {
        "OrderID": 1012,
        "ProductID": 24,
        "Quantity": 2
      },
      {
        "OrderID": 1013,
        "ProductID": 26,
        "Quantity": 5
      },
      {
        "OrderID": 1014,
        "ProductID": 27,
        "Quantity": 2
      },
      {
        "OrderID": 1015,
        "ProductID": 30,
        "Quantity": 3
      },
      {
        "OrderID": 1016,
        "ProductID": 31,
        "Quantity": 2
      },
      {
        "OrderID": 1017,
        "ProductID": 34,
        "Quantity": 4
      },
      {
        "OrderID": 1018,
        "ProductID": 35,
        "Quantity": 2
      },
      {
        "OrderID": 1019,
        "ProductID": 37,
        "Quantity": 5
      },
      {
        "OrderID": 1019,
        "ProductID": 38,
        "Quantity": 2
      },
      {
        "OrderID": 1020,
        "ProductID": 40,
        "Quantity": 3
      },
      {
        "OrderID": 1021,
        "ProductID": 41,
        "Quantity": 2
      },
      {
        "OrderID": 1022,
        "ProductID": 43,
        "Quantity": 4
      },
      {
        "OrderID": 1022,
        "ProductID": 44,
        "Quantity": 2
      },
      {
        "OrderID": 1023,
        "ProductID": 46,
        "Quantity": 2
      },
      {
        "OrderID": 1024,
        "ProductID": 48,
        "Quantity": 3
      },
      {
        "OrderID": 1025,
        "ProductID": 49,
        "Quantity": 5
      },
      {
        "OrderID": 1025,
        "ProductID": 50,
        "Quantity": 2
      },
      {
        "OrderID": 1026,
        "ProductID": 1,
        "Quantity": 3
      },
      {
        "OrderID": 1027,
        "ProductID": 5,
        "Quantity": 2
      },
      {
        "OrderID": 1027,
        "ProductID": 7,
        "Quantity": 2
      },
      {
        "OrderID": 1028,
        "ProductID": 11,
        "Quantity": 4
      },
      {
        "OrderID": 1030,
        "ProductID": 17,
        "Quantity": 2
      },
      {
        "OrderID": 1030,
        "ProductID": 19,
        "Quantity": 3
      },
      {
        "OrderID": 1031,
        "ProductID": 23,
        "Quantity": 5
      },
      {
        "OrderID": 1032,
        "ProductID": 25,
        "Quantity": 2
      },
      {
        "OrderID": 1033,
        "ProductID": 31,
        "Quantity": 3
      },
      {
        "OrderID": 1034,
        "ProductID": 33,
        "Quantity": 2
      },
      {
        "OrderID": 1035,
        "ProductID": 37,
        "Quantity": 4
      },
      {
        "OrderID": 1035,
        "ProductID": 39,
        "Quantity": 2
      },
      {
        "OrderID": 1036,
        "ProductID": 43,
        "Quantity": 2
      },
      {
        "OrderID": 1038,
        "ProductID": 49,
        "Quantity": 2
      },
      {
        "OrderID": 1038,
        "ProductID": 2,
        "Quantity": 3
      },
      {
        "OrderID": 1039,
        "ProductID": 6,
        "Quantity": 5
      },
      {
        "OrderID": 1040,
        "ProductID": 8,
        "Quantity": 2
      },
      {
        "OrderID": 1041,
        "ProductID": 14,
        "Quantity": 3
      },
      {
        "OrderID": 1043,
        "ProductID": 20,
        "Quantity": 2
      },
      {
        "OrderID": 1043,
        "ProductID": 22,
        "Quantity": 2
      },
      {
        "OrderID": 1044,
        "ProductID": 26,
        "Quantity": 4
      },
      {
        "OrderID": 1045,
        "ProductID": 28,
        "Quantity": 3
      },
      {
        "OrderID": 1046,
        "ProductID": 34,
        "Quantity": 5
      },
      {
        "OrderID": 1047,
        "ProductID": 36,
        "Quantity": 2
      },
      {
        "OrderID": 1048,
        "ProductID": 42,
        "Quantity": 3
      },
      {
        "OrderID": 1049,
        "ProductID": 44,
        "Quantity": 2
      },
      {
        "OrderID": 1050,
        "ProductID": 48,
        "Quantity": 4
      },
      {
        "OrderID": 1050,
        "ProductID": 50,
        "Quantity": 2
      },
      {
        "OrderID": 1051,
        "ProductID": 4,
        "Quantity": 3
      },
      {
        "OrderID": 1052,
        "ProductID": 8,
        "Quantity": 2
      },
      {
        "OrderID": 1054,
        "ProductID": 14,
        "Quantity": 3
      },
      {
        "OrderID": 1054,
        "ProductID": 16,
        "Quantity": 5
      },
      {
        "OrderID": 1055,
        "ProductID": 20,
        "Quantity": 2
      },
      {
        "OrderID": 1056,
        "ProductID": 22,
        "Quantity": 2
      },
      {
        "OrderID": 1057,
        "ProductID": 26,
        "Quantity": 4
      },
      {
        "OrderID": 1058,
        "ProductID": 32,
        "Quantity": 3
      },
      {
        "OrderID": 1059,
        "ProductID": 34,
        "Quantity": 2
      },
      {
        "OrderID": 1060,
        "ProductID": 40,
        "Quantity": 2
      },
      {
        "OrderID": 1061,
        "ProductID": 42,
        "Quantity": 3
      },
      {
        "OrderID": 1062,
        "ProductID": 46,
        "Quantity": 2
      },
      {
        "OrderID": 1062,
        "ProductID": 48,
        "Quantity": 2
      },
      {
        "OrderID": 1063,
        "ProductID": 1,
        "Quantity": 4
      },
      {
        "OrderID": 1064,
        "ProductID": 3,
        "Quantity": 2
      },
      {
        "OrderID": 1065,
        "ProductID": 9,
        "Quantity": 3
      },
      {
        "OrderID": 1066,
        "ProductID": 11,
        "Quantity": 2
      },
      {
        "OrderID": 1067,
        "ProductID": 17,
        "Quantity": 2
      },
      {
        "OrderID": 1068,
        "ProductID": 19,
        "Quantity": 5
      },
      {
        "OrderID": 1069,
        "ProductID": 25,
        "Quantity": 3
      },
      {
        "OrderID": 1070,
        "ProductID": 27,
        "Quantity": 2
      },
      {
        "OrderID": 1071,
        "ProductID": 33,
        "Quantity": 4
      },
      {
        "OrderID": 1072,
        "ProductID": 35,
        "Quantity": 2
      },
      {
        "OrderID": 1073,
        "ProductID": 41,
        "Quantity": 3
      },
      {
        "OrderID": 1074,
        "ProductID": 43,
        "Quantity": 2
      },
      {
        "OrderID": 1075,
        "ProductID": 49,
        "Quantity": 2
      },
      {
        "OrderID": 1076,
        "ProductID": 2,
        "Quantity": 3
      },
      {
        "OrderID": 1077,
        "ProductID": 8,
        "Quantity": 2
      },
      {
        "OrderID": 1077,
        "ProductID": 11,
        "Quantity": 2
      },
      {
        "OrderID": 1078,
        "ProductID": 17,
        "Quantity": 4
      },
      {
        "OrderID": 1080,
        "ProductID": 26,
        "Quantity": 2
      },
      {
        "OrderID": 1080,
        "ProductID": 29,
        "Quantity": 3
      },
      {
        "OrderID": 1081,
        "ProductID": 35,
        "Quantity": 5
      },
      {
        "OrderID": 1082,
        "ProductID": 38,
        "Quantity": 2
      },
      {
        "OrderID": 1083,
        "ProductID": 47,
        "Quantity": 3
      },
      {
        "OrderID": 1084,
        "ProductID": 50,
        "Quantity": 2
      },
      {
        "OrderID": 1085,
        "ProductID": 7,
        "Quantity": 4
      },
      {
        "OrderID": 1086,
        "ProductID": 10,
        "Quantity": 2
      },
      {
        "OrderID": 1087,
        "ProductID": 16,
        "Quantity": 5
      },
      {
        "OrderID": 1087,
        "ProductID": 19,
        "Quantity": 2
      },
      {
        "OrderID": 1088,
        "ProductID": 25,
        "Quantity": 3
      },
      {
        "OrderID": 1089,
        "ProductID": 28,
        "Quantity": 2
      },
      {
        "OrderID": 1090,
        "ProductID": 37,
        "Quantity": 4
      },
      {
        "OrderID": 1091,
        "ProductID": 40,
        "Quantity": 2
      },
      {
        "OrderID": 1092,
        "ProductID": 49,
        "Quantity": 3
      },
      {
        "OrderID": 1093,
        "ProductID": 3,
        "Quantity": 2
      },
      {
        "OrderID": 1094,
        "ProductID": 12,
        "Quantity": 2
      },
      {
        "OrderID": 1095,
        "ProductID": 15,
        "Quantity": 3
      },
      {
        "OrderID": 1096,
        "ProductID": 21,
        "Quantity": 2
      },
      {
        "OrderID": 1096,
        "ProductID": 24,
        "Quantity": 2
      },
      {
        "OrderID": 1097,
        "ProductID": 30,
        "Quantity": 4
      },
      {
        "OrderID": 1098,
        "ProductID": 33,
        "Quantity": 3
      },
      {
        "OrderID": 1099,
        "ProductID": 42,
        "Quantity": 5
      },
      {
        "OrderID": 1100,
        "ProductID": 45,
        "Quantity": 2
      }
    ],
    "hint": "Use the BETWEEN AND operator on the Quantity column."
  },
  {
    "id": "q_where_medium_3",
    "topic": "WHERE",
    "difficulty": "Medium",
    "marks": 20,
    "question": "Retrieve all customers whose names start with the letter 'A' or 'B'.",
    "expectedSQL": "SELECT * FROM Customer WHERE CustomerName LIKE 'A%' OR CustomerName LIKE 'B%';",
    "expectedOutput": [
      {
        "CustomerID": 1,
        "CustomerName": "Alice Smith",
        "City": "New York"
      },
      {
        "CustomerID": 2,
        "CustomerName": "Bob Johnson",
        "City": "San Francisco"
      },
      {
        "CustomerID": 21,
        "CustomerName": "Bruce Wayne",
        "City": "Gotham"
      },
      {
        "CustomerID": 23,
        "CustomerName": "Barry Allen",
        "City": "Central City"
      },
      {
        "CustomerID": 25,
        "CustomerName": "Arthur Curry",
        "City": "Amity Cove"
      },
      {
        "CustomerID": 38,
        "CustomerName": "Bobby Drake",
        "City": "Miami"
      },
      {
        "CustomerID": 44,
        "CustomerName": "Anna Marie",
        "City": "Caldecott"
      },
      {
        "CustomerID": 50,
        "CustomerName": "Ben Grimm",
        "City": "Brooklyn"
      }
    ],
    "hint": "Use LIKE with 'A%' and 'B%' and combine them with OR."
  },
  {
    "id": "q_where_hard_1",
    "topic": "WHERE",
    "difficulty": "Hard",
    "marks": 30,
    "question": "Retrieve all products belonging to CategoryID 2 or 3, with a Price greater than 50, and Stock greater than 10.",
    "expectedSQL": "SELECT * FROM Product WHERE (CategoryID = 2 OR CategoryID = 3) AND Price > 50 AND Stock > 10;",
    "expectedOutput": [
      {
        "ProductID": 3,
        "ProductName": "Slim-Fit Bomber Jacket",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 120.5,
        "Stock": 65
      },
      {
        "ProductID": 4,
        "ProductName": "Organic Linen Summer Dress",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 55,
        "Stock": 110
      },
      {
        "ProductID": 5,
        "ProductName": "Cyclonic Robotic Vacuum",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 349.99,
        "Stock": 35
      },
      {
        "ProductID": 6,
        "ProductName": "Espresso Machine 15-Bar",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 199,
        "Stock": 50
      },
      {
        "ProductID": 18,
        "ProductName": "Waterproof Winter Parka",
        "CategoryID": 2,
        "SupplierID": 19,
        "Price": 159.99,
        "Stock": 40
      },
      {
        "ProductID": 33,
        "ProductName": "Leather Casual Loafers",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 85,
        "Stock": 70
      },
      {
        "ProductID": 35,
        "ProductName": "Air Purifier HEPA Filter",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 119.99,
        "Stock": 40
      },
      {
        "ProductID": 36,
        "ProductName": "Premium Blender 1200W",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 89.99,
        "Stock": 65
      },
      {
        "ProductID": 45,
        "ProductName": "Automatic Bread Maker Machine",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 149.99,
        "Stock": 25
      }
    ],
    "hint": "Group the CategoryID filters with parentheses, e.g., (CategoryID = 2 OR CategoryID = 3)."
  },
  {
    "id": "q_where_hard_2",
    "topic": "WHERE",
    "difficulty": "Hard",
    "marks": 30,
    "question": "Find all suppliers who live in either 'Seattle', 'Boston', or 'Austin', and whose SupplierName contains 'Gear' or 'Solutions'.",
    "expectedSQL": "SELECT * FROM Supplier WHERE City IN ('Seattle', 'Boston', 'Austin') AND (SupplierName LIKE '%Gear%' OR SupplierName LIKE '%Solutions%');",
    "expectedOutput": [
      {
        "SupplierID": 3,
        "SupplierName": "SmartLiving Solutions",
        "City": "Seattle"
      }
    ],
    "hint": "Use IN for the cities and combine the LIKE clauses with OR within parentheses."
  },
  {
    "id": "q_where_hard_3",
    "topic": "WHERE",
    "difficulty": "Hard",
    "marks": 30,
    "question": "Find all orders placed between '2025-01-10' and '2025-01-20' by CustomerID 3 or 5.",
    "expectedSQL": "SELECT * FROM Orders WHERE OrderDate BETWEEN '2025-01-10' AND '2025-01-20' AND CustomerID IN (3, 5);",
    "expectedOutput": [],
    "hint": "Use BETWEEN for the dates and IN for CustomerIDs."
  },
  {
    "id": "q_order_by_easy_1",
    "topic": "ORDER BY",
    "difficulty": "Easy",
    "marks": 10,
    "question": "List all products sorted by their Price in ascending order.",
    "expectedSQL": "SELECT * FROM Product ORDER BY Price ASC;",
    "expectedOutput": [
      {
        "ProductID": 37,
        "ProductName": "Pocket SQL Cheat-Sheet Notebook",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 8.99,
        "Stock": 500
      },
      {
        "ProductID": 26,
        "ProductName": "Shea Butter Hand Cream",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 9.99,
        "Stock": 220
      },
      {
        "ProductID": 49,
        "ProductName": "Heavy Duty Jump Rope",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 11.99,
        "Stock": 175
      },
      {
        "ProductID": 39,
        "ProductName": "Herbal Lavender Body Wash",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 12.49,
        "Stock": 180
      },
      {
        "ProductID": 8,
        "ProductName": "Classic Hardcover Notebook",
        "CategoryID": 4,
        "SupplierID": 11,
        "Price": 12.99,
        "Stock": 250
      },
      {
        "ProductID": 25,
        "ProductName": "Tea Tree Face Wash Cleanser",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 14.99,
        "Stock": 160
      },
      {
        "ProductID": 34,
        "ProductName": "Wool Knit Beanie Hat",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 14.99,
        "Stock": 120
      },
      {
        "ProductID": 41,
        "ProductName": "Yoga Foam Block Set",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 14.99,
        "Stock": 110
      },
      {
        "ProductID": 50,
        "ProductName": "High-Speed HDMI 2.1 Cable",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 14.99,
        "Stock": 350
      },
      {
        "ProductID": 46,
        "ProductName": "Charcoal Detoxifying Face Mask",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 15,
        "Stock": 150
      },
      {
        "ProductID": 24,
        "ProductName": "Pocket Leather Journal",
        "CategoryID": 4,
        "SupplierID": 11,
        "Price": 15.99,
        "Stock": 200
      },
      {
        "ProductID": 40,
        "ProductName": "Coconut Oil Hair Conditioner",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 16.99,
        "Stock": 135
      },
      {
        "ProductID": 10,
        "ProductName": "Hydrating Facial Mask",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 18,
        "Stock": 140
      },
      {
        "ProductID": 48,
        "ProductName": "All-Natural Soy Candle Set",
        "CategoryID": 3,
        "SupplierID": 10,
        "Price": 18.5,
        "Stock": 130
      },
      {
        "ProductID": 28,
        "ProductName": "Resistance Bands Set of 5",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 18.99,
        "Stock": 250
      },
      {
        "ProductID": 16,
        "ProductName": "Cotton Crewneck T-Shirt",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 19.99,
        "Stock": 300
      },
      {
        "ProductID": 42,
        "ProductName": "Ab Roller Fitness Wheel",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 19.99,
        "Stock": 95
      },
      {
        "ProductID": 27,
        "ProductName": "Mineral Zinc Sunscreen SPF50",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 22.5,
        "Stock": 105
      },
      {
        "ProductID": 23,
        "ProductName": "Watercolor Painting Kit",
        "CategoryID": 4,
        "SupplierID": 11,
        "Price": 24.99,
        "Stock": 60
      },
      {
        "ProductID": 30,
        "ProductName": "Insulated Stainless Water Bottle",
        "CategoryID": 6,
        "SupplierID": 19,
        "Price": 24.99,
        "Stock": 140
      },
      {
        "ProductID": 9,
        "ProductName": "Anti-Aging Hyaluronic Acid",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 29.5,
        "Stock": 90
      },
      {
        "ProductID": 20,
        "ProductName": "Stainless Steel Electric Kettle",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 29.99,
        "Stock": 115
      },
      {
        "ProductID": 43,
        "ProductName": "Dual USB-C Wall Charger",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 29.99,
        "Stock": 210
      },
      {
        "ProductID": 21,
        "ProductName": "Memory Foam Sleep Pillow",
        "CategoryID": 3,
        "SupplierID": 10,
        "Price": 34.99,
        "Stock": 75
      },
      {
        "ProductID": 11,
        "ProductName": "Pro Grip Yoga Mat",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 35,
        "Stock": 80
      },
      {
        "ProductID": 19,
        "ProductName": "Non-Stick Ceramic Frying Pan",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 39.99,
        "Stock": 95
      },
      {
        "ProductID": 38,
        "ProductName": "Financial Accounting Workbook",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 39.99,
        "Stock": 85
      },
      {
        "ProductID": 7,
        "ProductName": "Mastering SQL Textbook",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 45,
        "Stock": 180
      },
      {
        "ProductID": 15,
        "ProductName": "Ergonomic Wireless Mouse",
        "CategoryID": 1,
        "SupplierID": 20,
        "Price": 49.99,
        "Stock": 150
      },
      {
        "ProductID": 17,
        "ProductName": "Denim Slim Fit Jeans",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 49.99,
        "Stock": 180
      },
      {
        "ProductID": 22,
        "ProductName": "Data Science with Python Manual",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 54.99,
        "Stock": 120
      },
      {
        "ProductID": 4,
        "ProductName": "Organic Linen Summer Dress",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 55,
        "Stock": 110
      },
      {
        "ProductID": 14,
        "ProductName": "Mechanical Gaming Keyboard",
        "CategoryID": 1,
        "SupplierID": 20,
        "Price": 79.99,
        "Stock": 85
      },
      {
        "ProductID": 44,
        "ProductName": "Ultra-Lightweight Running Shoes",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 79.99,
        "Stock": 80
      },
      {
        "ProductID": 33,
        "ProductName": "Leather Casual Loafers",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 85,
        "Stock": 70
      },
      {
        "ProductID": 1,
        "ProductName": "Wireless Bluetooth Headphones",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 89.99,
        "Stock": 120
      },
      {
        "ProductID": 36,
        "ProductName": "Premium Blender 1200W",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 89.99,
        "Stock": 65
      },
      {
        "ProductID": 47,
        "ProductName": "Advanced Organic Chemistry",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 95,
        "Stock": 40
      },
      {
        "ProductID": 35,
        "ProductName": "Air Purifier HEPA Filter",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 119.99,
        "Stock": 40
      },
      {
        "ProductID": 3,
        "ProductName": "Slim-Fit Bomber Jacket",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 120.5,
        "Stock": 65
      },
      {
        "ProductID": 31,
        "ProductName": "Noise Cancelling Earbuds",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 129.99,
        "Stock": 90
      },
      {
        "ProductID": 45,
        "ProductName": "Automatic Bread Maker Machine",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 149.99,
        "Stock": 25
      },
      {
        "ProductID": 18,
        "ProductName": "Waterproof Winter Parka",
        "CategoryID": 2,
        "SupplierID": 19,
        "Price": 159.99,
        "Stock": 40
      },
      {
        "ProductID": 32,
        "ProductName": "Smart Sports Watch GPS",
        "CategoryID": 1,
        "SupplierID": 20,
        "Price": 189.99,
        "Stock": 55
      },
      {
        "ProductID": 6,
        "ProductName": "Espresso Machine 15-Bar",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 199,
        "Stock": 50
      },
      {
        "ProductID": 12,
        "ProductName": "Adjustable Dumbbells Set",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 219.99,
        "Stock": 20
      },
      {
        "ProductID": 29,
        "ProductName": "Adult Mountain Bicycle 21-Speed",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 329.99,
        "Stock": 15
      },
      {
        "ProductID": 5,
        "ProductName": "Cyclonic Robotic Vacuum",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 349.99,
        "Stock": 35
      },
      {
        "ProductID": 13,
        "ProductName": "4K Ultra HD Smart TV",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 549.99,
        "Stock": 30
      },
      {
        "ProductID": 2,
        "ProductName": "Smartphone X1",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 799,
        "Stock": 45
      }
    ],
    "hint": "Use ORDER BY Price ASC."
  },
  {
    "id": "q_order_by_easy_2",
    "topic": "ORDER BY",
    "difficulty": "Easy",
    "marks": 10,
    "question": "Retrieve all customers sorted by CustomerName alphabetically.",
    "expectedSQL": "SELECT * FROM Customer ORDER BY CustomerName ASC;",
    "expectedOutput": [
      {
        "CustomerID": 1,
        "CustomerName": "Alice Smith",
        "City": "New York"
      },
      {
        "CustomerID": 44,
        "CustomerName": "Anna Marie",
        "City": "Caldecott"
      },
      {
        "CustomerID": 25,
        "CustomerName": "Arthur Curry",
        "City": "Amity Cove"
      },
      {
        "CustomerID": 23,
        "CustomerName": "Barry Allen",
        "City": "Central City"
      },
      {
        "CustomerID": 50,
        "CustomerName": "Ben Grimm",
        "City": "Brooklyn"
      },
      {
        "CustomerID": 2,
        "CustomerName": "Bob Johnson",
        "City": "San Francisco"
      },
      {
        "CustomerID": 38,
        "CustomerName": "Bobby Drake",
        "City": "Miami"
      },
      {
        "CustomerID": 21,
        "CustomerName": "Bruce Wayne",
        "City": "Gotham"
      },
      {
        "CustomerID": 45,
        "CustomerName": "Charles Xavier",
        "City": "Westchester"
      },
      {
        "CustomerID": 3,
        "CustomerName": "Charlie Brown",
        "City": "Seattle"
      },
      {
        "CustomerID": 22,
        "CustomerName": "Clark Kent",
        "City": "Metropolis"
      },
      {
        "CustomerID": 32,
        "CustomerName": "Danny Rand",
        "City": "New York"
      },
      {
        "CustomerID": 4,
        "CustomerName": "Diana Prince",
        "City": "Los Angeles"
      },
      {
        "CustomerID": 46,
        "CustomerName": "Erik Lehnsherr",
        "City": "Dusseldorf"
      },
      {
        "CustomerID": 5,
        "CustomerName": "Evan Wright",
        "City": "Chicago"
      },
      {
        "CustomerID": 6,
        "CustomerName": "Fiona Gallagher",
        "City": "Chicago"
      },
      {
        "CustomerID": 33,
        "CustomerName": "Frank Castle",
        "City": "New York"
      },
      {
        "CustomerID": 7,
        "CustomerName": "George Miller",
        "City": "Houston"
      },
      {
        "CustomerID": 24,
        "CustomerName": "Hal Jordan",
        "City": "Coast City"
      },
      {
        "CustomerID": 8,
        "CustomerName": "Hannah Abbott",
        "City": "Boston"
      },
      {
        "CustomerID": 9,
        "CustomerName": "Ian Malcolm",
        "City": "Austin"
      },
      {
        "CustomerID": 36,
        "CustomerName": "Jean Grey",
        "City": "Boston"
      },
      {
        "CustomerID": 30,
        "CustomerName": "Jessica Jones",
        "City": "New York"
      },
      {
        "CustomerID": 49,
        "CustomerName": "Johnny Storm",
        "City": "New York"
      },
      {
        "CustomerID": 10,
        "CustomerName": "Julia Roberts",
        "City": "New York"
      },
      {
        "CustomerID": 11,
        "CustomerName": "Kevin Hart",
        "City": "Philadelphia"
      },
      {
        "CustomerID": 42,
        "CustomerName": "Kitty Pryde",
        "City": "Chicago"
      },
      {
        "CustomerID": 39,
        "CustomerName": "Kurt Wagner",
        "City": "Munich"
      },
      {
        "CustomerID": 12,
        "CustomerName": "Laura Croft",
        "City": "Denver"
      },
      {
        "CustomerID": 34,
        "CustomerName": "Logan Howlett",
        "City": "Seattle"
      },
      {
        "CustomerID": 31,
        "CustomerName": "Luke Cage",
        "City": "New York"
      },
      {
        "CustomerID": 29,
        "CustomerName": "Matt Murdock",
        "City": "New York"
      },
      {
        "CustomerID": 13,
        "CustomerName": "Michael Scott",
        "City": "Scranton"
      },
      {
        "CustomerID": 14,
        "CustomerName": "Nancy Wheeler",
        "City": "Atlanta"
      },
      {
        "CustomerID": 26,
        "CustomerName": "Oliver Queen",
        "City": "Starling City"
      },
      {
        "CustomerID": 37,
        "CustomerName": "Orography Smith",
        "City": "San Francisco"
      },
      {
        "CustomerID": 40,
        "CustomerName": "Ororo Munroe",
        "City": "Cairo"
      },
      {
        "CustomerID": 15,
        "CustomerName": "Oscar Martinez",
        "City": "Scranton"
      },
      {
        "CustomerID": 16,
        "CustomerName": "Pam Beesly",
        "City": "Scranton"
      },
      {
        "CustomerID": 27,
        "CustomerName": "Peter Parker",
        "City": "New York"
      },
      {
        "CustomerID": 41,
        "CustomerName": "Piotr Rasputin",
        "City": "Siberia"
      },
      {
        "CustomerID": 17,
        "CustomerName": "Quentin Smith",
        "City": "Los Angeles"
      },
      {
        "CustomerID": 18,
        "CustomerName": "Rachel Green",
        "City": "New York"
      },
      {
        "CustomerID": 47,
        "CustomerName": "Reed Richards",
        "City": "New York"
      },
      {
        "CustomerID": 43,
        "CustomerName": "Remy LeBeau",
        "City": "New Orleans"
      },
      {
        "CustomerID": 35,
        "CustomerName": "Scott Summers",
        "City": "Boston"
      },
      {
        "CustomerID": 19,
        "CustomerName": "Steve Rogers",
        "City": "Brooklyn"
      },
      {
        "CustomerID": 48,
        "CustomerName": "Sue Storm",
        "City": "New York"
      },
      {
        "CustomerID": 20,
        "CustomerName": "Tony Stark",
        "City": "Malibu"
      },
      {
        "CustomerID": 28,
        "CustomerName": "Wade Wilson",
        "City": "New York"
      }
    ],
    "hint": "Use ORDER BY CustomerName ASC."
  },
  {
    "id": "q_order_by_easy_3",
    "topic": "ORDER BY",
    "difficulty": "Easy",
    "marks": 10,
    "question": "Retrieve all suppliers sorted by City in descending alphabetical order.",
    "expectedSQL": "SELECT * FROM Supplier ORDER BY City DESC;",
    "expectedOutput": [
      {
        "SupplierID": 3,
        "SupplierName": "SmartLiving Solutions",
        "City": "Seattle"
      },
      {
        "SupplierID": 20,
        "SupplierName": "PixelPulse Interactive",
        "City": "San Jose"
      },
      {
        "SupplierID": 1,
        "SupplierName": "Apex Electronics Co.",
        "City": "San Francisco"
      },
      {
        "SupplierID": 15,
        "SupplierName": "Artisanal Pigments",
        "City": "San Diego"
      },
      {
        "SupplierID": 12,
        "SupplierName": "TerraFirma Landscaping",
        "City": "Portland"
      },
      {
        "SupplierID": 18,
        "SupplierName": "Lullaby Baby Essentials",
        "City": "Phoenix"
      },
      {
        "SupplierID": 10,
        "SupplierName": "TheraHealth Essentials",
        "City": "Philadelphia"
      },
      {
        "SupplierID": 2,
        "SupplierName": "Vogue Textiles Group",
        "City": "New York"
      },
      {
        "SupplierID": 16,
        "SupplierName": "Virtuoso Sound Lab",
        "City": "Nashville"
      },
      {
        "SupplierID": 9,
        "SupplierName": "Harvest Valley Markets",
        "City": "Miami"
      },
      {
        "SupplierID": 5,
        "SupplierName": "Radiant Cosmetics LLC",
        "City": "Los Angeles"
      },
      {
        "SupplierID": 17,
        "SupplierName": "Precision Instruments",
        "City": "Houston"
      },
      {
        "SupplierID": 8,
        "SupplierName": "MotorShield Components",
        "City": "Detroit"
      },
      {
        "SupplierID": 6,
        "SupplierName": "Everest Outdoor Gear",
        "City": "Denver"
      },
      {
        "SupplierID": 19,
        "SupplierName": "Pathfinder Gear Co.",
        "City": "Denver"
      },
      {
        "SupplierID": 14,
        "SupplierName": "IronClad Hardware Inc.",
        "City": "Dallas"
      },
      {
        "SupplierID": 7,
        "SupplierName": "Wonderland Toy Factory",
        "City": "Chicago"
      },
      {
        "SupplierID": 4,
        "SupplierName": "Beacon Book Distributors",
        "City": "Boston"
      },
      {
        "SupplierID": 13,
        "SupplierName": "Bark & Meow Supplies",
        "City": "Austin"
      },
      {
        "SupplierID": 11,
        "SupplierName": "Stationery Hub Ltd.",
        "City": "Atlanta"
      }
    ],
    "hint": "Use ORDER BY City DESC."
  },
  {
    "id": "q_order_by_medium_1",
    "topic": "ORDER BY",
    "difficulty": "Medium",
    "marks": 20,
    "question": "List all products sorted by CategoryID in ascending order, and then by Price in descending order.",
    "expectedSQL": "SELECT * FROM Product ORDER BY CategoryID ASC, Price DESC;",
    "expectedOutput": [
      {
        "ProductID": 2,
        "ProductName": "Smartphone X1",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 799,
        "Stock": 45
      },
      {
        "ProductID": 13,
        "ProductName": "4K Ultra HD Smart TV",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 549.99,
        "Stock": 30
      },
      {
        "ProductID": 32,
        "ProductName": "Smart Sports Watch GPS",
        "CategoryID": 1,
        "SupplierID": 20,
        "Price": 189.99,
        "Stock": 55
      },
      {
        "ProductID": 31,
        "ProductName": "Noise Cancelling Earbuds",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 129.99,
        "Stock": 90
      },
      {
        "ProductID": 1,
        "ProductName": "Wireless Bluetooth Headphones",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 89.99,
        "Stock": 120
      },
      {
        "ProductID": 14,
        "ProductName": "Mechanical Gaming Keyboard",
        "CategoryID": 1,
        "SupplierID": 20,
        "Price": 79.99,
        "Stock": 85
      },
      {
        "ProductID": 15,
        "ProductName": "Ergonomic Wireless Mouse",
        "CategoryID": 1,
        "SupplierID": 20,
        "Price": 49.99,
        "Stock": 150
      },
      {
        "ProductID": 43,
        "ProductName": "Dual USB-C Wall Charger",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 29.99,
        "Stock": 210
      },
      {
        "ProductID": 50,
        "ProductName": "High-Speed HDMI 2.1 Cable",
        "CategoryID": 1,
        "SupplierID": 1,
        "Price": 14.99,
        "Stock": 350
      },
      {
        "ProductID": 18,
        "ProductName": "Waterproof Winter Parka",
        "CategoryID": 2,
        "SupplierID": 19,
        "Price": 159.99,
        "Stock": 40
      },
      {
        "ProductID": 3,
        "ProductName": "Slim-Fit Bomber Jacket",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 120.5,
        "Stock": 65
      },
      {
        "ProductID": 33,
        "ProductName": "Leather Casual Loafers",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 85,
        "Stock": 70
      },
      {
        "ProductID": 4,
        "ProductName": "Organic Linen Summer Dress",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 55,
        "Stock": 110
      },
      {
        "ProductID": 17,
        "ProductName": "Denim Slim Fit Jeans",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 49.99,
        "Stock": 180
      },
      {
        "ProductID": 16,
        "ProductName": "Cotton Crewneck T-Shirt",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 19.99,
        "Stock": 300
      },
      {
        "ProductID": 34,
        "ProductName": "Wool Knit Beanie Hat",
        "CategoryID": 2,
        "SupplierID": 2,
        "Price": 14.99,
        "Stock": 120
      },
      {
        "ProductID": 5,
        "ProductName": "Cyclonic Robotic Vacuum",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 349.99,
        "Stock": 35
      },
      {
        "ProductID": 6,
        "ProductName": "Espresso Machine 15-Bar",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 199,
        "Stock": 50
      },
      {
        "ProductID": 45,
        "ProductName": "Automatic Bread Maker Machine",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 149.99,
        "Stock": 25
      },
      {
        "ProductID": 35,
        "ProductName": "Air Purifier HEPA Filter",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 119.99,
        "Stock": 40
      },
      {
        "ProductID": 36,
        "ProductName": "Premium Blender 1200W",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 89.99,
        "Stock": 65
      },
      {
        "ProductID": 19,
        "ProductName": "Non-Stick Ceramic Frying Pan",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 39.99,
        "Stock": 95
      },
      {
        "ProductID": 21,
        "ProductName": "Memory Foam Sleep Pillow",
        "CategoryID": 3,
        "SupplierID": 10,
        "Price": 34.99,
        "Stock": 75
      },
      {
        "ProductID": 20,
        "ProductName": "Stainless Steel Electric Kettle",
        "CategoryID": 3,
        "SupplierID": 3,
        "Price": 29.99,
        "Stock": 115
      },
      {
        "ProductID": 48,
        "ProductName": "All-Natural Soy Candle Set",
        "CategoryID": 3,
        "SupplierID": 10,
        "Price": 18.5,
        "Stock": 130
      },
      {
        "ProductID": 47,
        "ProductName": "Advanced Organic Chemistry",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 95,
        "Stock": 40
      },
      {
        "ProductID": 22,
        "ProductName": "Data Science with Python Manual",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 54.99,
        "Stock": 120
      },
      {
        "ProductID": 7,
        "ProductName": "Mastering SQL Textbook",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 45,
        "Stock": 180
      },
      {
        "ProductID": 38,
        "ProductName": "Financial Accounting Workbook",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 39.99,
        "Stock": 85
      },
      {
        "ProductID": 23,
        "ProductName": "Watercolor Painting Kit",
        "CategoryID": 4,
        "SupplierID": 11,
        "Price": 24.99,
        "Stock": 60
      },
      {
        "ProductID": 24,
        "ProductName": "Pocket Leather Journal",
        "CategoryID": 4,
        "SupplierID": 11,
        "Price": 15.99,
        "Stock": 200
      },
      {
        "ProductID": 8,
        "ProductName": "Classic Hardcover Notebook",
        "CategoryID": 4,
        "SupplierID": 11,
        "Price": 12.99,
        "Stock": 250
      },
      {
        "ProductID": 37,
        "ProductName": "Pocket SQL Cheat-Sheet Notebook",
        "CategoryID": 4,
        "SupplierID": 4,
        "Price": 8.99,
        "Stock": 500
      },
      {
        "ProductID": 9,
        "ProductName": "Anti-Aging Hyaluronic Acid",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 29.5,
        "Stock": 90
      },
      {
        "ProductID": 27,
        "ProductName": "Mineral Zinc Sunscreen SPF50",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 22.5,
        "Stock": 105
      },
      {
        "ProductID": 10,
        "ProductName": "Hydrating Facial Mask",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 18,
        "Stock": 140
      },
      {
        "ProductID": 40,
        "ProductName": "Coconut Oil Hair Conditioner",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 16.99,
        "Stock": 135
      },
      {
        "ProductID": 46,
        "ProductName": "Charcoal Detoxifying Face Mask",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 15,
        "Stock": 150
      },
      {
        "ProductID": 25,
        "ProductName": "Tea Tree Face Wash Cleanser",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 14.99,
        "Stock": 160
      },
      {
        "ProductID": 39,
        "ProductName": "Herbal Lavender Body Wash",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 12.49,
        "Stock": 180
      },
      {
        "ProductID": 26,
        "ProductName": "Shea Butter Hand Cream",
        "CategoryID": 5,
        "SupplierID": 5,
        "Price": 9.99,
        "Stock": 220
      },
      {
        "ProductID": 29,
        "ProductName": "Adult Mountain Bicycle 21-Speed",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 329.99,
        "Stock": 15
      },
      {
        "ProductID": 12,
        "ProductName": "Adjustable Dumbbells Set",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 219.99,
        "Stock": 20
      },
      {
        "ProductID": 44,
        "ProductName": "Ultra-Lightweight Running Shoes",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 79.99,
        "Stock": 80
      },
      {
        "ProductID": 11,
        "ProductName": "Pro Grip Yoga Mat",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 35,
        "Stock": 80
      },
      {
        "ProductID": 30,
        "ProductName": "Insulated Stainless Water Bottle",
        "CategoryID": 6,
        "SupplierID": 19,
        "Price": 24.99,
        "Stock": 140
      },
      {
        "ProductID": 42,
        "ProductName": "Ab Roller Fitness Wheel",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 19.99,
        "Stock": 95
      },
      {
        "ProductID": 28,
        "ProductName": "Resistance Bands Set of 5",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 18.99,
        "Stock": 250
      },
      {
        "ProductID": 41,
        "ProductName": "Yoga Foam Block Set",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 14.99,
        "Stock": 110
      },
      {
        "ProductID": 49,
        "ProductName": "Heavy Duty Jump Rope",
        "CategoryID": 6,
        "SupplierID": 6,
        "Price": 11.99,
        "Stock": 175
      }
    ],
    "hint": "Separate multiple columns with a comma in ORDER BY, specifying ASC and DESC."
  },
  {
    "id": "q_order_by_medium_2",
    "topic": "ORDER BY",
    "difficulty": "Medium",
    "marks": 20,
    "question": "Retrieve all orders sorted by OrderDate in descending order.",
    "expectedSQL": "SELECT * FROM Orders ORDER BY OrderDate DESC;",
    "expectedOutput": [
      {
        "OrderID": 1100,
        "CustomerID": 50,
        "OrderDate": "2025-04-10"
      },
      {
        "OrderID": 1099,
        "CustomerID": 49,
        "OrderDate": "2025-04-09"
      },
      {
        "OrderID": 1098,
        "CustomerID": 48,
        "OrderDate": "2025-04-08"
      },
      {
        "OrderID": 1097,
        "CustomerID": 47,
        "OrderDate": "2025-04-07"
      },
      {
        "OrderID": 1096,
        "CustomerID": 46,
        "OrderDate": "2025-04-06"
      },
      {
        "OrderID": 1095,
        "CustomerID": 45,
        "OrderDate": "2025-04-05"
      },
      {
        "OrderID": 1094,
        "CustomerID": 44,
        "OrderDate": "2025-04-04"
      },
      {
        "OrderID": 1093,
        "CustomerID": 43,
        "OrderDate": "2025-04-03"
      },
      {
        "OrderID": 1092,
        "CustomerID": 42,
        "OrderDate": "2025-04-02"
      },
      {
        "OrderID": 1091,
        "CustomerID": 41,
        "OrderDate": "2025-04-01"
      },
      {
        "OrderID": 1090,
        "CustomerID": 40,
        "OrderDate": "2025-03-31"
      },
      {
        "OrderID": 1089,
        "CustomerID": 39,
        "OrderDate": "2025-03-30"
      },
      {
        "OrderID": 1088,
        "CustomerID": 38,
        "OrderDate": "2025-03-29"
      },
      {
        "OrderID": 1087,
        "CustomerID": 37,
        "OrderDate": "2025-03-28"
      },
      {
        "OrderID": 1086,
        "CustomerID": 36,
        "OrderDate": "2025-03-27"
      },
      {
        "OrderID": 1085,
        "CustomerID": 35,
        "OrderDate": "2025-03-26"
      },
      {
        "OrderID": 1084,
        "CustomerID": 34,
        "OrderDate": "2025-03-25"
      },
      {
        "OrderID": 1083,
        "CustomerID": 33,
        "OrderDate": "2025-03-24"
      },
      {
        "OrderID": 1082,
        "CustomerID": 32,
        "OrderDate": "2025-03-23"
      },
      {
        "OrderID": 1081,
        "CustomerID": 31,
        "OrderDate": "2025-03-22"
      },
      {
        "OrderID": 1080,
        "CustomerID": 30,
        "OrderDate": "2025-03-21"
      },
      {
        "OrderID": 1079,
        "CustomerID": 29,
        "OrderDate": "2025-03-20"
      },
      {
        "OrderID": 1078,
        "CustomerID": 28,
        "OrderDate": "2025-03-19"
      },
      {
        "OrderID": 1077,
        "CustomerID": 27,
        "OrderDate": "2025-03-18"
      },
      {
        "OrderID": 1076,
        "CustomerID": 26,
        "OrderDate": "2025-03-17"
      },
      {
        "OrderID": 1075,
        "CustomerID": 25,
        "OrderDate": "2025-03-16"
      },
      {
        "OrderID": 1074,
        "CustomerID": 24,
        "OrderDate": "2025-03-15"
      },
      {
        "OrderID": 1073,
        "CustomerID": 23,
        "OrderDate": "2025-03-14"
      },
      {
        "OrderID": 1072,
        "CustomerID": 22,
        "OrderDate": "2025-03-13"
      },
      {
        "OrderID": 1071,
        "CustomerID": 21,
        "OrderDate": "2025-03-12"
      },
      {
        "OrderID": 1070,
        "CustomerID": 20,
        "OrderDate": "2025-03-11"
      },
      {
        "OrderID": 1069,
        "CustomerID": 19,
        "OrderDate": "2025-03-10"
      },
      {
        "OrderID": 1068,
        "CustomerID": 18,
        "OrderDate": "2025-03-09"
      },
      {
        "OrderID": 1067,
        "CustomerID": 17,
        "OrderDate": "2025-03-08"
      },
      {
        "OrderID": 1066,
        "CustomerID": 16,
        "OrderDate": "2025-03-07"
      },
      {
        "OrderID": 1065,
        "CustomerID": 15,
        "OrderDate": "2025-03-06"
      },
      {
        "OrderID": 1064,
        "CustomerID": 14,
        "OrderDate": "2025-03-05"
      },
      {
        "OrderID": 1063,
        "CustomerID": 13,
        "OrderDate": "2025-03-04"
      },
      {
        "OrderID": 1062,
        "CustomerID": 12,
        "OrderDate": "2025-03-03"
      },
      {
        "OrderID": 1061,
        "CustomerID": 11,
        "OrderDate": "2025-03-02"
      },
      {
        "OrderID": 1060,
        "CustomerID": 10,
        "OrderDate": "2025-03-01"
      },
      {
        "OrderID": 1059,
        "CustomerID": 9,
        "OrderDate": "2025-02-28"
      },
      {
        "OrderID": 1058,
        "CustomerID": 8,
        "OrderDate": "2025-02-27"
      },
      {
        "OrderID": 1057,
        "CustomerID": 7,
        "OrderDate": "2025-02-26"
      },
      {
        "OrderID": 1056,
        "CustomerID": 6,
        "OrderDate": "2025-02-25"
      },
      {
        "OrderID": 1055,
        "CustomerID": 5,
        "OrderDate": "2025-02-24"
      },
      {
        "OrderID": 1054,
        "CustomerID": 4,
        "OrderDate": "2025-02-23"
      },
      {
        "OrderID": 1053,
        "CustomerID": 3,
        "OrderDate": "2025-02-22"
      },
      {
        "OrderID": 1052,
        "CustomerID": 2,
        "OrderDate": "2025-02-21"
      },
      {
        "OrderID": 1051,
        "CustomerID": 1,
        "OrderDate": "2025-02-20"
      },
      {
        "OrderID": 1050,
        "CustomerID": 50,
        "OrderDate": "2025-02-19"
      },
      {
        "OrderID": 1049,
        "CustomerID": 49,
        "OrderDate": "2025-02-18"
      },
      {
        "OrderID": 1048,
        "CustomerID": 48,
        "OrderDate": "2025-02-17"
      },
      {
        "OrderID": 1047,
        "CustomerID": 47,
        "OrderDate": "2025-02-16"
      },
      {
        "OrderID": 1046,
        "CustomerID": 46,
        "OrderDate": "2025-02-15"
      },
      {
        "OrderID": 1045,
        "CustomerID": 45,
        "OrderDate": "2025-02-14"
      },
      {
        "OrderID": 1044,
        "CustomerID": 44,
        "OrderDate": "2025-02-13"
      },
      {
        "OrderID": 1043,
        "CustomerID": 43,
        "OrderDate": "2025-02-12"
      },
      {
        "OrderID": 1042,
        "CustomerID": 42,
        "OrderDate": "2025-02-11"
      },
      {
        "OrderID": 1041,
        "CustomerID": 41,
        "OrderDate": "2025-02-10"
      },
      {
        "OrderID": 1040,
        "CustomerID": 40,
        "OrderDate": "2025-02-09"
      },
      {
        "OrderID": 1039,
        "CustomerID": 39,
        "OrderDate": "2025-02-08"
      },
      {
        "OrderID": 1038,
        "CustomerID": 38,
        "OrderDate": "2025-02-07"
      },
      {
        "OrderID": 1037,
        "CustomerID": 37,
        "OrderDate": "2025-02-06"
      },
      {
        "OrderID": 1036,
        "CustomerID": 36,
        "OrderDate": "2025-02-05"
      },
      {
        "OrderID": 1035,
        "CustomerID": 35,
        "OrderDate": "2025-02-04"
      },
      {
        "OrderID": 1034,
        "CustomerID": 34,
        "OrderDate": "2025-02-03"
      },
      {
        "OrderID": 1033,
        "CustomerID": 33,
        "OrderDate": "2025-02-02"
      },
      {
        "OrderID": 1032,
        "CustomerID": 32,
        "OrderDate": "2025-02-01"
      },
      {
        "OrderID": 1031,
        "CustomerID": 31,
        "OrderDate": "2025-01-31"
      },
      {
        "OrderID": 1030,
        "CustomerID": 30,
        "OrderDate": "2025-01-30"
      },
      {
        "OrderID": 1029,
        "CustomerID": 29,
        "OrderDate": "2025-01-29"
      },
      {
        "OrderID": 1028,
        "CustomerID": 28,
        "OrderDate": "2025-01-28"
      },
      {
        "OrderID": 1027,
        "CustomerID": 27,
        "OrderDate": "2025-01-27"
      },
      {
        "OrderID": 1026,
        "CustomerID": 26,
        "OrderDate": "2025-01-26"
      },
      {
        "OrderID": 1025,
        "CustomerID": 25,
        "OrderDate": "2025-01-25"
      },
      {
        "OrderID": 1024,
        "CustomerID": 24,
        "OrderDate": "2025-01-24"
      },
      {
        "OrderID": 1023,
        "CustomerID": 23,
        "OrderDate": "2025-01-23"
      },
      {
        "OrderID": 1022,
        "CustomerID": 22,
        "OrderDate": "2025-01-22"
      },
      {
        "OrderID": 1021,
        "CustomerID": 21,
        "OrderDate": "2025-01-21"
      },
      {
        "OrderID": 1020,
        "CustomerID": 20,
        "OrderDate": "2025-01-20"
      },
      {
        "OrderID": 1019,
        "CustomerID": 19,
        "OrderDate": "2025-01-19"
      },
      {
        "OrderID": 1018,
        "CustomerID": 18,
        "OrderDate": "2025-01-18"
      },
      {
        "OrderID": 1017,
        "CustomerID": 17,
        "OrderDate": "2025-01-17"
      },
      {
        "OrderID": 1016,
        "CustomerID": 16,
        "OrderDate": "2025-01-16"
      },
      {
        "OrderID": 1015,
        "CustomerID": 15,
        "OrderDate": "2025-01-15"
      },
      {
        "OrderID": 1014,
        "CustomerID": 14,
        "OrderDate": "2025-01-14"
      },
      {
        "OrderID": 1013,
        "CustomerID": 13,
        "OrderDate": "2025-01-13"
      },
      {
        "OrderID": 1012,
        "CustomerID": 12,
        "OrderDate": "2025-01-12"
      },
      {
        "OrderID": 1011,
        "CustomerID": 11,
        "OrderDate": "2025-01-11"
      },
      {
        "OrderID": 1010,
        "CustomerID": 10,
        "OrderDate": "2025-01-10"
      },
      {
        "OrderID": 1009,
        "CustomerID": 9,
        "OrderDate": "2025-01-09"
      },
      {
        "OrderID": 1008,
        "CustomerID": 8,
        "OrderDate": "2025-01-08"
      },
      {
        "OrderID": 1007,
        "CustomerID": 7,
        "OrderDate": "2025-01-07"
      },
      {
        "OrderID": 1006,
        "CustomerID": 6,
        "OrderDate": "2025-01-06"
      },
      {
        "OrderID": 1005,
        "CustomerID": 5,
        "OrderDate": "2025-01-05"
      },
      {
        "OrderID": 1004,
        "CustomerID": 4,
        "OrderDate": "2025-01-04"
      },
      {
        "OrderID": 1003,
        "CustomerID": 3,
        "OrderDate": "2025-01-03"
      },
      {
        "OrderID": 1002,
        "CustomerID": 2,
        "OrderDate": "2025-01-02"
      },
      {
        "OrderID": 1001,
        "CustomerID": 1,
        "OrderDate": "2025-01-01"
      }
    ],
    "hint": "Use ORDER BY OrderDate DESC."
  },
  {
    "id": "q_order_by_medium_3",
    "topic": "ORDER BY",
    "difficulty": "Medium",
    "marks": 20,
    "question": "List all order details sorted by Quantity in descending order.",
    "expectedSQL": "SELECT * FROM OrderDetails ORDER BY Quantity DESC;",
    "expectedOutput": [
      {
        "OrderID": 1008,
        "ProductID": 16,
        "Quantity": 10
      },
      {
        "OrderID": 1042,
        "ProductID": 16,
        "Quantity": 6
      },
      {
        "OrderID": 1004,
        "ProductID": 8,
        "Quantity": 5
      },
      {
        "OrderID": 1013,
        "ProductID": 26,
        "Quantity": 5
      },
      {
        "OrderID": 1019,
        "ProductID": 37,
        "Quantity": 5
      },
      {
        "OrderID": 1025,
        "ProductID": 49,
        "Quantity": 5
      },
      {
        "OrderID": 1031,
        "ProductID": 23,
        "Quantity": 5
      },
      {
        "OrderID": 1039,
        "ProductID": 6,
        "Quantity": 5
      },
      {
        "OrderID": 1046,
        "ProductID": 34,
        "Quantity": 5
      },
      {
        "OrderID": 1054,
        "ProductID": 16,
        "Quantity": 5
      },
      {
        "OrderID": 1068,
        "ProductID": 19,
        "Quantity": 5
      },
      {
        "OrderID": 1081,
        "ProductID": 35,
        "Quantity": 5
      },
      {
        "OrderID": 1087,
        "ProductID": 16,
        "Quantity": 5
      },
      {
        "OrderID": 1099,
        "ProductID": 42,
        "Quantity": 5
      },
      {
        "OrderID": 1005,
        "ProductID": 10,
        "Quantity": 4
      },
      {
        "OrderID": 1010,
        "ProductID": 19,
        "Quantity": 4
      },
      {
        "OrderID": 1017,
        "ProductID": 34,
        "Quantity": 4
      },
      {
        "OrderID": 1022,
        "ProductID": 43,
        "Quantity": 4
      },
      {
        "OrderID": 1028,
        "ProductID": 11,
        "Quantity": 4
      },
      {
        "OrderID": 1035,
        "ProductID": 37,
        "Quantity": 4
      },
      {
        "OrderID": 1044,
        "ProductID": 26,
        "Quantity": 4
      },
      {
        "OrderID": 1050,
        "ProductID": 48,
        "Quantity": 4
      },
      {
        "OrderID": 1057,
        "ProductID": 26,
        "Quantity": 4
      },
      {
        "OrderID": 1063,
        "ProductID": 1,
        "Quantity": 4
      },
      {
        "OrderID": 1071,
        "ProductID": 33,
        "Quantity": 4
      },
      {
        "OrderID": 1078,
        "ProductID": 17,
        "Quantity": 4
      },
      {
        "OrderID": 1085,
        "ProductID": 7,
        "Quantity": 4
      },
      {
        "OrderID": 1090,
        "ProductID": 37,
        "Quantity": 4
      },
      {
        "OrderID": 1097,
        "ProductID": 30,
        "Quantity": 4
      },
      {
        "OrderID": 1003,
        "ProductID": 5,
        "Quantity": 3
      },
      {
        "OrderID": 1007,
        "ProductID": 14,
        "Quantity": 3
      },
      {
        "OrderID": 1012,
        "ProductID": 23,
        "Quantity": 3
      },
      {
        "OrderID": 1015,
        "ProductID": 30,
        "Quantity": 3
      },
      {
        "OrderID": 1020,
        "ProductID": 40,
        "Quantity": 3
      },
      {
        "OrderID": 1024,
        "ProductID": 48,
        "Quantity": 3
      },
      {
        "OrderID": 1026,
        "ProductID": 1,
        "Quantity": 3
      },
      {
        "OrderID": 1030,
        "ProductID": 19,
        "Quantity": 3
      },
      {
        "OrderID": 1033,
        "ProductID": 31,
        "Quantity": 3
      },
      {
        "OrderID": 1038,
        "ProductID": 2,
        "Quantity": 3
      },
      {
        "OrderID": 1041,
        "ProductID": 14,
        "Quantity": 3
      },
      {
        "OrderID": 1045,
        "ProductID": 28,
        "Quantity": 3
      },
      {
        "OrderID": 1048,
        "ProductID": 42,
        "Quantity": 3
      },
      {
        "OrderID": 1051,
        "ProductID": 4,
        "Quantity": 3
      },
      {
        "OrderID": 1054,
        "ProductID": 14,
        "Quantity": 3
      },
      {
        "OrderID": 1058,
        "ProductID": 32,
        "Quantity": 3
      },
      {
        "OrderID": 1061,
        "ProductID": 42,
        "Quantity": 3
      },
      {
        "OrderID": 1065,
        "ProductID": 9,
        "Quantity": 3
      },
      {
        "OrderID": 1069,
        "ProductID": 25,
        "Quantity": 3
      },
      {
        "OrderID": 1073,
        "ProductID": 41,
        "Quantity": 3
      },
      {
        "OrderID": 1076,
        "ProductID": 2,
        "Quantity": 3
      },
      {
        "OrderID": 1080,
        "ProductID": 29,
        "Quantity": 3
      },
      {
        "OrderID": 1083,
        "ProductID": 47,
        "Quantity": 3
      },
      {
        "OrderID": 1088,
        "ProductID": 25,
        "Quantity": 3
      },
      {
        "OrderID": 1092,
        "ProductID": 49,
        "Quantity": 3
      },
      {
        "OrderID": 1095,
        "ProductID": 15,
        "Quantity": 3
      },
      {
        "OrderID": 1098,
        "ProductID": 33,
        "Quantity": 3
      },
      {
        "OrderID": 1001,
        "ProductID": 1,
        "Quantity": 2
      },
      {
        "OrderID": 1002,
        "ProductID": 4,
        "Quantity": 2
      },
      {
        "OrderID": 1004,
        "ProductID": 7,
        "Quantity": 2
      },
      {
        "OrderID": 1007,
        "ProductID": 13,
        "Quantity": 2
      },
      {
        "OrderID": 1009,
        "ProductID": 17,
        "Quantity": 2
      },
      {
        "OrderID": 1010,
        "ProductID": 20,
        "Quantity": 2
      },
      {
        "OrderID": 1012,
        "ProductID": 24,
        "Quantity": 2
      },
      {
        "OrderID": 1014,
        "ProductID": 27,
        "Quantity": 2
      },
      {
        "OrderID": 1016,
        "ProductID": 31,
        "Quantity": 2
      },
      {
        "OrderID": 1018,
        "ProductID": 35,
        "Quantity": 2
      },
      {
        "OrderID": 1019,
        "ProductID": 38,
        "Quantity": 2
      },
      {
        "OrderID": 1021,
        "ProductID": 41,
        "Quantity": 2
      },
      {
        "OrderID": 1022,
        "ProductID": 44,
        "Quantity": 2
      },
      {
        "OrderID": 1023,
        "ProductID": 46,
        "Quantity": 2
      },
      {
        "OrderID": 1025,
        "ProductID": 50,
        "Quantity": 2
      },
      {
        "OrderID": 1027,
        "ProductID": 5,
        "Quantity": 2
      },
      {
        "OrderID": 1027,
        "ProductID": 7,
        "Quantity": 2
      },
      {
        "OrderID": 1030,
        "ProductID": 17,
        "Quantity": 2
      },
      {
        "OrderID": 1032,
        "ProductID": 25,
        "Quantity": 2
      },
      {
        "OrderID": 1034,
        "ProductID": 33,
        "Quantity": 2
      },
      {
        "OrderID": 1035,
        "ProductID": 39,
        "Quantity": 2
      },
      {
        "OrderID": 1036,
        "ProductID": 43,
        "Quantity": 2
      },
      {
        "OrderID": 1038,
        "ProductID": 49,
        "Quantity": 2
      },
      {
        "OrderID": 1040,
        "ProductID": 8,
        "Quantity": 2
      },
      {
        "OrderID": 1043,
        "ProductID": 20,
        "Quantity": 2
      },
      {
        "OrderID": 1043,
        "ProductID": 22,
        "Quantity": 2
      },
      {
        "OrderID": 1047,
        "ProductID": 36,
        "Quantity": 2
      },
      {
        "OrderID": 1049,
        "ProductID": 44,
        "Quantity": 2
      },
      {
        "OrderID": 1050,
        "ProductID": 50,
        "Quantity": 2
      },
      {
        "OrderID": 1052,
        "ProductID": 8,
        "Quantity": 2
      },
      {
        "OrderID": 1055,
        "ProductID": 20,
        "Quantity": 2
      },
      {
        "OrderID": 1056,
        "ProductID": 22,
        "Quantity": 2
      },
      {
        "OrderID": 1059,
        "ProductID": 34,
        "Quantity": 2
      },
      {
        "OrderID": 1060,
        "ProductID": 40,
        "Quantity": 2
      },
      {
        "OrderID": 1062,
        "ProductID": 46,
        "Quantity": 2
      },
      {
        "OrderID": 1062,
        "ProductID": 48,
        "Quantity": 2
      },
      {
        "OrderID": 1064,
        "ProductID": 3,
        "Quantity": 2
      },
      {
        "OrderID": 1066,
        "ProductID": 11,
        "Quantity": 2
      },
      {
        "OrderID": 1067,
        "ProductID": 17,
        "Quantity": 2
      },
      {
        "OrderID": 1070,
        "ProductID": 27,
        "Quantity": 2
      },
      {
        "OrderID": 1072,
        "ProductID": 35,
        "Quantity": 2
      },
      {
        "OrderID": 1074,
        "ProductID": 43,
        "Quantity": 2
      },
      {
        "OrderID": 1075,
        "ProductID": 49,
        "Quantity": 2
      },
      {
        "OrderID": 1077,
        "ProductID": 8,
        "Quantity": 2
      },
      {
        "OrderID": 1077,
        "ProductID": 11,
        "Quantity": 2
      },
      {
        "OrderID": 1080,
        "ProductID": 26,
        "Quantity": 2
      },
      {
        "OrderID": 1082,
        "ProductID": 38,
        "Quantity": 2
      },
      {
        "OrderID": 1084,
        "ProductID": 50,
        "Quantity": 2
      },
      {
        "OrderID": 1086,
        "ProductID": 10,
        "Quantity": 2
      },
      {
        "OrderID": 1087,
        "ProductID": 19,
        "Quantity": 2
      },
      {
        "OrderID": 1089,
        "ProductID": 28,
        "Quantity": 2
      },
      {
        "OrderID": 1091,
        "ProductID": 40,
        "Quantity": 2
      },
      {
        "OrderID": 1093,
        "ProductID": 3,
        "Quantity": 2
      },
      {
        "OrderID": 1094,
        "ProductID": 12,
        "Quantity": 2
      },
      {
        "OrderID": 1096,
        "ProductID": 21,
        "Quantity": 2
      },
      {
        "OrderID": 1096,
        "ProductID": 24,
        "Quantity": 2
      },
      {
        "OrderID": 1100,
        "ProductID": 45,
        "Quantity": 2
      },
      {
        "OrderID": 1001,
        "ProductID": 2,
        "Quantity": 1
      },
      {
        "OrderID": 1002,
        "ProductID": 3,
        "Quantity": 1
      },
      {
        "OrderID": 1003,
        "ProductID": 6,
        "Quantity": 1
      },
      {
        "OrderID": 1005,
        "ProductID": 9,
        "Quantity": 1
      },
      {
        "OrderID": 1006,
        "ProductID": 11,
        "Quantity": 1
      },
      {
        "OrderID": 1006,
        "ProductID": 12,
        "Quantity": 1
      },
      {
        "OrderID": 1008,
        "ProductID": 15,
        "Quantity": 1
      },
      {
        "OrderID": 1009,
        "ProductID": 18,
        "Quantity": 1
      },
      {
        "OrderID": 1011,
        "ProductID": 21,
        "Quantity": 1
      },
      {
        "OrderID": 1011,
        "ProductID": 22,
        "Quantity": 1
      },
      {
        "OrderID": 1013,
        "ProductID": 25,
        "Quantity": 1
      },
      {
        "OrderID": 1014,
        "ProductID": 28,
        "Quantity": 1
      },
      {
        "OrderID": 1015,
        "ProductID": 29,
        "Quantity": 1
      },
      {
        "OrderID": 1016,
        "ProductID": 32,
        "Quantity": 1
      },
      {
        "OrderID": 1017,
        "ProductID": 33,
        "Quantity": 1
      },
      {
        "OrderID": 1018,
        "ProductID": 36,
        "Quantity": 1
      },
      {
        "OrderID": 1020,
        "ProductID": 39,
        "Quantity": 1
      },
      {
        "OrderID": 1021,
        "ProductID": 42,
        "Quantity": 1
      },
      {
        "OrderID": 1023,
        "ProductID": 45,
        "Quantity": 1
      },
      {
        "OrderID": 1024,
        "ProductID": 47,
        "Quantity": 1
      },
      {
        "OrderID": 1026,
        "ProductID": 3,
        "Quantity": 1
      },
      {
        "OrderID": 1028,
        "ProductID": 9,
        "Quantity": 1
      },
      {
        "OrderID": 1029,
        "ProductID": 13,
        "Quantity": 1
      },
      {
        "OrderID": 1029,
        "ProductID": 15,
        "Quantity": 1
      },
      {
        "OrderID": 1031,
        "ProductID": 21,
        "Quantity": 1
      },
      {
        "OrderID": 1032,
        "ProductID": 27,
        "Quantity": 1
      },
      {
        "OrderID": 1033,
        "ProductID": 29,
        "Quantity": 1
      },
      {
        "OrderID": 1034,
        "ProductID": 35,
        "Quantity": 1
      },
      {
        "OrderID": 1036,
        "ProductID": 41,
        "Quantity": 1
      },
      {
        "OrderID": 1037,
        "ProductID": 45,
        "Quantity": 1
      },
      {
        "OrderID": 1037,
        "ProductID": 47,
        "Quantity": 1
      },
      {
        "OrderID": 1039,
        "ProductID": 4,
        "Quantity": 1
      },
      {
        "OrderID": 1040,
        "ProductID": 10,
        "Quantity": 1
      },
      {
        "OrderID": 1041,
        "ProductID": 12,
        "Quantity": 1
      },
      {
        "OrderID": 1042,
        "ProductID": 18,
        "Quantity": 1
      },
      {
        "OrderID": 1044,
        "ProductID": 24,
        "Quantity": 1
      },
      {
        "OrderID": 1045,
        "ProductID": 30,
        "Quantity": 1
      },
      {
        "OrderID": 1046,
        "ProductID": 32,
        "Quantity": 1
      },
      {
        "OrderID": 1047,
        "ProductID": 38,
        "Quantity": 1
      },
      {
        "OrderID": 1048,
        "ProductID": 40,
        "Quantity": 1
      },
      {
        "OrderID": 1049,
        "ProductID": 46,
        "Quantity": 1
      },
      {
        "OrderID": 1051,
        "ProductID": 2,
        "Quantity": 1
      },
      {
        "OrderID": 1052,
        "ProductID": 6,
        "Quantity": 1
      },
      {
        "OrderID": 1053,
        "ProductID": 10,
        "Quantity": 1
      },
      {
        "OrderID": 1053,
        "ProductID": 12,
        "Quantity": 1
      },
      {
        "OrderID": 1055,
        "ProductID": 18,
        "Quantity": 1
      },
      {
        "OrderID": 1056,
        "ProductID": 24,
        "Quantity": 1
      },
      {
        "OrderID": 1057,
        "ProductID": 28,
        "Quantity": 1
      },
      {
        "OrderID": 1058,
        "ProductID": 30,
        "Quantity": 1
      },
      {
        "OrderID": 1059,
        "ProductID": 36,
        "Quantity": 1
      },
      {
        "OrderID": 1060,
        "ProductID": 38,
        "Quantity": 1
      },
      {
        "OrderID": 1061,
        "ProductID": 44,
        "Quantity": 1
      },
      {
        "OrderID": 1063,
        "ProductID": 50,
        "Quantity": 1
      },
      {
        "OrderID": 1064,
        "ProductID": 5,
        "Quantity": 1
      },
      {
        "OrderID": 1065,
        "ProductID": 7,
        "Quantity": 1
      },
      {
        "OrderID": 1066,
        "ProductID": 13,
        "Quantity": 1
      },
      {
        "OrderID": 1067,
        "ProductID": 15,
        "Quantity": 1
      },
      {
        "OrderID": 1068,
        "ProductID": 21,
        "Quantity": 1
      },
      {
        "OrderID": 1069,
        "ProductID": 23,
        "Quantity": 1
      },
      {
        "OrderID": 1070,
        "ProductID": 29,
        "Quantity": 1
      },
      {
        "OrderID": 1071,
        "ProductID": 31,
        "Quantity": 1
      },
      {
        "OrderID": 1072,
        "ProductID": 37,
        "Quantity": 1
      },
      {
        "OrderID": 1073,
        "ProductID": 39,
        "Quantity": 1
      },
      {
        "OrderID": 1074,
        "ProductID": 45,
        "Quantity": 1
      },
      {
        "OrderID": 1075,
        "ProductID": 47,
        "Quantity": 1
      },
      {
        "OrderID": 1076,
        "ProductID": 5,
        "Quantity": 1
      },
      {
        "OrderID": 1078,
        "ProductID": 14,
        "Quantity": 1
      },
      {
        "OrderID": 1079,
        "ProductID": 20,
        "Quantity": 1
      },
      {
        "OrderID": 1079,
        "ProductID": 23,
        "Quantity": 1
      },
      {
        "OrderID": 1081,
        "ProductID": 32,
        "Quantity": 1
      },
      {
        "OrderID": 1082,
        "ProductID": 41,
        "Quantity": 1
      },
      {
        "OrderID": 1083,
        "ProductID": 44,
        "Quantity": 1
      },
      {
        "OrderID": 1084,
        "ProductID": 1,
        "Quantity": 1
      },
      {
        "OrderID": 1085,
        "ProductID": 4,
        "Quantity": 1
      },
      {
        "OrderID": 1086,
        "ProductID": 13,
        "Quantity": 1
      },
      {
        "OrderID": 1088,
        "ProductID": 22,
        "Quantity": 1
      },
      {
        "OrderID": 1089,
        "ProductID": 31,
        "Quantity": 1
      },
      {
        "OrderID": 1090,
        "ProductID": 34,
        "Quantity": 1
      },
      {
        "OrderID": 1091,
        "ProductID": 43,
        "Quantity": 1
      },
      {
        "OrderID": 1092,
        "ProductID": 46,
        "Quantity": 1
      },
      {
        "OrderID": 1093,
        "ProductID": 6,
        "Quantity": 1
      },
      {
        "OrderID": 1094,
        "ProductID": 9,
        "Quantity": 1
      },
      {
        "OrderID": 1095,
        "ProductID": 18,
        "Quantity": 1
      },
      {
        "OrderID": 1097,
        "ProductID": 27,
        "Quantity": 1
      },
      {
        "OrderID": 1098,
        "ProductID": 36,
        "Quantity": 1
      },
      {
        "OrderID": 1099,
        "ProductID": 39,
        "Quantity": 1
      },
      {
        "OrderID": 1100,
        "ProductID": 48,
        "Quantity": 1
      }
    ],
    "hint": "Use ORDER BY Quantity DESC."
  },
  {
    "id": "q_order_by_hard_1",
    "topic": "ORDER BY",
    "difficulty": "Hard",
    "marks": 30,
    "question": "Select the product name, price, and stock of all products with Stock > 20, sorted by Price descending and Stock ascending.",
    "expectedSQL": "SELECT ProductName, Price, Stock FROM Product WHERE Stock > 20 ORDER BY Price DESC, Stock ASC;",
    "expectedOutput": [
      {
        "ProductName": "Smartphone X1",
        "Price": 799,
        "Stock": 45
      },
      {
        "ProductName": "4K Ultra HD Smart TV",
        "Price": 549.99,
        "Stock": 30
      },
      {
        "ProductName": "Cyclonic Robotic Vacuum",
        "Price": 349.99,
        "Stock": 35
      },
      {
        "ProductName": "Espresso Machine 15-Bar",
        "Price": 199,
        "Stock": 50
      },
      {
        "ProductName": "Smart Sports Watch GPS",
        "Price": 189.99,
        "Stock": 55
      },
      {
        "ProductName": "Waterproof Winter Parka",
        "Price": 159.99,
        "Stock": 40
      },
      {
        "ProductName": "Automatic Bread Maker Machine",
        "Price": 149.99,
        "Stock": 25
      },
      {
        "ProductName": "Noise Cancelling Earbuds",
        "Price": 129.99,
        "Stock": 90
      },
      {
        "ProductName": "Slim-Fit Bomber Jacket",
        "Price": 120.5,
        "Stock": 65
      },
      {
        "ProductName": "Air Purifier HEPA Filter",
        "Price": 119.99,
        "Stock": 40
      },
      {
        "ProductName": "Advanced Organic Chemistry",
        "Price": 95,
        "Stock": 40
      },
      {
        "ProductName": "Premium Blender 1200W",
        "Price": 89.99,
        "Stock": 65
      },
      {
        "ProductName": "Wireless Bluetooth Headphones",
        "Price": 89.99,
        "Stock": 120
      },
      {
        "ProductName": "Leather Casual Loafers",
        "Price": 85,
        "Stock": 70
      },
      {
        "ProductName": "Ultra-Lightweight Running Shoes",
        "Price": 79.99,
        "Stock": 80
      },
      {
        "ProductName": "Mechanical Gaming Keyboard",
        "Price": 79.99,
        "Stock": 85
      },
      {
        "ProductName": "Organic Linen Summer Dress",
        "Price": 55,
        "Stock": 110
      },
      {
        "ProductName": "Data Science with Python Manual",
        "Price": 54.99,
        "Stock": 120
      },
      {
        "ProductName": "Ergonomic Wireless Mouse",
        "Price": 49.99,
        "Stock": 150
      },
      {
        "ProductName": "Denim Slim Fit Jeans",
        "Price": 49.99,
        "Stock": 180
      },
      {
        "ProductName": "Mastering SQL Textbook",
        "Price": 45,
        "Stock": 180
      },
      {
        "ProductName": "Financial Accounting Workbook",
        "Price": 39.99,
        "Stock": 85
      },
      {
        "ProductName": "Non-Stick Ceramic Frying Pan",
        "Price": 39.99,
        "Stock": 95
      },
      {
        "ProductName": "Pro Grip Yoga Mat",
        "Price": 35,
        "Stock": 80
      },
      {
        "ProductName": "Memory Foam Sleep Pillow",
        "Price": 34.99,
        "Stock": 75
      },
      {
        "ProductName": "Stainless Steel Electric Kettle",
        "Price": 29.99,
        "Stock": 115
      },
      {
        "ProductName": "Dual USB-C Wall Charger",
        "Price": 29.99,
        "Stock": 210
      },
      {
        "ProductName": "Anti-Aging Hyaluronic Acid",
        "Price": 29.5,
        "Stock": 90
      },
      {
        "ProductName": "Watercolor Painting Kit",
        "Price": 24.99,
        "Stock": 60
      },
      {
        "ProductName": "Insulated Stainless Water Bottle",
        "Price": 24.99,
        "Stock": 140
      },
      {
        "ProductName": "Mineral Zinc Sunscreen SPF50",
        "Price": 22.5,
        "Stock": 105
      },
      {
        "ProductName": "Ab Roller Fitness Wheel",
        "Price": 19.99,
        "Stock": 95
      },
      {
        "ProductName": "Cotton Crewneck T-Shirt",
        "Price": 19.99,
        "Stock": 300
      },
      {
        "ProductName": "Resistance Bands Set of 5",
        "Price": 18.99,
        "Stock": 250
      },
      {
        "ProductName": "All-Natural Soy Candle Set",
        "Price": 18.5,
        "Stock": 130
      },
      {
        "ProductName": "Hydrating Facial Mask",
        "Price": 18,
        "Stock": 140
      },
      {
        "ProductName": "Coconut Oil Hair Conditioner",
        "Price": 16.99,
        "Stock": 135
      },
      {
        "ProductName": "Pocket Leather Journal",
        "Price": 15.99,
        "Stock": 200
      },
      {
        "ProductName": "Charcoal Detoxifying Face Mask",
        "Price": 15,
        "Stock": 150
      },
      {
        "ProductName": "Yoga Foam Block Set",
        "Price": 14.99,
        "Stock": 110
      },
      {
        "ProductName": "Wool Knit Beanie Hat",
        "Price": 14.99,
        "Stock": 120
      },
      {
        "ProductName": "Tea Tree Face Wash Cleanser",
        "Price": 14.99,
        "Stock": 160
      },
      {
        "ProductName": "High-Speed HDMI 2.1 Cable",
        "Price": 14.99,
        "Stock": 350
      },
      {
        "ProductName": "Classic Hardcover Notebook",
        "Price": 12.99,
        "Stock": 250
      },
      {
        "ProductName": "Herbal Lavender Body Wash",
        "Price": 12.49,
        "Stock": 180
      },
      {
        "ProductName": "Heavy Duty Jump Rope",
        "Price": 11.99,
        "Stock": 175
      },
      {
        "ProductName": "Shea Butter Hand Cream",
        "Price": 9.99,
        "Stock": 220
      },
      {
        "ProductName": "Pocket SQL Cheat-Sheet Notebook",
        "Price": 8.99,
        "Stock": 500
      }
    ],
    "hint": "First filter with WHERE Stock > 20, then apply ORDER BY Price DESC, Stock ASC."
  },
  {
    "id": "q_order_by_hard_2",
    "topic": "ORDER BY",
    "difficulty": "Hard",
    "marks": 30,
    "question": "List all customers who do not live in 'New York', sorted by City alphabetically and then by CustomerName descending.",
    "expectedSQL": "SELECT * FROM Customer WHERE City <> 'New York' ORDER BY City ASC, CustomerName DESC;",
    "expectedOutput": [
      {
        "CustomerID": 25,
        "CustomerName": "Arthur Curry",
        "City": "Amity Cove"
      },
      {
        "CustomerID": 14,
        "CustomerName": "Nancy Wheeler",
        "City": "Atlanta"
      },
      {
        "CustomerID": 9,
        "CustomerName": "Ian Malcolm",
        "City": "Austin"
      },
      {
        "CustomerID": 35,
        "CustomerName": "Scott Summers",
        "City": "Boston"
      },
      {
        "CustomerID": 36,
        "CustomerName": "Jean Grey",
        "City": "Boston"
      },
      {
        "CustomerID": 8,
        "CustomerName": "Hannah Abbott",
        "City": "Boston"
      },
      {
        "CustomerID": 19,
        "CustomerName": "Steve Rogers",
        "City": "Brooklyn"
      },
      {
        "CustomerID": 50,
        "CustomerName": "Ben Grimm",
        "City": "Brooklyn"
      },
      {
        "CustomerID": 40,
        "CustomerName": "Ororo Munroe",
        "City": "Cairo"
      },
      {
        "CustomerID": 44,
        "CustomerName": "Anna Marie",
        "City": "Caldecott"
      },
      {
        "CustomerID": 23,
        "CustomerName": "Barry Allen",
        "City": "Central City"
      },
      {
        "CustomerID": 42,
        "CustomerName": "Kitty Pryde",
        "City": "Chicago"
      },
      {
        "CustomerID": 6,
        "CustomerName": "Fiona Gallagher",
        "City": "Chicago"
      },
      {
        "CustomerID": 5,
        "CustomerName": "Evan Wright",
        "City": "Chicago"
      },
      {
        "CustomerID": 24,
        "CustomerName": "Hal Jordan",
        "City": "Coast City"
      },
      {
        "CustomerID": 12,
        "CustomerName": "Laura Croft",
        "City": "Denver"
      },
      {
        "CustomerID": 46,
        "CustomerName": "Erik Lehnsherr",
        "City": "Dusseldorf"
      },
      {
        "CustomerID": 21,
        "CustomerName": "Bruce Wayne",
        "City": "Gotham"
      },
      {
        "CustomerID": 7,
        "CustomerName": "George Miller",
        "City": "Houston"
      },
      {
        "CustomerID": 17,
        "CustomerName": "Quentin Smith",
        "City": "Los Angeles"
      },
      {
        "CustomerID": 4,
        "CustomerName": "Diana Prince",
        "City": "Los Angeles"
      },
      {
        "CustomerID": 20,
        "CustomerName": "Tony Stark",
        "City": "Malibu"
      },
      {
        "CustomerID": 22,
        "CustomerName": "Clark Kent",
        "City": "Metropolis"
      },
      {
        "CustomerID": 38,
        "CustomerName": "Bobby Drake",
        "City": "Miami"
      },
      {
        "CustomerID": 39,
        "CustomerName": "Kurt Wagner",
        "City": "Munich"
      },
      {
        "CustomerID": 43,
        "CustomerName": "Remy LeBeau",
        "City": "New Orleans"
      },
      {
        "CustomerID": 11,
        "CustomerName": "Kevin Hart",
        "City": "Philadelphia"
      },
      {
        "CustomerID": 37,
        "CustomerName": "Orography Smith",
        "City": "San Francisco"
      },
      {
        "CustomerID": 2,
        "CustomerName": "Bob Johnson",
        "City": "San Francisco"
      },
      {
        "CustomerID": 16,
        "CustomerName": "Pam Beesly",
        "City": "Scranton"
      },
      {
        "CustomerID": 15,
        "CustomerName": "Oscar Martinez",
        "City": "Scranton"
      },
      {
        "CustomerID": 13,
        "CustomerName": "Michael Scott",
        "City": "Scranton"
      },
      {
        "CustomerID": 34,
        "CustomerName": "Logan Howlett",
        "City": "Seattle"
      },
      {
        "CustomerID": 3,
        "CustomerName": "Charlie Brown",
        "City": "Seattle"
      },
      {
        "CustomerID": 41,
        "CustomerName": "Piotr Rasputin",
        "City": "Siberia"
      },
      {
        "CustomerID": 26,
        "CustomerName": "Oliver Queen",
        "City": "Starling City"
      },
      {
        "CustomerID": 45,
        "CustomerName": "Charles Xavier",
        "City": "Westchester"
      }
    ],
    "hint": "Use <> or != to filter out 'New York', then sort by City ASC, CustomerName DESC."
  },
  {
    "id": "q_order_by_hard_3",
    "topic": "ORDER BY",
    "difficulty": "Hard",
    "marks": 30,
    "question": "Select all order details with a Quantity of 2 or more, sorted by OrderID ascending and Quantity descending.",
    "expectedSQL": "SELECT * FROM OrderDetails WHERE Quantity >= 2 ORDER BY OrderID ASC, Quantity DESC;",
    "expectedOutput": [
      {
        "OrderID": 1001,
        "ProductID": 1,
        "Quantity": 2
      },
      {
        "OrderID": 1002,
        "ProductID": 4,
        "Quantity": 2
      },
      {
        "OrderID": 1003,
        "ProductID": 5,
        "Quantity": 3
      },
      {
        "OrderID": 1004,
        "ProductID": 8,
        "Quantity": 5
      },
      {
        "OrderID": 1004,
        "ProductID": 7,
        "Quantity": 2
      },
      {
        "OrderID": 1005,
        "ProductID": 10,
        "Quantity": 4
      },
      {
        "OrderID": 1007,
        "ProductID": 14,
        "Quantity": 3
      },
      {
        "OrderID": 1007,
        "ProductID": 13,
        "Quantity": 2
      },
      {
        "OrderID": 1008,
        "ProductID": 16,
        "Quantity": 10
      },
      {
        "OrderID": 1009,
        "ProductID": 17,
        "Quantity": 2
      },
      {
        "OrderID": 1010,
        "ProductID": 19,
        "Quantity": 4
      },
      {
        "OrderID": 1010,
        "ProductID": 20,
        "Quantity": 2
      },
      {
        "OrderID": 1012,
        "ProductID": 23,
        "Quantity": 3
      },
      {
        "OrderID": 1012,
        "ProductID": 24,
        "Quantity": 2
      },
      {
        "OrderID": 1013,
        "ProductID": 26,
        "Quantity": 5
      },
      {
        "OrderID": 1014,
        "ProductID": 27,
        "Quantity": 2
      },
      {
        "OrderID": 1015,
        "ProductID": 30,
        "Quantity": 3
      },
      {
        "OrderID": 1016,
        "ProductID": 31,
        "Quantity": 2
      },
      {
        "OrderID": 1017,
        "ProductID": 34,
        "Quantity": 4
      },
      {
        "OrderID": 1018,
        "ProductID": 35,
        "Quantity": 2
      },
      {
        "OrderID": 1019,
        "ProductID": 37,
        "Quantity": 5
      },
      {
        "OrderID": 1019,
        "ProductID": 38,
        "Quantity": 2
      },
      {
        "OrderID": 1020,
        "ProductID": 40,
        "Quantity": 3
      },
      {
        "OrderID": 1021,
        "ProductID": 41,
        "Quantity": 2
      },
      {
        "OrderID": 1022,
        "ProductID": 43,
        "Quantity": 4
      },
      {
        "OrderID": 1022,
        "ProductID": 44,
        "Quantity": 2
      },
      {
        "OrderID": 1023,
        "ProductID": 46,
        "Quantity": 2
      },
      {
        "OrderID": 1024,
        "ProductID": 48,
        "Quantity": 3
      },
      {
        "OrderID": 1025,
        "ProductID": 49,
        "Quantity": 5
      },
      {
        "OrderID": 1025,
        "ProductID": 50,
        "Quantity": 2
      },
      {
        "OrderID": 1026,
        "ProductID": 1,
        "Quantity": 3
      },
      {
        "OrderID": 1027,
        "ProductID": 5,
        "Quantity": 2
      },
      {
        "OrderID": 1027,
        "ProductID": 7,
        "Quantity": 2
      },
      {
        "OrderID": 1028,
        "ProductID": 11,
        "Quantity": 4
      },
      {
        "OrderID": 1030,
        "ProductID": 19,
        "Quantity": 3
      },
      {
        "OrderID": 1030,
        "ProductID": 17,
        "Quantity": 2
      },
      {
        "OrderID": 1031,
        "ProductID": 23,
        "Quantity": 5
      },
      {
        "OrderID": 1032,
        "ProductID": 25,
        "Quantity": 2
      },
      {
        "OrderID": 1033,
        "ProductID": 31,
        "Quantity": 3
      },
      {
        "OrderID": 1034,
        "ProductID": 33,
        "Quantity": 2
      },
      {
        "OrderID": 1035,
        "ProductID": 37,
        "Quantity": 4
      },
      {
        "OrderID": 1035,
        "ProductID": 39,
        "Quantity": 2
      },
      {
        "OrderID": 1036,
        "ProductID": 43,
        "Quantity": 2
      },
      {
        "OrderID": 1038,
        "ProductID": 2,
        "Quantity": 3
      },
      {
        "OrderID": 1038,
        "ProductID": 49,
        "Quantity": 2
      },
      {
        "OrderID": 1039,
        "ProductID": 6,
        "Quantity": 5
      },
      {
        "OrderID": 1040,
        "ProductID": 8,
        "Quantity": 2
      },
      {
        "OrderID": 1041,
        "ProductID": 14,
        "Quantity": 3
      },
      {
        "OrderID": 1042,
        "ProductID": 16,
        "Quantity": 6
      },
      {
        "OrderID": 1043,
        "ProductID": 20,
        "Quantity": 2
      },
      {
        "OrderID": 1043,
        "ProductID": 22,
        "Quantity": 2
      },
      {
        "OrderID": 1044,
        "ProductID": 26,
        "Quantity": 4
      },
      {
        "OrderID": 1045,
        "ProductID": 28,
        "Quantity": 3
      },
      {
        "OrderID": 1046,
        "ProductID": 34,
        "Quantity": 5
      },
      {
        "OrderID": 1047,
        "ProductID": 36,
        "Quantity": 2
      },
      {
        "OrderID": 1048,
        "ProductID": 42,
        "Quantity": 3
      },
      {
        "OrderID": 1049,
        "ProductID": 44,
        "Quantity": 2
      },
      {
        "OrderID": 1050,
        "ProductID": 48,
        "Quantity": 4
      },
      {
        "OrderID": 1050,
        "ProductID": 50,
        "Quantity": 2
      },
      {
        "OrderID": 1051,
        "ProductID": 4,
        "Quantity": 3
      },
      {
        "OrderID": 1052,
        "ProductID": 8,
        "Quantity": 2
      },
      {
        "OrderID": 1054,
        "ProductID": 16,
        "Quantity": 5
      },
      {
        "OrderID": 1054,
        "ProductID": 14,
        "Quantity": 3
      },
      {
        "OrderID": 1055,
        "ProductID": 20,
        "Quantity": 2
      },
      {
        "OrderID": 1056,
        "ProductID": 22,
        "Quantity": 2
      },
      {
        "OrderID": 1057,
        "ProductID": 26,
        "Quantity": 4
      },
      {
        "OrderID": 1058,
        "ProductID": 32,
        "Quantity": 3
      },
      {
        "OrderID": 1059,
        "ProductID": 34,
        "Quantity": 2
      },
      {
        "OrderID": 1060,
        "ProductID": 40,
        "Quantity": 2
      },
      {
        "OrderID": 1061,
        "ProductID": 42,
        "Quantity": 3
      },
      {
        "OrderID": 1062,
        "ProductID": 46,
        "Quantity": 2
      },
      {
        "OrderID": 1062,
        "ProductID": 48,
        "Quantity": 2
      },
      {
        "OrderID": 1063,
        "ProductID": 1,
        "Quantity": 4
      },
      {
        "OrderID": 1064,
        "ProductID": 3,
        "Quantity": 2
      },
      {
        "OrderID": 1065,
        "ProductID": 9,
        "Quantity": 3
      },
      {
        "OrderID": 1066,
        "ProductID": 11,
        "Quantity": 2
      },
      {
        "OrderID": 1067,
        "ProductID": 17,
        "Quantity": 2
      },
      {
        "OrderID": 1068,
        "ProductID": 19,
        "Quantity": 5
      },
      {
        "OrderID": 1069,
        "ProductID": 25,
        "Quantity": 3
      },
      {
        "OrderID": 1070,
        "ProductID": 27,
        "Quantity": 2
      },
      {
        "OrderID": 1071,
        "ProductID": 33,
        "Quantity": 4
      },
      {
        "OrderID": 1072,
        "ProductID": 35,
        "Quantity": 2
      },
      {
        "OrderID": 1073,
        "ProductID": 41,
        "Quantity": 3
      },
      {
        "OrderID": 1074,
        "ProductID": 43,
        "Quantity": 2
      },
      {
        "OrderID": 1075,
        "ProductID": 49,
        "Quantity": 2
      },
      {
        "OrderID": 1076,
        "ProductID": 2,
        "Quantity": 3
      },
      {
        "OrderID": 1077,
        "ProductID": 8,
        "Quantity": 2
      },
      {
        "OrderID": 1077,
        "ProductID": 11,
        "Quantity": 2
      },
      {
        "OrderID": 1078,
        "ProductID": 17,
        "Quantity": 4
      },
      {
        "OrderID": 1080,
        "ProductID": 29,
        "Quantity": 3
      },
      {
        "OrderID": 1080,
        "ProductID": 26,
        "Quantity": 2
      },
      {
        "OrderID": 1081,
        "ProductID": 35,
        "Quantity": 5
      },
      {
        "OrderID": 1082,
        "ProductID": 38,
        "Quantity": 2
      },
      {
        "OrderID": 1083,
        "ProductID": 47,
        "Quantity": 3
      },
      {
        "OrderID": 1084,
        "ProductID": 50,
        "Quantity": 2
      },
      {
        "OrderID": 1085,
        "ProductID": 7,
        "Quantity": 4
      },
      {
        "OrderID": 1086,
        "ProductID": 10,
        "Quantity": 2
      },
      {
        "OrderID": 1087,
        "ProductID": 16,
        "Quantity": 5
      },
      {
        "OrderID": 1087,
        "ProductID": 19,
        "Quantity": 2
      },
      {
        "OrderID": 1088,
        "ProductID": 25,
        "Quantity": 3
      },
      {
        "OrderID": 1089,
        "ProductID": 28,
        "Quantity": 2
      },
      {
        "OrderID": 1090,
        "ProductID": 37,
        "Quantity": 4
      },
      {
        "OrderID": 1091,
        "ProductID": 40,
        "Quantity": 2
      },
      {
        "OrderID": 1092,
        "ProductID": 49,
        "Quantity": 3
      },
      {
        "OrderID": 1093,
        "ProductID": 3,
        "Quantity": 2
      },
      {
        "OrderID": 1094,
        "ProductID": 12,
        "Quantity": 2
      },
      {
        "OrderID": 1095,
        "ProductID": 15,
        "Quantity": 3
      },
      {
        "OrderID": 1096,
        "ProductID": 21,
        "Quantity": 2
      },
      {
        "OrderID": 1096,
        "ProductID": 24,
        "Quantity": 2
      },
      {
        "OrderID": 1097,
        "ProductID": 30,
        "Quantity": 4
      },
      {
        "OrderID": 1098,
        "ProductID": 33,
        "Quantity": 3
      },
      {
        "OrderID": 1099,
        "ProductID": 42,
        "Quantity": 5
      },
      {
        "OrderID": 1100,
        "ProductID": 45,
        "Quantity": 2
      }
    ],
    "hint": "Filter with WHERE Quantity >= 2, then apply ORDER BY OrderID ASC, Quantity DESC."
  },
  {
    "id": "q_group_by_easy_1",
    "topic": "GROUP BY",
    "difficulty": "Easy",
    "marks": 15,
    "question": "Count the total number of products in each CategoryID.",
    "expectedSQL": "SELECT CategoryID, COUNT(*) AS TotalProducts FROM Product GROUP BY CategoryID;",
    "expectedOutput": [
      {
        "CategoryID": 1,
        "TotalProducts": 9
      },
      {
        "CategoryID": 2,
        "TotalProducts": 7
      },
      {
        "CategoryID": 3,
        "TotalProducts": 9
      },
      {
        "CategoryID": 4,
        "TotalProducts": 8
      },
      {
        "CategoryID": 5,
        "TotalProducts": 8
      },
      {
        "CategoryID": 6,
        "TotalProducts": 9
      }
    ],
    "hint": "Use COUNT(*) AS TotalProducts and GROUP BY CategoryID."
  },
  {
    "id": "q_group_by_easy_2",
    "topic": "GROUP BY",
    "difficulty": "Easy",
    "marks": 15,
    "question": "Find the maximum price of a product for each SupplierID.",
    "expectedSQL": "SELECT SupplierID, MAX(Price) AS MaxPrice FROM Product GROUP BY SupplierID;",
    "expectedOutput": [
      {
        "SupplierID": 1,
        "MaxPrice": 799
      },
      {
        "SupplierID": 2,
        "MaxPrice": 120.5
      },
      {
        "SupplierID": 3,
        "MaxPrice": 349.99
      },
      {
        "SupplierID": 4,
        "MaxPrice": 95
      },
      {
        "SupplierID": 11,
        "MaxPrice": 24.99
      },
      {
        "SupplierID": 5,
        "MaxPrice": 29.5
      },
      {
        "SupplierID": 6,
        "MaxPrice": 329.99
      },
      {
        "SupplierID": 20,
        "MaxPrice": 189.99
      },
      {
        "SupplierID": 19,
        "MaxPrice": 159.99
      },
      {
        "SupplierID": 10,
        "MaxPrice": 34.99
      }
    ],
    "hint": "Use MAX(Price) AS MaxPrice and GROUP BY SupplierID."
  },
  {
    "id": "q_group_by_easy_3",
    "topic": "GROUP BY",
    "difficulty": "Easy",
    "marks": 15,
    "question": "Count the number of customers in each City.",
    "expectedSQL": "SELECT City, COUNT(*) AS CustomerCount FROM Customer GROUP BY City;",
    "expectedOutput": [
      {
        "City": "New York",
        "CustomerCount": 13
      },
      {
        "City": "San Francisco",
        "CustomerCount": 2
      },
      {
        "City": "Seattle",
        "CustomerCount": 2
      },
      {
        "City": "Los Angeles",
        "CustomerCount": 2
      },
      {
        "City": "Chicago",
        "CustomerCount": 3
      },
      {
        "City": "Houston",
        "CustomerCount": 1
      },
      {
        "City": "Boston",
        "CustomerCount": 3
      },
      {
        "City": "Austin",
        "CustomerCount": 1
      },
      {
        "City": "Philadelphia",
        "CustomerCount": 1
      },
      {
        "City": "Denver",
        "CustomerCount": 1
      },
      {
        "City": "Scranton",
        "CustomerCount": 3
      },
      {
        "City": "Atlanta",
        "CustomerCount": 1
      },
      {
        "City": "Brooklyn",
        "CustomerCount": 2
      },
      {
        "City": "Malibu",
        "CustomerCount": 1
      },
      {
        "City": "Gotham",
        "CustomerCount": 1
      },
      {
        "City": "Metropolis",
        "CustomerCount": 1
      },
      {
        "City": "Central City",
        "CustomerCount": 1
      },
      {
        "City": "Coast City",
        "CustomerCount": 1
      },
      {
        "City": "Amity Cove",
        "CustomerCount": 1
      },
      {
        "City": "Starling City",
        "CustomerCount": 1
      },
      {
        "City": "Miami",
        "CustomerCount": 1
      },
      {
        "City": "Munich",
        "CustomerCount": 1
      },
      {
        "City": "Cairo",
        "CustomerCount": 1
      },
      {
        "City": "Siberia",
        "CustomerCount": 1
      },
      {
        "City": "New Orleans",
        "CustomerCount": 1
      },
      {
        "City": "Caldecott",
        "CustomerCount": 1
      },
      {
        "City": "Westchester",
        "CustomerCount": 1
      },
      {
        "City": "Dusseldorf",
        "CustomerCount": 1
      }
    ],
    "hint": "Use COUNT(*) AS CustomerCount and GROUP BY City."
  },
  {
    "id": "q_group_by_medium_1",
    "topic": "GROUP BY",
    "difficulty": "Medium",
    "marks": 25,
    "question": "Calculate the average price of products in each CategoryID.",
    "expectedSQL": "SELECT CategoryID, AVG(Price) AS AveragePrice FROM Product GROUP BY CategoryID;",
    "expectedOutput": [
      {
        "CategoryID": 1,
        "AveragePrice": 214.88
      },
      {
        "CategoryID": 2,
        "AveragePrice": 72.20857142857143
      },
      {
        "CategoryID": 3,
        "AveragePrice": 114.71444444444445
      },
      {
        "CategoryID": 4,
        "AveragePrice": 37.24250000000001
      },
      {
        "CategoryID": 5,
        "AveragePrice": 17.432499999999997
      },
      {
        "CategoryID": 6,
        "AveragePrice": 83.99111111111112
      }
    ],
    "hint": "Use AVG(Price) AS AveragePrice and GROUP BY CategoryID."
  },
  {
    "id": "q_group_by_medium_2",
    "topic": "GROUP BY",
    "difficulty": "Medium",
    "marks": 25,
    "question": "Find the total stock of products supplied by each SupplierID.",
    "expectedSQL": "SELECT SupplierID, SUM(Stock) AS TotalStock FROM Product GROUP BY SupplierID;",
    "expectedOutput": [
      {
        "SupplierID": 1,
        "TotalStock": 845
      },
      {
        "SupplierID": 2,
        "TotalStock": 845
      },
      {
        "SupplierID": 3,
        "TotalStock": 425
      },
      {
        "SupplierID": 4,
        "TotalStock": 925
      },
      {
        "SupplierID": 11,
        "TotalStock": 510
      },
      {
        "SupplierID": 5,
        "TotalStock": 1180
      },
      {
        "SupplierID": 6,
        "TotalStock": 825
      },
      {
        "SupplierID": 20,
        "TotalStock": 290
      },
      {
        "SupplierID": 19,
        "TotalStock": 180
      },
      {
        "SupplierID": 10,
        "TotalStock": 205
      }
    ],
    "hint": "Use SUM(Stock) AS TotalStock and GROUP BY SupplierID."
  },
  {
    "id": "q_group_by_medium_3",
    "topic": "GROUP BY",
    "difficulty": "Medium",
    "marks": 25,
    "question": "Count the number of orders placed on each OrderDate.",
    "expectedSQL": "SELECT OrderDate, COUNT(*) AS OrderCount FROM Orders GROUP BY OrderDate;",
    "expectedOutput": [
      {
        "OrderDate": "2025-01-01",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-02",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-03",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-04",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-05",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-06",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-07",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-08",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-09",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-10",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-11",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-12",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-13",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-14",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-15",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-16",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-17",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-18",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-19",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-20",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-21",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-22",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-23",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-24",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-25",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-26",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-27",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-28",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-29",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-30",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-01-31",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-01",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-02",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-03",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-04",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-05",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-06",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-07",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-08",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-09",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-10",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-11",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-12",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-13",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-14",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-15",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-16",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-17",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-18",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-19",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-20",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-21",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-22",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-23",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-24",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-25",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-26",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-27",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-02-28",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-01",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-02",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-03",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-04",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-05",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-06",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-07",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-08",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-09",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-10",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-11",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-12",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-13",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-14",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-15",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-16",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-17",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-18",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-19",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-20",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-21",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-22",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-23",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-24",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-25",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-26",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-27",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-28",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-29",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-30",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-03-31",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-01",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-02",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-03",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-04",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-05",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-06",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-07",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-08",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-09",
        "OrderCount": 1
      },
      {
        "OrderDate": "2025-04-10",
        "OrderCount": 1
      }
    ],
    "hint": "Use COUNT(*) AS OrderCount and GROUP BY OrderDate."
  },
  {
    "id": "q_group_by_hard_1",
    "topic": "GROUP BY",
    "difficulty": "Hard",
    "marks": 35,
    "question": "Find the average price and total stock of products for each CategoryID and SupplierID combination.",
    "expectedSQL": "SELECT CategoryID, SupplierID, AVG(Price) AS AvgPrice, SUM(Stock) AS TotalStock FROM Product GROUP BY CategoryID, SupplierID;",
    "expectedOutput": [
      {
        "CategoryID": 1,
        "SupplierID": 1,
        "AvgPrice": 268.9916666666667,
        "TotalStock": 845
      },
      {
        "CategoryID": 2,
        "SupplierID": 2,
        "AvgPrice": 57.57833333333334,
        "TotalStock": 845
      },
      {
        "CategoryID": 3,
        "SupplierID": 3,
        "AvgPrice": 139.84857142857143,
        "TotalStock": 425
      },
      {
        "CategoryID": 4,
        "SupplierID": 4,
        "AvgPrice": 48.794,
        "TotalStock": 925
      },
      {
        "CategoryID": 4,
        "SupplierID": 11,
        "AvgPrice": 17.99,
        "TotalStock": 510
      },
      {
        "CategoryID": 5,
        "SupplierID": 5,
        "AvgPrice": 17.432499999999997,
        "TotalStock": 1180
      },
      {
        "CategoryID": 6,
        "SupplierID": 6,
        "AvgPrice": 91.36625000000001,
        "TotalStock": 825
      },
      {
        "CategoryID": 1,
        "SupplierID": 20,
        "AvgPrice": 106.65666666666668,
        "TotalStock": 290
      },
      {
        "CategoryID": 2,
        "SupplierID": 19,
        "AvgPrice": 159.99,
        "TotalStock": 40
      },
      {
        "CategoryID": 3,
        "SupplierID": 10,
        "AvgPrice": 26.745,
        "TotalStock": 205
      },
      {
        "CategoryID": 6,
        "SupplierID": 19,
        "AvgPrice": 24.99,
        "TotalStock": 140
      }
    ],
    "hint": "Group by both CategoryID and SupplierID."
  },
  {
    "id": "q_group_by_hard_2",
    "topic": "GROUP BY",
    "difficulty": "Hard",
    "marks": 35,
    "question": "Calculate the total quantity ordered for each ProductID from the OrderDetails table.",
    "expectedSQL": "SELECT ProductID, SUM(Quantity) AS TotalQuantity FROM OrderDetails GROUP BY ProductID;",
    "expectedOutput": [
      {
        "ProductID": 1,
        "TotalQuantity": 10
      },
      {
        "ProductID": 2,
        "TotalQuantity": 8
      },
      {
        "ProductID": 3,
        "TotalQuantity": 6
      },
      {
        "ProductID": 4,
        "TotalQuantity": 7
      },
      {
        "ProductID": 5,
        "TotalQuantity": 7
      },
      {
        "ProductID": 6,
        "TotalQuantity": 8
      },
      {
        "ProductID": 7,
        "TotalQuantity": 9
      },
      {
        "ProductID": 8,
        "TotalQuantity": 11
      },
      {
        "ProductID": 9,
        "TotalQuantity": 6
      },
      {
        "ProductID": 10,
        "TotalQuantity": 8
      },
      {
        "ProductID": 11,
        "TotalQuantity": 9
      },
      {
        "ProductID": 12,
        "TotalQuantity": 5
      },
      {
        "ProductID": 13,
        "TotalQuantity": 5
      },
      {
        "ProductID": 14,
        "TotalQuantity": 10
      },
      {
        "ProductID": 15,
        "TotalQuantity": 6
      },
      {
        "ProductID": 16,
        "TotalQuantity": 26
      },
      {
        "ProductID": 17,
        "TotalQuantity": 10
      },
      {
        "ProductID": 18,
        "TotalQuantity": 4
      },
      {
        "ProductID": 19,
        "TotalQuantity": 14
      },
      {
        "ProductID": 20,
        "TotalQuantity": 7
      },
      {
        "ProductID": 21,
        "TotalQuantity": 5
      },
      {
        "ProductID": 22,
        "TotalQuantity": 6
      },
      {
        "ProductID": 23,
        "TotalQuantity": 10
      },
      {
        "ProductID": 24,
        "TotalQuantity": 6
      },
      {
        "ProductID": 25,
        "TotalQuantity": 9
      },
      {
        "ProductID": 26,
        "TotalQuantity": 15
      },
      {
        "ProductID": 27,
        "TotalQuantity": 6
      },
      {
        "ProductID": 28,
        "TotalQuantity": 7
      },
      {
        "ProductID": 29,
        "TotalQuantity": 6
      },
      {
        "ProductID": 30,
        "TotalQuantity": 9
      },
      {
        "ProductID": 31,
        "TotalQuantity": 7
      },
      {
        "ProductID": 32,
        "TotalQuantity": 6
      },
      {
        "ProductID": 33,
        "TotalQuantity": 10
      },
      {
        "ProductID": 34,
        "TotalQuantity": 12
      },
      {
        "ProductID": 35,
        "TotalQuantity": 10
      },
      {
        "ProductID": 36,
        "TotalQuantity": 5
      },
      {
        "ProductID": 37,
        "TotalQuantity": 14
      },
      {
        "ProductID": 38,
        "TotalQuantity": 6
      },
      {
        "ProductID": 39,
        "TotalQuantity": 5
      },
      {
        "ProductID": 40,
        "TotalQuantity": 8
      },
      {
        "ProductID": 41,
        "TotalQuantity": 7
      },
      {
        "ProductID": 42,
        "TotalQuantity": 12
      },
      {
        "ProductID": 43,
        "TotalQuantity": 9
      },
      {
        "ProductID": 44,
        "TotalQuantity": 6
      },
      {
        "ProductID": 45,
        "TotalQuantity": 5
      },
      {
        "ProductID": 46,
        "TotalQuantity": 6
      },
      {
        "ProductID": 47,
        "TotalQuantity": 6
      },
      {
        "ProductID": 48,
        "TotalQuantity": 10
      },
      {
        "ProductID": 49,
        "TotalQuantity": 12
      },
      {
        "ProductID": 50,
        "TotalQuantity": 7
      }
    ],
    "hint": "Use SUM(Quantity) AS TotalQuantity and GROUP BY ProductID."
  },
  {
    "id": "q_group_by_hard_3",
    "topic": "GROUP BY",
    "difficulty": "Hard",
    "marks": 35,
    "question": "For each CustomerID in the Orders table, find the total number of orders placed.",
    "expectedSQL": "SELECT CustomerID, COUNT(*) AS TotalOrders FROM Orders GROUP BY CustomerID;",
    "expectedOutput": [
      {
        "CustomerID": 1,
        "TotalOrders": 2
      },
      {
        "CustomerID": 2,
        "TotalOrders": 2
      },
      {
        "CustomerID": 3,
        "TotalOrders": 2
      },
      {
        "CustomerID": 4,
        "TotalOrders": 2
      },
      {
        "CustomerID": 5,
        "TotalOrders": 2
      },
      {
        "CustomerID": 6,
        "TotalOrders": 2
      },
      {
        "CustomerID": 7,
        "TotalOrders": 2
      },
      {
        "CustomerID": 8,
        "TotalOrders": 2
      },
      {
        "CustomerID": 9,
        "TotalOrders": 2
      },
      {
        "CustomerID": 10,
        "TotalOrders": 2
      },
      {
        "CustomerID": 11,
        "TotalOrders": 2
      },
      {
        "CustomerID": 12,
        "TotalOrders": 2
      },
      {
        "CustomerID": 13,
        "TotalOrders": 2
      },
      {
        "CustomerID": 14,
        "TotalOrders": 2
      },
      {
        "CustomerID": 15,
        "TotalOrders": 2
      },
      {
        "CustomerID": 16,
        "TotalOrders": 2
      },
      {
        "CustomerID": 17,
        "TotalOrders": 2
      },
      {
        "CustomerID": 18,
        "TotalOrders": 2
      },
      {
        "CustomerID": 19,
        "TotalOrders": 2
      },
      {
        "CustomerID": 20,
        "TotalOrders": 2
      },
      {
        "CustomerID": 21,
        "TotalOrders": 2
      },
      {
        "CustomerID": 22,
        "TotalOrders": 2
      },
      {
        "CustomerID": 23,
        "TotalOrders": 2
      },
      {
        "CustomerID": 24,
        "TotalOrders": 2
      },
      {
        "CustomerID": 25,
        "TotalOrders": 2
      },
      {
        "CustomerID": 26,
        "TotalOrders": 2
      },
      {
        "CustomerID": 27,
        "TotalOrders": 2
      },
      {
        "CustomerID": 28,
        "TotalOrders": 2
      },
      {
        "CustomerID": 29,
        "TotalOrders": 2
      },
      {
        "CustomerID": 30,
        "TotalOrders": 2
      },
      {
        "CustomerID": 31,
        "TotalOrders": 2
      },
      {
        "CustomerID": 32,
        "TotalOrders": 2
      },
      {
        "CustomerID": 33,
        "TotalOrders": 2
      },
      {
        "CustomerID": 34,
        "TotalOrders": 2
      },
      {
        "CustomerID": 35,
        "TotalOrders": 2
      },
      {
        "CustomerID": 36,
        "TotalOrders": 2
      },
      {
        "CustomerID": 37,
        "TotalOrders": 2
      },
      {
        "CustomerID": 38,
        "TotalOrders": 2
      },
      {
        "CustomerID": 39,
        "TotalOrders": 2
      },
      {
        "CustomerID": 40,
        "TotalOrders": 2
      },
      {
        "CustomerID": 41,
        "TotalOrders": 2
      },
      {
        "CustomerID": 42,
        "TotalOrders": 2
      },
      {
        "CustomerID": 43,
        "TotalOrders": 2
      },
      {
        "CustomerID": 44,
        "TotalOrders": 2
      },
      {
        "CustomerID": 45,
        "TotalOrders": 2
      },
      {
        "CustomerID": 46,
        "TotalOrders": 2
      },
      {
        "CustomerID": 47,
        "TotalOrders": 2
      },
      {
        "CustomerID": 48,
        "TotalOrders": 2
      },
      {
        "CustomerID": 49,
        "TotalOrders": 2
      },
      {
        "CustomerID": 50,
        "TotalOrders": 2
      }
    ],
    "hint": "Use COUNT(*) AS TotalOrders and GROUP BY CustomerID."
  }
];

// ============================================================================
// SYLLABUS TOPICS DATA (Required for the 9-card Learn SQL page)
// ============================================================================
export const SQL_TOPICS: SQLCardTopic[] = [
  {
    id: 'where',
    title: 'WHERE',
    definition: 'Filters records based on a specified condition, returning only those rows where the condition evaluates to true.',
    syntax: 'SELECT columns FROM table WHERE condition;',
    example: 'SELECT * FROM Product WHERE Price > 100;',
    interviewTips: [
      'Remember that WHERE filters rows before any grouping occurs (unlike HAVING).',
      'WHERE cannot be used with aggregate functions (like SUM, AVG, COUNT) directly.',
      'Understand standard operators such as =, <>, LIKE, BETWEEN, and IN.'
    ]
  },
  {
    id: 'orderby',
    title: 'ORDER BY',
    definition: 'Sorts the result set of a query in either ascending (ASC) or descending (DESC) order based on one or more columns.',
    syntax: 'SELECT columns FROM table ORDER BY column1 [ASC|DESC], column2 [ASC|DESC];',
    example: 'SELECT * FROM Product ORDER BY Price ASC, Stock DESC;',
    interviewTips: [
      'By default, ORDER BY sorts in ascending order if ASC or DESC is not specified.',
      'You can sort by multiple columns; the secondary column is used when primary column values are identical.',
      'You can reference column aliases, index positions, or expressions in the ORDER BY clause.'
    ]
  },
  {
    id: 'groupby',
    title: 'GROUP BY',
    definition: 'Groups rows that have the same values into summary rows, typically used with aggregate functions (COUNT, MAX, MIN, SUM, AVG).',
    syntax: 'SELECT column, aggregate_function(column) FROM table GROUP BY column;',
    example: 'SELECT CategoryID, COUNT(*) AS TotalProducts FROM Product GROUP BY CategoryID;',
    interviewTips: [
      'Every non-aggregated column in your SELECT list MUST be included in your GROUP BY clause.',
      'GROUP BY executes after WHERE filters have been applied.',
      'Grouping by a column that is not selected is syntactically valid in standard SQL but generally avoided for clarity.'
    ]
  },
  {
    id: 'having',
    title: 'HAVING',
    definition: 'Filters groups or aggregate results after the GROUP BY clause has been applied.',
    syntax: 'SELECT column, aggregate_function(column) FROM table GROUP BY column HAVING aggregate_condition;',
    example: 'SELECT CategoryID, AVG(Price) FROM Product GROUP BY CategoryID HAVING AVG(Price) > 50;',
    interviewTips: [
      'HAVING is used to filter aggregated data, whereas WHERE is used to filter individual rows.',
      'You can use both WHERE and HAVING in the same query; WHERE filters first, then GROUP BY groups, and then HAVING filters the groups.',
      'Avoid using HAVING for conditions that could be filtered in WHERE (e.g. non-aggregates) to optimize performance.'
    ]
  },
  {
    id: 'innerjoin',
    title: 'INNER JOIN',
    definition: 'Returns records that have matching values in both tables being joined.',
    syntax: 'SELECT columns FROM table1 INNER JOIN table2 ON table1.column = table2.column;',
    example: 'SELECT Product.ProductName, Category.CategoryName FROM Product INNER JOIN Category ON Product.CategoryID = Category.CategoryID;',
    interviewTips: [
      'INNER JOIN is the default join type if you just specify JOIN.',
      'If the join columns have the same name, use alias prefixes to avoid ambiguity errors.',
      'Make sure to index join columns for optimal query execution plans in large databases.'
    ]
  },
  {
    id: 'leftjoin',
    title: 'LEFT JOIN',
    definition: 'Returns all records from the left table, and the matched records from the right table. If there is no match, NULL values are returned for the right table columns.',
    syntax: 'SELECT columns FROM table1 LEFT JOIN table2 ON table1.column = table2.column;',
    example: 'SELECT Customer.CustomerName, Orders.OrderID FROM Customer LEFT JOIN Orders ON Customer.CustomerID = Orders.CustomerID;',
    interviewTips: [
      'LEFT OUTER JOIN and LEFT JOIN are identical in behavior.',
      'LEFT JOIN is extremely useful for finding records with no matching partner (e.g., finding customers with zero orders where OrderID IS NULL).',
      'Order of tables matters: TableA LEFT JOIN TableB is NOT the same as TableB LEFT JOIN TableA.'
    ]
  },
  {
    id: 'rightjoin',
    title: 'RIGHT JOIN',
    definition: 'Returns all records from the right table, and the matched records from the left table. If there is no match, NULL values are returned for the left table columns.',
    syntax: 'SELECT columns FROM table1 RIGHT JOIN table2 ON table1.column = table2.column;',
    example: 'SELECT Orders.OrderID, Customer.CustomerName FROM Orders RIGHT JOIN Customer ON Orders.CustomerID = Customer.CustomerID;',
    interviewTips: [
      'RIGHT JOIN is the mirror image of LEFT JOIN. Any RIGHT JOIN can be rewritten as a LEFT JOIN by swapping the table order.',
      'Many developers prefer to stick to LEFT JOIN exclusively for readability, as we read left-to-right.',
      'Keep track of potential NULL values returned from the left table when performing subsequent operations.'
    ]
  },
  {
    id: 'subquery',
    title: 'SUBQUERY',
    definition: 'A query nested inside another query (such as SELECT, INSERT, UPDATE, or DELETE), acting as an operand.',
    syntax: 'SELECT columns FROM table WHERE column = (SELECT column FROM table WHERE condition);',
    example: 'SELECT * FROM Product WHERE Price > (SELECT AVG(Price) FROM Product);',
    interviewTips: [
      'Subqueries can return a single value (scalar), a single column (list), or an entire table.',
      'A subquery is always enclosed in parentheses.',
      'Understand the difference between single-row subqueries (=, >, <) and multi-row subqueries (IN, ANY, ALL, EXISTS).'
    ]
  },
  {
    id: 'correlatedsubquery',
    title: 'CORRELATED SUBQUERY',
    definition: 'A subquery that references columns of the outer query, executing once for each row evaluated by the outer query.',
    syntax: 'SELECT columns FROM table_outer WHERE column OPERATOR (SELECT column FROM table_inner WHERE table_inner.col = table_outer.col);',
    example: 'SELECT * FROM Product p1 WHERE Price > (SELECT AVG(Price) FROM Product p2 WHERE p2.CategoryID = p1.CategoryID);',
    interviewTips: [
      'Correlated subqueries are often slower than regular subqueries because they are executed repeatedly, once for each row in the outer query.',
      'Use aliases to explicitly distinguish between outer table columns and inner table columns.',
      'Often, a correlated subquery can be optimized or rewritten using joins or window functions.'
    ]
  }
];

// Re-export an empty array for problem references to keep other components compilable without breaking.
export const QUESTIONS_PROBLEMS = [];
