import React, { useEffect, useState, useCallback } from 'react';
import { useTransactions } from '../context/TransactionContext';
import TransactionList from '../components/TransactionList';
import TransactionForm from '../components/TransactionForm';
import { CATEGORIES } from '../utils/helpers';

const TransactionsPage = () => {
  const { fetchTransactions, summary, pagination, loading } = useTransactions();
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({ type: '', category: '', search: '' });

  const load = useCallback(() => {
    const params = {};
    if (filters.type) params.type = filters.type;
    if (filters.category) params.category = filters.category;
    fetchTransactions(params);
  }, [filters, fetchTransactions]);

  useEffect(() => {
    load();
  }, [load]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((f) => ({ ...f, [name]: value }));
  };

  const clearFilters = () => setFilters({ type: '', category: '', search: '' });
  const hasFilters = filters.type || filters.category;

  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-obsidian-50">Transactions</h1>
          <p className="text-obsidian-500 text-sm mt-1">
            {pagination.total} total records
          </p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <span className="text-lg leading-none">+</span>
          <span>Add Transaction</span>
        </button>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { label: 'Balance', value: summary.balance, color: summary.balance >= 0 ? 'text-emerald-400' : 'text-rose-400' },
          { label: 'Income', value: summary.totalIncome, color: 'text-emerald-400' },
          { label: 'Expenses', value: summary.totalExpenses, color: 'text-rose-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-obsidian-900 border border-obsidian-800 rounded-lg p-3 text-center">
            <p className="text-obsidian-500 text-xs mb-1">{label}</p>
            <p className={`font-mono font-semibold text-sm ${color}`}>
              ${value?.toFixed(2) || '0.00'}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-obsidian-900 border border-obsidian-800 rounded-xl mb-4">
        <div className="flex flex-wrap items-center gap-3 p-4">
          {/* Type filter */}
          <select
            name="type"
            value={filters.type}
            onChange={handleFilterChange}
            className="input-field w-auto"
          >
            <option value="">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Category filter */}
          <select
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            className="input-field w-auto"
          >
            <option value="">All categories</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>

          {/* Clear */}
          {hasFilters && (
            <button onClick={clearFilters} className="btn-secondary text-xs px-3 py-2">
              Clear filters
            </button>
          )}

          {/* Active filter indicators */}
          <div className="flex gap-2 ml-auto">
            {filters.type && (
              <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded-full">
                {filters.type}
              </span>
            )}
            {filters.category && (
              <span className="text-xs bg-obsidian-700 text-obsidian-300 border border-obsidian-600 px-2 py-1 rounded-full">
                {filters.category}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Transaction list */}
      <div className="bg-obsidian-900 border border-obsidian-800 rounded-xl">
        <div className="p-2">
          <TransactionList />
        </div>
      </div>

      {showForm && <TransactionForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default TransactionsPage;
