import React, { createContext, useContext, useState, useCallback } from 'react';
import { transactionAPI } from '../utils/api';
import toast from 'react-hot-toast';

const TransactionContext = createContext(null);

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ totalIncome: 0, totalExpenses: 0, balance: 0 });
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });

  const fetchTransactions = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await transactionAPI.getAll(params);
      setTransactions(data.transactions);
      setSummary(data.summary);
      setPagination(data.pagination);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to load transactions');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchChartData = useCallback(async (params = {}) => {
    try {
      const { data } = await transactionAPI.getChartData(params);
      setChartData(data.breakdown);
    } catch (err) {
      console.error('Chart data error:', err);
    }
  }, []);

  const addTransaction = useCallback(async (txData) => {
    const { data } = await transactionAPI.create(txData);
    toast.success('Transaction added!');
    return data.transaction;
  }, []);

  const editTransaction = useCallback(async (id, txData) => {
    const { data } = await transactionAPI.update(id, txData);
    toast.success('Transaction updated!');
    return data.transaction;
  }, []);

  const removeTransaction = useCallback(async (id) => {
    await transactionAPI.delete(id);
    toast.success('Transaction deleted');
  }, []);

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        summary,
        chartData,
        loading,
        pagination,
        fetchTransactions,
        fetchChartData,
        addTransaction,
        editTransaction,
        removeTransaction,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};

export const useTransactions = () => {
  const ctx = useContext(TransactionContext);
  if (!ctx) throw new Error('useTransactions must be used within TransactionProvider');
  return ctx;
};
