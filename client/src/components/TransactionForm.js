import React, { useState, useEffect } from 'react';
import { useTransactions } from '../context/TransactionContext';
import { CATEGORIES, INCOME_CATEGORIES, formatDateInput } from '../utils/helpers';
import toast from 'react-hot-toast';

const TransactionForm = ({ transaction, onClose, onSuccess }) => {
  const { addTransaction, editTransaction, fetchTransactions, fetchChartData } = useTransactions();
  const isEdit = !!transaction;

  const [form, setForm] = useState({
    title: '',
    amount: '',
    type: 'expense',
    category: 'Food & Dining',
    date: formatDateInput(new Date()),
    notes: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (transaction) {
      setForm({
        title: transaction.title || '',
        amount: transaction.amount?.toString() || '',
        type: transaction.type || 'expense',
        category: transaction.category || 'Food & Dining',
        date: formatDateInput(transaction.date || new Date()),
        notes: transaction.notes || '',
      });
    }
  }, [transaction]);

  // Auto-select category type based on type
  useEffect(() => {
    if (form.type === 'income' && !INCOME_CATEGORIES.includes(form.category)) {
      setForm((f) => ({ ...f, category: 'Salary' }));
    } else if (form.type === 'expense' && INCOME_CATEGORIES.includes(form.category)) {
      setForm((f) => ({ ...f, category: 'Food & Dining' }));
    }
  }, [form.type]); // eslint-disable-line

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.amount || !form.category || !form.date) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (isNaN(parseFloat(form.amount)) || parseFloat(form.amount) <= 0) {
      toast.error('Amount must be a positive number');
      return;
    }

    setLoading(true);
    try {
      const payload = { ...form, amount: parseFloat(form.amount) };
      if (isEdit) {
        await editTransaction(transaction._id, payload);
      } else {
        await addTransaction(payload);
      }
      await Promise.all([fetchTransactions(), fetchChartData()]);
      onSuccess?.();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const availableCategories = form.type === 'income' ? INCOME_CATEGORIES : CATEGORIES.filter(c => !INCOME_CATEGORIES.includes(c));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-obsidian-900 border border-obsidian-700 rounded-2xl w-full max-w-md shadow-2xl animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-obsidian-800">
          <h2 className="font-display font-semibold text-obsidian-50 text-lg">
            {isEdit ? 'Edit Transaction' : 'New Transaction'}
          </h2>
          <button
            onClick={onClose}
            className="text-obsidian-500 hover:text-obsidian-200 text-xl transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-obsidian-800"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Type toggle */}
          <div className="flex gap-2 p-1 bg-obsidian-950 rounded-lg">
            {['expense', 'income'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setForm((f) => ({ ...f, type: t }))}
                className={`flex-1 py-2 rounded-md text-sm font-medium transition-all duration-200 capitalize ${
                  form.type === t
                    ? t === 'income'
                      ? 'bg-emerald-500 text-obsidian-950'
                      : 'bg-rose-500 text-white'
                    : 'text-obsidian-400 hover:text-obsidian-200'
                }`}
              >
                {t === 'income' ? '↑ Income' : '↓ Expense'}
              </button>
            ))}
          </div>

          {/* Title */}
          <div>
            <label className="block text-obsidian-400 text-xs mb-1.5">Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g. Netflix subscription"
              maxLength={100}
            />
          </div>

          {/* Amount + Category */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-obsidian-400 text-xs mb-1.5">Amount *</label>
              <input
                name="amount"
                type="number"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={handleChange}
                className="input-field"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-obsidian-400 text-xs mb-1.5">Category *</label>
              <select name="category" value={form.category} onChange={handleChange} className="input-field">
                {availableCategories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Date */}
          <div>
            <label className="block text-obsidian-400 text-xs mb-1.5">Date *</label>
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-obsidian-400 text-xs mb-1.5">Notes (optional)</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              className="input-field resize-none"
              rows={2}
              placeholder="Additional details..."
              maxLength={300}
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? 'Saving...' : isEdit ? 'Update' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;
