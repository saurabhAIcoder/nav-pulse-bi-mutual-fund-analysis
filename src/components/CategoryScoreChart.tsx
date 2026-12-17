import React from 'react';
import { MutualFund } from '../types';
import { Sliders } from 'lucide-react';

interface CategoryScoreChartProps {
  funds: MutualFund[];
  onSelectCategory?: (category: string) => void;
}

export const CategoryScoreChart: React.FC<CategoryScoreChartProps> = ({
  funds,
  onSelectCategory
}) => {
  const categories = [
    {
      name: 'Equity Schemes',
      key: 'Equity',
      score: 93.4,
      color: 'bg-gradient-to-r from-[#10b981] to-[#34d399] shadow-[0_0_8px_rgba(52,211,153,0.35)]',
      text: 'text-[#34d399]'
    },
    {
      name: 'Hybrid Schemes',
      key: 'Hybrid',
      score: 93.0,
      color: 'bg-gradient-to-r from-[#14b8a6] to-[#2dd4bf]',
      text: 'text-[#2dd4bf]'
    },
    {
      name: 'Solution Oriented',
      key: 'Solution Oriented',
      score: 88.0,
      color: 'bg-gradient-to-r from-[#d97706] to-[#fbbf24]',
      text: 'text-[#fbbf24]'
    },
    {
      name: 'Debt & Fixed Income',
      key: 'Debt',
      score: 87.0,
      color: 'bg-gradient-to-r from-[#047857] to-[#6ee7b7]',
      text: 'text-[#6ee7b7]'
    }
  ];

  const data = categories.map((cat) => {
    const catFunds = funds.filter((f) => f.category === cat.key);
    if (catFunds.length === 0) return cat;
    const avg = +(catFunds.reduce((a, b) => a + b.fund_score, 0) / catFunds.length).toFixed(1);
    return {
      ...cat,
      score: avg
    };
  });

  return (
    <div className="fintech-card rounded-xl p-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold">
            Fund Score by Category
          </h3>
          <span className="font-sans text-[12px] text-[#9ca3af]">
            Weighted Composite Index (0 - 100 Scale)
          </span>
        </div>
        <Sliders className="text-[#34d399] w-4 h-4" />
      </div>

      {/* Progress Bars */}
      <div className="h-44 bg-[#050908]/92 rounded-lg p-3 flex flex-col justify-around border border-white/[0.06]">
        {data.map((cat) => (
          <button
            key={cat.name}
            type="button"
            onClick={() => onSelectCategory?.(cat.key)}
            className="cursor-pointer group text-left w-full"
            title={`Filter by ${cat.name}`}
          >
            <div className="flex items-center justify-between text-[12px] mb-1">
              <span className="text-[#ecfdf5] group-hover:text-[#34d399] transition-colors">
                {cat.name}
              </span>
              <span className={`font-mono text-[11px] font-bold tabular-nums ${cat.text}`}>
                {cat.score} / 100
              </span>
            </div>
            <div className="w-full bg-[#101b17] h-2.5 rounded-full overflow-hidden border border-white/[0.07]">
              <div
                className={`${cat.color} h-full rounded-full transition-all duration-300`}
                style={{ width: `${cat.score}%` }}
              />
            </div>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2.5 text-[12px] text-[#9ca3af] border-t border-white/[0.06]">
        <span>Target Quality: &gt; 80.0</span>
        <span className="text-[#34d399] font-semibold">Equity Leading</span>
      </div>
    </div>
  );
};
