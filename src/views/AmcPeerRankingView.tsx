import React, { useState } from 'react';
import { MutualFund } from '../types';
import { BarChart3, Trophy, Landmark, ArrowUpDown } from 'lucide-react';

interface AmcPeerRankingViewProps {
  funds: MutualFund[];
  onSelectFund: (fund: MutualFund) => void;
}

export const AmcPeerRankingView: React.FC<AmcPeerRankingViewProps> = ({
  funds,
  onSelectFund
}) => {
  const [sortBy, setSortBy] = useState<'aum' | 'return1y' | 'score'>('aum');

  const amcList = [
    { name: 'SBI Mutual Fund', aum: 1185000, marketShare: '17.9%', schemes: 158, avg1Y: 26.2, avg3Y: 19.8, avgTer: 0.67, avgScore: 91.0, flagship: 'SBI Magnum Medium Duration' },
    { name: 'ICICI Prudential', aum: 924000, marketShare: '14.0%', schemes: 146, avg1Y: 27.4, avg3Y: 21.1, avgTer: 0.70, avgScore: 92.4, flagship: 'ICICI Pru Multi-Asset Fund' },
    { name: 'HDFC AMC', aum: 860000, marketShare: '13.0%', schemes: 139, avg1Y: 25.8, avg3Y: 21.3, avgTer: 0.74, avgScore: 94.0, flagship: 'HDFC Balanced Advantage' },
    { name: 'Kotak Mahindra', aum: 545000, marketShare: '8.2%', schemes: 108, avg1Y: 33.6, avg3Y: 26.4, avgTer: 0.43, avgScore: 95.0, flagship: 'Kotak Multicap Fund' },
    { name: 'Aditya Birla SL', aum: 412000, marketShare: '6.2%', schemes: 112, avg1Y: 22.9, avg3Y: 18.2, avgTer: 0.54, avgScore: 88.5, flagship: 'ABSL Corporate Bond Fund' },
    { name: 'Edelweiss AMC', aum: 168000, marketShare: '2.5%', schemes: 49, avg1Y: 37.5, avg3Y: 28.8, avgTer: 0.41, avgScore: 95.0, flagship: 'Edelweiss Mid Cap Direct' },
    { name: 'HSBC Mutual Fund', aum: 138000, marketShare: '2.1%', schemes: 44, avg1Y: 43.1, avg3Y: 33.2, avgTer: 0.64, avgScore: 96.0, flagship: 'HSBC Small Cap Direct' },
    { name: 'Invesco Mutual Fund', aum: 118000, marketShare: '1.8%', schemes: 38, avg1Y: 39.2, avg3Y: 30.1, avgTer: 0.59, avgScore: 98.0, flagship: 'Invesco India Midcap Fund' },
    { name: 'WhiteOak Capital', aum: 42000, marketShare: '0.6%', schemes: 18, avg1Y: 31.4, avg3Y: 24.2, avgTer: 0.44, avgScore: 96.0, flagship: 'WhiteOak Capital Flexi Cap' }
  ];

  const sortedAmcs = [...amcList].sort((a, b) => {
    if (sortBy === 'aum') return b.aum - a.aum;
    if (sortBy === 'return1y') return b.avg1Y - a.avg1Y;
    return b.avgScore - a.avgScore;
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="fintech-glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-['Outfit'] text-[18px] text-[#ecfdf5] font-bold flex items-center gap-2">
            <BarChart3 className="text-[#34d399] w-5 h-5" />
            AMC Peer Ranking &amp; Market Share Leaderboard
          </h2>
          <p className="text-[12px] text-[#9ca3af]">
            AlphaVault Institutional AMC Benchmarking: AUM Dominance, Performance Alpha, and Cost Efficiency
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-sans text-[#6b7280] font-semibold flex items-center gap-1">
            <ArrowUpDown className="w-3 h-3" /> Sort by:
          </span>
          <div className="flex items-center gap-1 bg-[#080d0b]/85 p-1 rounded-lg border border-white/[0.08]">
            <button
              type="button"
              onClick={() => setSortBy('aum')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-sans transition-all ${
                sortBy === 'aum'
                  ? 'bg-gradient-to-r from-[#34d399] to-[#2dd4bf] text-[#040706] font-bold'
                  : 'text-[#9ca3af] hover:text-[#ecfdf5]'
              }`}
            >
              AUM Size
            </button>
            <button
              type="button"
              onClick={() => setSortBy('return1y')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-sans transition-all ${
                sortBy === 'return1y'
                  ? 'bg-[#34d399] text-[#040706] font-bold'
                  : 'text-[#9ca3af] hover:text-[#ecfdf5]'
              }`}
            >
              Avg 1Y Return
            </button>
            <button
              type="button"
              onClick={() => setSortBy('score')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-sans transition-all ${
                sortBy === 'score'
                  ? 'bg-[#fbbf24] text-[#040706] font-bold'
                  : 'text-[#9ca3af] hover:text-[#ecfdf5]'
              }`}
            >
              Quant Score
            </button>
          </div>
        </div>
      </div>

      {/* Top 3 AMC Podium Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div className="fintech-card p-4 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold text-[#34d399]">
                #1 Growth Quant Score
              </span>
              <Trophy className="w-4 h-4 text-[#34d399]" />
            </div>
            <h3 className="font-['Outfit'] text-[18px] text-[#ecfdf5] font-bold mt-2">
              Invesco Mutual Fund
            </h3>
            <p className="text-[12px] text-[#9ca3af]">High-conviction midcap alpha leadership across the Dec-2026 log</p>
          </div>
          <div className="mt-4 pt-3 border-t border-white/[0.06] grid grid-cols-2 gap-2 text-[12px] font-mono tabular-nums">
            <div>1Y Alpha: <span className="text-[#34d399] font-bold">+39.2%</span></div>
            <div>Score: <span className="text-[#fbbf24] font-bold">98.0/100</span></div>
          </div>
        </div>

        <div className="fintech-card p-4 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold text-[#2dd4bf]">
                #1 AUM Market Share
              </span>
              <Landmark className="w-4 h-4 text-[#2dd4bf]" />
            </div>
            <h3 className="font-['Outfit'] text-[18px] text-[#ecfdf5] font-bold mt-2">
              SBI Mutual Fund
            </h3>
            <p className="text-[12px] text-[#9ca3af]">India's largest asset manager crossing ₹11.8L Cr in managed assets</p>
          </div>
          <div className="mt-4 pt-3 border-t border-white/[0.06] grid grid-cols-2 gap-2 text-[12px] font-mono tabular-nums">
            <div>Total AUM: <span className="text-[#ecfdf5] font-bold">₹11.8L Cr</span></div>
            <div>Share: <span className="text-[#2dd4bf] font-bold">17.9%</span></div>
          </div>
        </div>

        <div className="fintech-card p-4 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-bold text-[#fbbf24]">
                #1 Risk-Adjusted Flexi
              </span>
              <Trophy className="w-4 h-4 text-[#fbbf24]" />
            </div>
            <h3 className="font-['Outfit'] text-[18px] text-[#ecfdf5] font-bold mt-2">
              WhiteOak Capital
            </h3>
            <p className="text-[12px] text-[#9ca3af]">Superior downside protection with 1.98 Sharpe &amp; low 0.44% TER</p>
          </div>
          <div className="mt-4 pt-3 border-t border-white/[0.06] grid grid-cols-2 gap-2 text-[12px] font-mono tabular-nums">
            <div>Avg Sharpe: <span className="text-[#34d399] font-bold">1.98</span></div>
            <div>Score: <span className="text-[#34d399] font-bold">96.0/100</span></div>
          </div>
        </div>
      </div>

      {/* Main AMC Table */}
      <div className="fintech-card p-4 rounded-xl">
        <h3 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold mb-3">
          Peer Comparison Matrix
        </h3>

        <div className="overflow-x-auto custom-scrollbar rounded-lg border border-white/[0.06]">
          <table className="w-full text-left border-collapse min-w-[850px]">
            <thead className="bg-[#050908] text-[#9ca3af] font-sans text-[11px] font-semibold border-b border-white/[0.08]">
              <tr>
                <th className="p-2.5">AMC Institution</th>
                <th className="p-2.5 text-right">AUM (₹ Cr)</th>
                <th className="p-2.5 text-right">Market Share</th>
                <th className="p-2.5 text-right">Schemes</th>
                <th className="p-2.5 text-right text-[#34d399]">Avg 1Y Ret</th>
                <th className="p-2.5 text-right text-[#2dd4bf]">Avg 3Y Ret</th>
                <th className="p-2.5 text-right">Avg TER (%)</th>
                <th className="p-2.5 text-right text-[#fbbf24]">Quant Score</th>
                <th className="p-2.5">Flagship Scheme</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] font-sans text-[12px]">
              {sortedAmcs.map((amc, idx) => {
                const flagshipFund = funds.find((f) => f.scheme_name === amc.flagship);
                return (
                  <tr key={amc.name} className="hover:bg-[#162520]/60 transition-colors">
                    <td className="p-2.5 font-semibold text-[#ecfdf5]">
                      <span className="text-[#6b7280] mr-2 font-mono tabular-nums">#{idx + 1}</span>
                      {amc.name}
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] tabular-nums">
                      ₹{(amc.aum / 1000).toFixed(0)}k Cr
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] text-[#2dd4bf] font-semibold tabular-nums">
                      {amc.marketShare}
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] text-[#9ca3af] tabular-nums">
                      {amc.schemes}
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] font-bold text-[#34d399] tabular-nums">
                      +{amc.avg1Y}%
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] font-bold text-[#2dd4bf] tabular-nums">
                      +{amc.avg3Y}%
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] text-[#9ca3af] tabular-nums">
                      {amc.avgTer}%
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] font-bold text-[#fbbf24] tabular-nums">
                      {amc.avgScore}
                    </td>
                    <td className="p-2.5">
                      <button
                        type="button"
                        onClick={() => flagshipFund && onSelectFund(flagshipFund)}
                        className="text-[#34d399] hover:underline text-left truncate max-w-[210px]"
                        title={amc.flagship}
                      >
                        {amc.flagship}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
