export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const formatDateInput = (dateStr) => {
  return new Date(dateStr).toISOString().split('T')[0];
};

export const CATEGORIES = [
  'Housing',
  'Food & Dining',
  'Transportation',
  'Healthcare',
  'Entertainment',
  'Shopping',
  'Education',
  'Savings',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

export const CATEGORY_COLORS = {
  Housing: '#6366f1',
  'Food & Dining': '#f59e0b',
  Transportation: '#3b82f6',
  Healthcare: '#ef4444',
  Entertainment: '#a855f7',
  Shopping: '#ec4899',
  Education: '#14b8a6',
  Savings: '#10b981',
  Salary: '#22c55e',
  Freelance: '#84cc16',
  Investment: '#06b6d4',
  Other: '#6b7280',
};

export const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment'];
export const EXPENSE_CATEGORIES = CATEGORIES.filter((c) => !INCOME_CATEGORIES.includes(c));
