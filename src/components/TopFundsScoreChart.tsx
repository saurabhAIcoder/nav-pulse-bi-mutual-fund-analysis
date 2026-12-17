import React from 'react';
import { MutualFund } from '../types';
import { Award } from 'lucide-react';

interface TopFundsScoreChartProps {
  funds: MutualFund[];
  onSelectFund: (fund: MutualFund) => void;
}

export const TopFundsScoreChart: React.FC<TopFundsScoreChartProps> = ({
  funds,
  onSelectFund
}) => {
  const topFunds = [...funds]
    .sort((a, b) => b.fund_score - a.fund_score)
    .slice(0, 10);

  const getBarStyle = (score: number) => {
    if (score >= 95) {
      return {
        bar: 'bg-gradient-to-r from-[#10b981] to-[#34d399] shadow-[0_0_10px_rgba(52,211,153,0.45)]',
        text: 'text-[#34d399]'
      };
    }
    if (score >= 92) {
      return {
        bar: 'bg-gradient-to-r from-[#14b8a6] to-[#fbbf24] shadow-[0_0_10px_rgba(251,191,36,0.35)]',
        text: 'text-[#fbbf24]'
      };
    }
    return {
      bar: 'bg-gradient-to-r from-[#0d9488] to-[#2dd4bf]',
      text: 'text-[#2dd4bf]'
    };
  };

  const minScore = topFunds.length > 0 ? topFunds[topFunds.length - 1].fund_score : 90;

  return (
    <div className="fintech-card rounded-xl p-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold">
            Top 10 Mutual Funds by Score
          </h3>
          <span className="font-sans text-[12px] text-[#9ca3af]">
            AlphaVault Composite (return + sharpe + risk)
          </span>
        </div>
        <Award className="text-[#fbbf24] w-4 h-4" />
      </div>

      {/* Horizontal Bar Stack */}
      <div className="space-y-1.5 py-1">
        {topFunds.map((fund, idx) => {
          const style = getBarStyle(fund.fund_score);

          return (
            <button
              key={fund.scheme_name}
              type="button"
              onClick={() => onSelectFund(fund)}
              className="w-full flex items-center justify-between gap-2 text-[12px] hover:bg-white/[0.05] px-2 py-1 rounded-lg cursor-pointer transition-colors text-left group"
            >
              <div
                className="truncate max-w-[190px] font-sans text-[#ecfdf5] group-hover:text-[#34d399] transition-colors"
                title={fund.scheme_name}
              >
                <span className="font-mono text-[11px] text-[#6b7280] mr-1.5 tabular-nums">
                  {idx + 1}.
                </span>
                {fund.scheme_name}
              </div>
              <div className="flex items-center gap-2 flex-1 max-w-[140px]">
                <div className="w-full bg-[#050908] h-2.5 rounded-full overflow-hidden border border-white/[0.07]">
                  <div
                    className={`${style.bar} h-full rounded-full transition-all duration-300`}
                    style={{ width: `${fund.fund_score}%` }}
                  />
                </div>
                <span className={`font-mono text-[11px] font-bold tabular-nums ${style.text} w-7 text-right`}>
                  {fund.fund_score}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2.5 text-[12px] border-t border-white/[0.06] text-[#9ca3af]">
        <span className="tabular-nums">Cutoff: ≥ {minScore} Score</span>
        <span className="text-[#fbbf24] font-semibold">AlphaVault Top Pick</span>
      </div>
    </div>
  );
};
