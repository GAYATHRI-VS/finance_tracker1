import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTransactions } from '../context/TransactionContext';
import StatCard from '../components/StatCard';
import SpendingChart from '../components/SpendingChart';
import TransactionList from '../components/TransactionList';
import TransactionForm from '../components/TransactionForm';

const DashboardPage = () => {
  const { user } = useAuth();
  const { fetchTransactions, summary, transactions } = useTransactions();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchTransactions({ limit: 10 });
  }, [fetchTransactions]);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const savingsRate = summary.totalIncome > 0
    ? (((summary.totalIncome - summary.totalExpenses) / summary.totalIncome) * 100).toFixed(1)
    : 0;

  return (
    <div className="max-w-6xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-obsidian-500 text-sm mb-1">{greeting()},</p>
          <h1 className="font-display text-3xl font-bold text-obsidian-50">{user?.name?.split(' ')[0]} 👋</h1>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2">
          <span className="text-lg leading-none">+</span>
          <span>Add Transaction</span>
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard
          label="Total Balance"
          amount={summary.balance}
          icon="◈"
          variant="balance"
          subtitle={`Savings rate: ${savingsRate}%`}
        />
        <StatCard
          label="Total Income"
          amount={summary.totalIncome}
          icon="↑"
          variant="income"
          subtitle="All time earnings"
        />
        <StatCard
          label="Total Expenses"
          amount={summary.totalExpenses}
          icon="↓"
          variant="expense"
          subtitle="All time spending"
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Transactions */}
        <div className="lg:col-span-2 bg-obsidian-900 border border-obsidian-800 rounded-xl">
          <div className="flex items-center justify-between p-5 border-b border-obsidian-800">
            <h2 className="font-display font-semibold text-obsidian-100">Recent Transactions</h2>
            <Link to="/transactions" className="text-emerald-400 hover:text-emerald-300 text-xs font-medium transition-colors">
              View all →
            </Link>
          </div>
          <div className="p-2">
            <TransactionList limit={8} />
          </div>
        </div>

        {/* Chart */}
        <div className="space-y-4">
          <SpendingChart />

          {/* Quick stats */}
          <div className="bg-obsidian-900 border border-obsidian-800 rounded-xl p-5">
            <h3 className="font-display text-obsidian-100 font-semibold mb-4 text-sm">Overview</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-obsidian-400">Transactions</span>
                <span className="text-obsidian-100 font-mono">{transactions.length}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-obsidian-400">Balance status</span>
                <span className={`font-medium text-xs px-2 py-0.5 rounded-full ${
                  summary.balance >= 0
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-rose-500/10 text-rose-400'
                }`}>
                  {summary.balance >= 0 ? 'Positive' : 'Negative'}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-obsidian-400">Savings rate</span>
                <span className={`font-mono font-semibold ${
                  Number(savingsRate) >= 20 ? 'text-emerald-400' : Number(savingsRate) >= 0 ? 'text-amber-400' : 'text-rose-400'
                }`}>
                  {savingsRate}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showForm && <TransactionForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default DashboardPage;
