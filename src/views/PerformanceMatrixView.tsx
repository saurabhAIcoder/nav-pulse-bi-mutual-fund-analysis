import React, { useState } from 'react';
import { MutualFund } from '../types';
import { TrendingUp, ArrowUpRight, BarChart2, CheckCircle } from 'lucide-react';

interface PerformanceMatrixViewProps {
  funds: MutualFund[];
  onSelectFund: (fund: MutualFund) => void;
}

export const PerformanceMatrixView: React.FC<PerformanceMatrixViewProps> = ({
  funds,
  onSelectFund
}) => {
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('ALL');

  const filteredFunds =
    selectedSubCategory === 'ALL'
      ? funds
      : funds.filter((f) => f.sub_category === selectedSubCategory);

  const subCats = ['ALL', 'Large Cap', 'Mid Cap', 'Small Cap', 'Flexi Cap', 'Aggressive Hybrid', 'Corporate Bond'];

  return (
    <div className="flex flex-col gap-4">
      <div className="fintech-glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-['Outfit'] text-[18px] text-[#ecfdf5] font-bold flex items-center gap-2">
            <TrendingUp className="text-[#34d399] w-5 h-5" />
            Multi-Horizon Performance Matrix
          </h2>
          <p className="text-[12px] text-[#9ca3af]">
            AlphaVault Historical Rolling Alpha, CAGR, and Benchmark Beat Ratios (1M, 1Y, 3Y, 5Y, Inception)
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] font-sans text-[#6b7280] font-semibold">
            Sub-Category:
          </span>
          <div className="flex items-center gap-1 bg-[#080d0b]/85 p-1 rounded-lg border border-white/[0.08] flex-wrap">
            {subCats.map((sc) => (
              <button
                key={sc}
                type="button"
                onClick={() => setSelectedSubCategory(sc)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-sans transition-all whitespace-nowrap ${
                  selectedSubCategory === sc
                    ? 'bg-gradient-to-r from-[#34d399] to-[#fbbf24] text-[#040706] font-bold shadow-[0_0_10px_rgba(52,211,153,0.35)]'
                    : 'text-[#9ca3af] hover:text-[#ecfdf5]'
                }`}
              >
                {sc}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Benchmark Alpha Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div className="fintech-card p-4 rounded-xl">
          <div className="flex items-center justify-between text-[#9ca3af] text-[12px]">
            <span className="font-semibold font-sans">BSE 500 TRI Benchmark</span>
            <span className="font-mono text-[#34d399] font-bold tabular-nums">+22.8%</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-[24px] font-bold text-[#34d399] tabular-nums">88.9%</span>
            <span className="text-[12px] text-[#9ca3af]">Funds Outperformed</span>
          </div>
          <p className="text-[11px] text-[#6b7280] mt-1">Average Equity Alpha of +6.85% over AlphaVault 1Y horizon</p>
        </div>

        <div className="fintech-card p-4 rounded-xl">
          <div className="flex items-center justify-between text-[#9ca3af] text-[12px]">
            <span className="font-semibold font-sans">Nifty Midcap 150 TRI</span>
            <span className="font-mono text-[#fbbf24] font-bold tabular-nums">+29.4%</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-[24px] font-bold text-[#fbbf24] tabular-nums">84.6%</span>
            <span className="text-[12px] text-[#9ca3af]">Funds Outperformed</span>
          </div>
          <p className="text-[11px] text-[#6b7280] mt-1">Mid cap momentum led by Invesco, Edelweiss &amp; Mahindra Manulife</p>
        </div>

        <div className="fintech-card p-4 rounded-xl">
          <div className="flex items-center justify-between text-[#9ca3af] text-[12px]">
            <span className="font-semibold font-sans">CRISIL Short Term Bond</span>
            <span className="font-mono text-[#2dd4bf] font-bold tabular-nums">+7.1%</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-[24px] font-bold text-[#2dd4bf] tabular-nums">94.2%</span>
            <span className="text-[12px] text-[#9ca3af]">Funds Outperformed</span>
          </div>
          <p className="text-[11px] text-[#6b7280] mt-1">Medium duration &amp; corporate bonds capturing steady accrual</p>
        </div>
      </div>

      {/* Detailed Performance Comparison Grid */}
      <div className="fintech-card p-4 rounded-xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-['Outfit'] text-[16px] text-[#ecfdf5] font-semibold flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-[#34d399]" />
            Fund Horizon Matrix &amp; Rolling Returns Breakdown
          </h3>
          <span className="font-mono text-[11px] text-[#9ca3af] tabular-nums">
            Showing {filteredFunds.length} Funds
          </span>
        </div>

        <div className="overflow-x-auto custom-scrollbar rounded-lg border border-white/[0.06]">
          <table className="w-full text-left border-collapse min-w-[950px]">
            <thead className="bg-[#050908] text-[#9ca3af] font-sans text-[11px] font-semibold border-b border-white/[0.08]">
              <tr>
                <th className="p-2.5">Fund Scheme</th>
                <th className="p-2.5">Category</th>
                <th className="p-2.5 text-right">1M Return</th>
                <th className="p-2.5 text-right text-[#34d399]">1Y Return</th>
                <th className="p-2.5 text-right text-[#2dd4bf]">3Y CAGR</th>
                <th className="p-2.5 text-right text-[#fbbf24]">5Y CAGR</th>
                <th className="p-2.5 text-right">Since Inception</th>
                <th className="p-2.5 text-right text-[#34d399]">Alpha</th>
                <th className="p-2.5 text-center">Benchmark Beat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] font-sans text-[12px]">
              {filteredFunds.map((fund) => {
                const beat = fund.returns_1yr > 22.8;
                return (
                  <tr
                    key={fund.scheme_name}
                    onClick={() => onSelectFund(fund)}
                    data-interactive="true"
                    className="hover:bg-[#162520]/60 cursor-pointer transition-colors"
                  >
                    <td className="p-2.5 font-medium text-[#ecfdf5] flex items-center gap-2">
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#34d399]" />
                      <span>{fund.scheme_name}</span>
                    </td>
                    <td className="p-2.5 text-[#9ca3af]">{fund.sub_category}</td>
                    <td className="p-2.5 text-right font-mono text-[11px] text-[#ecfdf5] tabular-nums">
                      +{fund.returns_1m || 1.8}%
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] font-bold text-[#34d399] tabular-nums">
                      +{fund.returns_1yr}%
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] font-bold text-[#2dd4bf] tabular-nums">
                      +{fund.returns_3yr}%
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] font-bold text-[#fbbf24] tabular-nums">
                      +{fund.returns_5yr}%
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] text-[#6b7280] tabular-nums">
                      +{fund.returns_max || 18.5}%
                    </td>
                    <td className="p-2.5 text-right font-mono text-[11px] font-bold text-[#34d399] tabular-nums">
                      +{fund.alpha}%
                    </td>
                    <td className="p-2.5 text-center">
                      {beat ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#34d399]/15 text-[#34d399] font-mono text-[11px] font-semibold border border-[#34d399]/30">
                          <CheckCircle className="w-3 h-3" /> BEAT
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/[0.05] text-[#6b7280] font-mono text-[11px]">
                          LAG
                        </span>
                      )}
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
