// Dummy data for Finance Dashboard

export const overviewData = {
  totalBalance: 45280.5,
  monthlyIncome: 8500.0,
  monthlyExpenses: 5320.75,
  savingsRate: 37.4, // percentage
};

export const expensesByCategory = {
  labels: [
    "Food & Dining",
    "Rent",
    "Transportation",
    "Entertainment",
    "Utilities",
    "Shopping",
    "Healthcare",
    "Others",
  ],
  data: [850, 1500, 420, 380, 280, 650, 180, 60],
  colors: [
    "#FF6B6B", // Food - Red
    "#4ECDC4", // Rent - Teal
    "#45B7D1", // Transportation - Blue
    "#FFA07A", // Entertainment - Light Salmon
    "#98D8C8", // Utilities - Mint
    "#F7DC6F", // Shopping - Yellow
    "#BB8FCE", // Healthcare - Purple
    "#95A5A6", // Others - Gray
  ],
};

export const cashFlowData = {
  labels: [
    "Aug 2025",
    "Sep 2025",
    "Oct 2025",
    "Nov 2025",
    "Dec 2025",
    "Jan 2026",
  ],
  income: [8200, 8500, 8300, 8700, 8500, 8500],
  expenses: [5100, 5400, 5200, 5600, 5320, 5320],
};

export const incomeVsExpenseData = {
  labels: ["Aug", "Sep", "Oct", "Nov", "Dec", "Jan"],
  income: [8200, 8500, 8300, 8700, 8500, 8500],
  expenses: [5100, 5400, 5200, 5600, 5320, 5320],
};

export const transactions = [
  {
    id: 1,
    date: "2026-01-12",
    description: "Salary Deposit",
    category: "Income",
    amount: 8500.0,
    type: "income",
  },
  {
    id: 2,
    date: "2026-01-11",
    description: "Grocery Shopping",
    category: "Food & Dining",
    amount: -125.5,
    type: "expense",
  },
  {
    id: 3,
    date: "2026-01-10",
    description: "Netflix Subscription",
    category: "Entertainment",
    amount: -15.99,
    type: "expense",
  },
  {
    id: 4,
    date: "2026-01-09",
    description: "Uber Ride",
    category: "Transportation",
    amount: -18.5,
    type: "expense",
  },
  {
    id: 5,
    date: "2026-01-08",
    description: "Freelance Project",
    category: "Income",
    amount: 450.0,
    type: "income",
  },
  {
    id: 6,
    date: "2026-01-07",
    description: "Restaurant Dinner",
    category: "Food & Dining",
    amount: -68.75,
    type: "expense",
  },
  {
    id: 7,
    date: "2026-01-06",
    description: "Electricity Bill",
    category: "Utilities",
    amount: -85.0,
    type: "expense",
  },
  {
    id: 8,
    date: "2026-01-05",
    description: "Online Shopping",
    category: "Shopping",
    amount: -156.99,
    type: "expense",
  },
  {
    id: 9,
    date: "2026-01-04",
    description: "Gym Membership",
    category: "Healthcare",
    amount: -45.0,
    type: "expense",
  },
  {
    id: 10,
    date: "2026-01-03",
    description: "Coffee Shop",
    category: "Food & Dining",
    amount: -12.5,
    type: "expense",
  },
  {
    id: 11,
    date: "2026-01-02",
    description: "Gas Station",
    category: "Transportation",
    amount: -55.0,
    type: "expense",
  },
  {
    id: 12,
    date: "2026-01-01",
    description: "Rent Payment",
    category: "Rent",
    amount: -1500.0,
    type: "expense",
  },
];

export const budgetData = [
  { category: "Food & Dining", budget: 1000, spent: 850, color: "#FF6B6B" },
  { category: "Rent", budget: 1500, spent: 1500, color: "#4ECDC4" },
  { category: "Transportation", budget: 500, spent: 420, color: "#45B7D1" },
  { category: "Entertainment", budget: 300, spent: 380, color: "#FFA07A" },
  { category: "Utilities", budget: 350, spent: 280, color: "#98D8C8" },
  { category: "Shopping", budget: 600, spent: 650, color: "#F7DC6F" },
  { category: "Healthcare", budget: 200, spent: 180, color: "#BB8FCE" },
];

export const alerts = [
  {
    id: 1,
    type: "warning",
    title: "Budget Exceeded",
    message: "You have exceeded your Entertainment budget by $80 this month.",
    icon: "alert-triangle",
  },
  {
    id: 2,
    type: "info",
    title: "Upcoming Bill",
    message: "Internet bill of $65 is due on January 15, 2026.",
    icon: "bell",
  },
  {
    id: 3,
    type: "warning",
    title: "Budget Alert",
    message: "Shopping expenses are at 108% of your monthly budget.",
    icon: "alert-circle",
  },
  {
    id: 4,
    type: "info",
    title: "Upcoming Bill",
    message: "Credit card payment of $850 is due on January 20, 2026.",
    icon: "calendar",
  },
];

export const categories = [
  "All",
  "Income",
  "Food & Dining",
  "Rent",
  "Transportation",
  "Entertainment",
  "Utilities",
  "Shopping",
  "Healthcare",
  "Others",
];
