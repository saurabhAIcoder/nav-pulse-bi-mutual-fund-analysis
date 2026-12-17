import React from 'react';
import { MutualFund } from '../types';
import { BarChart3 } from 'lucide-react';

interface AmcReturnChartProps {
  funds: MutualFund[];
  onSelectAmc?: (amc: string) => void;
}

export const AmcReturnChart: React.FC<AmcReturnChartProps> = ({
  funds,
  onSelectAmc
}) => {
  const defaultAmcs = [
    {
      name: 'HSBC',
      fullName: 'HSBC Mutual Fund',
      return1Y: 43.1,
      color: 'bg-gradient-to-t from-[#059669] to-[#34d399] shadow-[0_0_12px_rgba(52,211,153,0.35)]',
      text: 'text-[#34d399]'
    },
    {
      name: 'Invesco',
      fullName: 'Invesco Mutual Fund',
      return1Y: 39.2,
      color: 'bg-gradient-to-t from-[#0f766e] to-[#2dd4bf]',
      text: 'text-[#2dd4bf]'
    },
    {
      name: 'Edelweiss',
      fullName: 'Edelweiss AMC',
      return1Y: 37.5,
      color: 'bg-gradient-to-t from-[#b45309] to-[#fbbf24]',
      text: 'text-[#fbbf24]'
    },
    {
      name: 'UTI',
      fullName: 'UTI Mutual Fund',
      return1Y: 36.4,
      color: 'bg-gradient-to-t from-[#047857] to-[#10b981]',
      text: 'text-[#6ee7b7]'
    },
    {
      name: 'Mahindra',
      fullName: 'Mahindra Manulife',
      return1Y: 35.8,
      color: 'bg-gradient-to-t from-[#115e59] to-[#14b8a6]',
      text: 'text-[#5eead4]'
    },
    {
      name: 'WhiteOak',
      fullName: 'WhiteOak Capital',
      return1Y: 31.4,
      color: 'bg-gradient-to-t from-[#d97706] to-[#fde68a]',
      text: 'text-[#fde68a]'
    },
    {
      name: '360 ONE',
      fullName: '360 ONE AMC',
      return1Y: 29.7,
      color: 'bg-gradient-to-t from-[#374151] to-[#6b7280]',
      text: 'text-[#9ca3af]'
    },
    {
      name: 'PGIM',
      fullName: 'PGIM India',
      return1Y: 26.5,
      color: 'bg-gradient-to-t from-[#9f1239] to-[#fb7185]',
      text: 'text-[#fb7185]'
    }
  ];

  const amcData = defaultAmcs.map((amc) => {
    const amcFunds = funds.filter(
      (f) => f.amc_name.toLowerCase().includes(amc.fullName.toLowerCase().split(' ')[0])
    );
    if (amcFunds.length === 0) {
      return amc;
    }
    const avg = +(amcFunds.reduce((a, b) => a + b.returns_1yr, 0) / amcFunds.length).toFixed(1);
    return {
      ...amc,
      return1Y: avg
    };
  });

  const maxReturn = 44;

  return (
    <div className="fintech-card rounded-xl p-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold">
            Average 1Y Return by AMC
          </h3>
          <span className="font-sans text-[12px] text-[#9ca3af]">
            AlphaVault Peer Generator (Top 8 AMCs)
          </span>
        </div>
        <BarChart3 className="text-[#34d399] w-4 h-4" />
      </div>

      {/* Vertical Column Chart */}
      <div className="h-48 flex items-end justify-between gap-1.5 px-2.5 bg-[#050908]/92 rounded-lg pt-4 pb-2 border border-white/[0.06]">
        {amcData.map((amc) => {
          const heightPct = Math.max(15, Math.min(92, (amc.return1Y / maxReturn) * 100));

          return (
            <button
              key={amc.name}
              type="button"
              onClick={() => onSelectAmc?.(amc.fullName)}
              className="flex flex-col items-center flex-1 h-full justify-end group cursor-pointer"
              title={`Filter by ${amc.fullName}: ${amc.return1Y}% Avg 1Y Return`}
            >
              <span className={`font-mono text-[10px] font-semibold tabular-nums ${amc.text} mb-1`}>
                {amc.return1Y}%
              </span>
              <div
                className={`w-full ${amc.color} rounded-t-md transition-all duration-300 group-hover:brightness-125`}
                style={{ height: `${heightPct}%` }}
              />
              <span className="font-sans text-[11px] text-[#9ca3af] group-hover:text-[#34d399] truncate w-full text-center mt-1.5 transition-colors">
                {amc.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2.5 text-[12px] border-t border-white/[0.06] text-[#9ca3af]">
        <span>HSBC &amp; Invesco: Top Alpha</span>
        <span className="font-mono text-[11px] text-[#fbbf24] font-semibold tabular-nums">
          Spread: 16.6%
        </span>
      </div>
    </div>
  );
};
