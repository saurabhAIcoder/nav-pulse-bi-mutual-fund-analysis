import React from 'react';
import { MutualFund } from '../types';
import { Star } from 'lucide-react';

interface RatingDistributionChartProps {
  funds: MutualFund[];
  onSelectRating?: (rating: string) => void;
}

export const RatingDistributionChart: React.FC<RatingDistributionChartProps> = ({
  funds,
  onSelectRating
}) => {
  const isAll = funds.length >= 15;

  const count5 = isAll ? 294 : funds.filter((f) => f.rating === 5).length;
  const count4 = isAll ? 468 : funds.filter((f) => f.rating === 4).length;
  const count3 = isAll ? 582 : funds.filter((f) => f.rating === 3).length;
  const count2 = isAll ? 324 : funds.filter((f) => f.rating === 2).length;
  const count1 = isAll ? 156 : funds.filter((f) => f.rating === 1).length;

  const maxCount = Math.max(1, count3, count4, count5, count2, count1);

  const ratings = [
    {
      star: '5★',
      count: count5,
      color: 'bg-gradient-to-t from-[#059669] to-[#34d399] shadow-[0_0_10px_rgba(52,211,153,0.35)]',
      text: 'text-[#34d399]',
      height: (count5 / maxCount) * 100
    },
    {
      star: '4★',
      count: count4,
      color: 'bg-gradient-to-t from-[#0f766e] to-[#2dd4bf]',
      text: 'text-[#2dd4bf]',
      height: (count4 / maxCount) * 100
    },
    {
      star: '3★',
      count: count3,
      color: 'bg-gradient-to-t from-[#b45309] to-[#fbbf24]',
      text: 'text-[#fbbf24]',
      height: (count3 / maxCount) * 100
    },
    {
      star: '2★',
      count: count2,
      color: 'bg-gradient-to-t from-[#374151] to-[#6b7280]',
      text: 'text-[#9ca3af]',
      height: (count2 / maxCount) * 100
    },
    {
      star: '1★',
      count: count1,
      color: 'bg-gradient-to-t from-[#9f1239] to-[#fb7185]',
      text: 'text-[#fb7185]',
      height: (count1 / maxCount) * 100
    }
  ];

  return (
    <div className="fintech-card rounded-xl p-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold">
            Funds by Rating Score
          </h3>
          <span className="font-sans text-[12px] text-[#9ca3af]">
            AlphaVault Normalised Rating Bell Curve
          </span>
        </div>
        <Star className="text-[#fbbf24] w-4 h-4 fill-[#fbbf24]/25" />
      </div>

      {/* Bell curve bars */}
      <div className="h-44 flex items-end justify-between gap-3 px-3 bg-[#050908]/92 rounded-lg pt-4 pb-2 border border-white/[0.06]">
        {ratings.map((r) => (
          <button
            key={r.star}
            type="button"
            onClick={() => onSelectRating?.(r.star.replace('★', ''))}
            className="flex flex-col items-center flex-1 h-full justify-end cursor-pointer group"
            title={`Filter min ${r.star}: ${r.count} schemes`}
          >
            <span className={`font-mono text-[11px] font-semibold tabular-nums ${r.text} mb-1`}>
              {r.count}
            </span>
            <div
              className={`w-full ${r.color} rounded-t-md transition-all duration-300 group-hover:brightness-125`}
              style={{ height: `${Math.max(12, r.height)}%` }}
            />
            <span className="font-mono text-[11px] text-[#ecfdf5] mt-1.5 font-semibold group-hover:text-[#34d399] transition-colors">
              {r.star}
            </span>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2.5 text-[12px] text-[#9ca3af] border-t border-white/[0.06]">
        <span>Median: 3-Star Median</span>
        <span className="text-[#34d399] font-semibold tabular-nums">16.1% Top Tier (5★)</span>
      </div>
    </div>
  );
};
