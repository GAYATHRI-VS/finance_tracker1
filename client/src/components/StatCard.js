import React from 'react';
import { formatCurrency } from '../utils/helpers';

const StatCard = ({ label, amount, icon, variant = 'default', subtitle }) => {
  const variants = {
    default: {
      bg: 'bg-obsidian-900',
      border: 'border-obsidian-800',
      iconBg: 'bg-obsidian-800',
      iconColor: 'text-obsidian-300',
      amountColor: 'text-obsidian-50',
    },
    income: {
      bg: 'bg-obsidian-900',
      border: 'border-emerald-500/20',
      iconBg: 'bg-emerald-500/10',
      iconColor: 'text-emerald-400',
      amountColor: 'text-emerald-400',
    },
    expense: {
      bg: 'bg-obsidian-900',
      border: 'border-rose-500/20',
      iconBg: 'bg-rose-500/10',
      iconColor: 'text-rose-400',
      amountColor: 'text-rose-400',
    },
    balance: {
      bg: 'bg-gradient-to-br from-obsidian-900 to-obsidian-800',
      border: 'border-emerald-500/30',
      iconBg: 'bg-emerald-500/20',
      iconColor: 'text-emerald-400',
      amountColor: 'text-obsidian-50',
    },
  };

  const v = variants[variant];

  return (
    <div className={`${v.bg} border ${v.border} rounded-xl p-5 card-hover animate-fade-in`}>
      <div className="flex items-start justify-between mb-4">
        <p className="text-obsidian-400 text-sm font-medium">{label}</p>
        <div className={`${v.iconBg} w-9 h-9 rounded-lg flex items-center justify-center`}>
          <span className={`${v.iconColor} text-lg`}>{icon}</span>
        </div>
      </div>
      <p className={`font-display text-2xl font-bold ${v.amountColor} mb-1`}>
        {formatCurrency(amount || 0)}
      </p>
      {subtitle && <p className="text-obsidian-500 text-xs">{subtitle}</p>}
    </div>
  );
};

export default StatCard;
