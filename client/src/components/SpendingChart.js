import React, { useEffect } from 'react';
import { Pie, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useTransactions } from '../context/TransactionContext';
import { CATEGORY_COLORS, formatCurrency } from '../utils/helpers';

ChartJS.register(ArcElement, Tooltip, Legend);

const SpendingChart = () => {
  const { chartData, fetchChartData } = useTransactions();

  useEffect(() => {
    fetchChartData();
  }, [fetchChartData]);

  if (!chartData || chartData.length === 0) {
    return (
      <div className="bg-obsidian-900 border border-obsidian-800 rounded-xl p-6">
        <h3 className="font-display text-obsidian-100 font-semibold mb-4">Spending Breakdown</h3>
        <div className="flex flex-col items-center justify-center h-48 text-obsidian-500">
          <span className="text-4xl mb-3">◎</span>
          <p className="text-sm">No expense data yet</p>
        </div>
      </div>
    );
  }

  const total = chartData.reduce((sum, item) => sum + item.total, 0);

  const data = {
    labels: chartData.map((item) => item._id),
    datasets: [
      {
        data: chartData.map((item) => item.total),
        backgroundColor: chartData.map((item) => CATEGORY_COLORS[item._id] || '#6b7280'),
        borderColor: '#161e2d',
        borderWidth: 3,
        hoverBorderWidth: 4,
        hoverOffset: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#161e2d',
        borderColor: '#252f3f',
        borderWidth: 1,
        titleColor: '#e8eaee',
        bodyColor: '#9aa3b4',
        padding: 12,
        callbacks: {
          label: (ctx) => {
            const pct = ((ctx.raw / total) * 100).toFixed(1);
            return ` ${formatCurrency(ctx.raw)} (${pct}%)`;
          },
        },
      },
    },
    cutout: '60%',
  };

  return (
    <div className="bg-obsidian-900 border border-obsidian-800 rounded-xl p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-display text-obsidian-100 font-semibold">Spending Breakdown</h3>
        <span className="text-obsidian-500 text-xs">{chartData.length} categories</span>
      </div>

      {/* Chart */}
      <div className="relative h-52 mb-6">
        <Doughnut data={data} options={options} />
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p className="text-obsidian-500 text-xs mb-1">Total</p>
          <p className="font-display font-bold text-obsidian-100 text-lg">{formatCurrency(total)}</p>
        </div>
      </div>

      {/* Legend */}
      <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
        {chartData.map((item) => {
          const pct = ((item.total / total) * 100).toFixed(1);
          const color = CATEGORY_COLORS[item._id] || '#6b7280';
          return (
            <div key={item._id} className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: color }}
                />
                <span className="text-obsidian-300 text-xs truncate">{item._id}</span>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0 ml-2">
                <span className="text-obsidian-500 text-xs">{pct}%</span>
                <span className="text-obsidian-100 text-xs font-mono">{formatCurrency(item.total)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SpendingChart;
