import React, { useState } from 'react';
import { useTransactions } from '../context/TransactionContext';
import { formatCurrency, formatDate, CATEGORY_COLORS } from '../utils/helpers';
import TransactionForm from './TransactionForm';
import toast from 'react-hot-toast';

const TransactionRow = ({ tx, onEdit, onDelete }) => {
  const isIncome = tx.type === 'income';
  const color = CATEGORY_COLORS[tx.category] || '#6b7280';

  return (
    <div className="flex items-center gap-4 py-3.5 px-4 hover:bg-obsidian-800/50 rounded-lg transition-colors group">
      {/* Category dot */}
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-sm"
        style={{ backgroundColor: `${color}20`, border: `1px solid ${color}40` }}
      >
        <span style={{ color }}>●</span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-obsidian-100 text-sm font-medium truncate">{tx.title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-obsidian-500 text-xs">{tx.category}</span>
          <span className="text-obsidian-700 text-xs">•</span>
          <span className="text-obsidian-500 text-xs">{formatDate(tx.date)}</span>
        </div>
      </div>

      {/* Amount */}
      <div className="text-right flex-shrink-0">
        <p className={`font-mono font-semibold text-sm ${isIncome ? 'text-emerald-400' : 'text-rose-400'}`}>
          {isIncome ? '+' : '-'}{formatCurrency(tx.amount)}
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
        <button
          onClick={() => onEdit(tx)}
          className="text-obsidian-500 hover:text-obsidian-200 p-1.5 rounded-md hover:bg-obsidian-700 transition-all text-xs"
          title="Edit"
        >
          ✎
        </button>
        <button
          onClick={() => onDelete(tx._id)}
          className="text-obsidian-500 hover:text-rose-400 p-1.5 rounded-md hover:bg-rose-500/10 transition-all text-xs"
          title="Delete"
        >
          ×
        </button>
      </div>
    </div>
  );
};

const TransactionList = ({ limit, showHeader = true }) => {
  const { transactions, loading, removeTransaction, fetchTransactions, fetchChartData } = useTransactions();
  const [editTx, setEditTx] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    setDeletingId(id);
    try {
      await removeTransaction(id);
      await Promise.all([fetchTransactions(), fetchChartData()]);
    } catch (err) {
      toast.error('Failed to delete transaction');
    } finally {
      setDeletingId(null);
    }
  };

  const displayed = limit ? transactions.slice(0, limit) : transactions;

  if (loading) {
    return (
      <div className="space-y-3 p-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-14 bg-obsidian-800 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (displayed.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-obsidian-500">
        <span className="text-4xl mb-3">◌</span>
        <p className="text-sm">No transactions found</p>
        <p className="text-xs mt-1 text-obsidian-600">Add your first transaction to get started</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-0.5">
        {displayed.map((tx) => (
          <TransactionRow
            key={tx._id}
            tx={tx}
            onEdit={setEditTx}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {editTx && (
        <TransactionForm
          transaction={editTx}
          onClose={() => setEditTx(null)}
          onSuccess={() => setEditTx(null)}
        />
      )}
    </>
  );
};

export default TransactionList;
