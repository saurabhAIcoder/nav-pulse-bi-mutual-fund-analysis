import React, { useState, useMemo, useEffect } from 'react';
import { MutualFund } from '../types';
import {
  Table2,
  Search,
  Download,
  Coins,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface InstitutionalLedgerTableProps {
  funds: MutualFund[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectFund: (fund: MutualFund) => void;
}

type SortKey =
  | 'default'
  | 'returns_1yr'
  | 'returns_3yr'
  | 'returns_5yr'
  | 'sharpe'
  | 'fund_size_cr'
  | 'expense_ratio'
  | 'fund_score';

export const InstitutionalLedgerTable: React.FC<InstitutionalLedgerTableProps> = ({
  funds,
  searchQuery,
  onSearchChange,
  onSelectFund
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState<SortKey>('default');
  const [sortAsc, setSortAsc] = useState(false);
  const rowsPerPage = 10;

  useEffect(() => {
    setCurrentPage(1);
  }, [funds.length]);

  const sortedFunds = useMemo(() => {
    if (sortKey === 'default') return funds;
    return [...funds].sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortAsc ? diff : -diff;
    });
  }, [funds, sortKey, sortAsc]);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc((prev) => !prev);
    } else {
      setSortKey(key);
      setSortAsc(key === 'expense_ratio');
    }
    setCurrentPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(sortedFunds.length / rowsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const displayedFunds = sortedFunds.slice(
    (safePage - 1) * rowsPerPage,
    safePage * rowsPerPage
  );

  const handleExportCsv = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent +=
      'Scheme Name,AMC Name,Category,Sub Category,Manager,Rating,Risk Level,Risk Category,Min SIP,Min Lumpsum,TER,AUM (Cr),Age,1Y Return,3Y Return,5Y Return,SD,Beta,Sharpe,Sortino,Alpha,Fund Score\n';

    sortedFunds.forEach((row) => {
      csvContent += `"${row.scheme_name}","${row.amc_name}","${row.category}","${row.sub_category}","${row.fund_manager}",${row.rating},${row.risk_level},"${row.risk_category}",${row.min_sip},${row.min_lumpsum},${row.expense_ratio},${row.fund_size_cr},${row.fund_age_yr},${row.returns_1yr},${row.returns_3yr},${row.returns_5yr},${row.sd},${row.beta},${row.sharpe},${row.sortino},${row.alpha},${row.fund_score}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'AlphaVault_Dec2026_Audit_Log.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="fintech-card rounded-xl p-4 flex flex-col gap-3">
      {/* Table Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2.5 border-b border-white/[0.07]">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Table2 className="text-[#34d399] w-5 h-5" />
            <h2 className="font-['Outfit'] text-[16px] text-[#ecfdf5] font-semibold">
              Detailed Mutual Fund Ledger &amp; Performance Scorecard
            </h2>
          </div>
          <span className="font-mono text-[11px] text-[#9ca3af] tabular-nums">
            Showing {sortedFunds.length} of 1,824 Schemes
          </span>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#6b7280]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search Scheme, AMC, Manager..."
              className="w-full bg-[#050908]/92 text-[#ecfdf5] font-sans text-[13px] pl-9 pr-3 py-1.5 rounded-lg border border-white/[0.09] focus:outline-none focus:border-[#34d399]/60 placeholder-[#6b7280]"
            />
          </div>

          <MagneticButton
            onClick={handleExportCsv}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101b17]/90 hover:bg-[#162520] text-[#ecfdf5] font-sans text-[11px] font-semibold transition-colors border border-white/[0.1] whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 text-[#fbbf24]" />
            <span>Export Ledger</span>
          </MagneticButton>
        </div>
      </div>

      {/* Data Table Container */}
      <div className="overflow-x-auto rounded-lg max-h-[480px] custom-scrollbar border border-white/[0.07]">
        <table className="w-full text-left border-collapse min-w-[2100px]">
          <thead className="sticky top-0 bg-[#050908] text-[#9ca3af] font-sans text-[11px] font-semibold z-20 border-b border-white/[0.08]">
            <tr>
              <th className="p-2.5 text-left sticky left-0 bg-[#050908] z-30 min-w-[220px] shadow-[2px_0_8px_rgba(0,0,0,0.6)]">
                Scheme Name
              </th>
              <th className="p-2.5 text-left min-w-[130px]">AMC Name</th>
              <th className="p-2.5 text-left min-w-[90px]">Category</th>
              <th className="p-2.5 text-left min-w-[120px]">Sub Category</th>
              <th className="p-2.5 text-left min-w-[130px]">Fund Manager</th>
              <th className="p-2.5 text-center min-w-[80px]">Rating</th>
              <th className="p-2.5 text-center min-w-[70px]">Risk Lvl</th>
              <th className="p-2.5 text-center min-w-[120px]">Risk Category</th>
              <th className="p-2.5 text-right min-w-[90px]">Min SIP</th>
              <th className="p-2.5 text-right min-w-[100px]">Min Lumpsum</th>
              <th
                onClick={() => toggleSort('expense_ratio')}
                className="p-2.5 text-right min-w-[95px] cursor-pointer hover:text-[#34d399]"
              >
                <span className="inline-flex items-center gap-1">
                  TER (%) <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
              <th
                onClick={() => toggleSort('fund_size_cr')}
                className="p-2.5 text-right min-w-[115px] cursor-pointer hover:text-[#34d399]"
              >
                <span className="inline-flex items-center gap-1">
                  AUM (₹ Cr) <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
              <th className="p-2.5 text-right min-w-[80px]">Age (Yr)</th>
              <th
                onClick={() => toggleSort('returns_1yr')}
                className="p-2.5 text-right min-w-[100px] text-[#34d399] cursor-pointer hover:brightness-125"
              >
                <span className="inline-flex items-center gap-1">
                  1Y Ret (%) <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
              <th
                onClick={() => toggleSort('returns_3yr')}
                className="p-2.5 text-right min-w-[100px] text-[#2dd4bf] cursor-pointer hover:brightness-125"
              >
                <span className="inline-flex items-center gap-1">
                  3Y Ret (%) <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
              <th
                onClick={() => toggleSort('returns_5yr')}
                className="p-2.5 text-right min-w-[100px] text-[#fbbf24] cursor-pointer hover:brightness-125"
              >
                <span className="inline-flex items-center gap-1">
                  5Y Ret (%) <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
              <th className="p-2.5 text-right min-w-[80px]">SD (%)</th>
              <th className="p-2.5 text-right min-w-[75px]">Beta</th>
              <th
                onClick={() => toggleSort('sharpe')}
                className="p-2.5 text-right min-w-[90px] text-[#34d399] cursor-pointer hover:brightness-125"
              >
                <span className="inline-flex items-center gap-1">
                  Sharpe <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
              <th className="p-2.5 text-right min-w-[85px]">Sortino</th>
              <th className="p-2.5 text-right min-w-[80px]">Alpha</th>
              <th className="p-2.5 text-right min-w-[95px]">Return Sc</th>
              <th className="p-2.5 text-right min-w-[95px]">Sharpe Sc</th>
              <th className="p-2.5 text-right min-w-[95px]">Rating Sc</th>
              <th className="p-2.5 text-right min-w-[90px]">Risk Sc</th>
              <th
                onClick={() => toggleSort('fund_score')}
                className="p-2.5 text-right min-w-[110px] text-[#fbbf24] font-bold cursor-pointer hover:brightness-125"
              >
                <span className="inline-flex items-center gap-1">
                  Fund Score <ArrowUpDown className="w-3 h-3" />
                </span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.05] font-sans text-[12px]">
            {displayedFunds.map((fund) => {
              const starsStr = '★'.repeat(fund.rating) + '☆'.repeat(5 - fund.rating);

              const ret1YBadge =
                fund.returns_1yr >= 28 ? (
                  <span className="bg-[#34d399]/15 text-[#34d399] px-1.5 py-0.5 rounded font-mono text-[11px] font-semibold tabular-nums">
                    +{fund.returns_1yr}%
                  </span>
                ) : fund.returns_1yr >= 18 ? (
                  <span className="bg-[#2dd4bf]/15 text-[#2dd4bf] px-1.5 py-0.5 rounded font-mono text-[11px] font-semibold tabular-nums">
                    +{fund.returns_1yr}%
                  </span>
                ) : (
                  <span className="bg-white/[0.05] text-[#9ca3af] px-1.5 py-0.5 rounded font-mono text-[11px] font-semibold tabular-nums">
                    +{fund.returns_1yr}%
                  </span>
                );

              const riskBadge =
                fund.risk_category === 'Very High Risk' ? (
                  <span className="bg-[#f59e0b]/15 text-[#fbbf24] border border-[#fbbf24]/30 px-1.5 py-0.5 rounded text-[11px] font-semibold">
                    Very High
                  </span>
                ) : fund.risk_category === 'Moderately High Risk' ? (
                  <span className="bg-[#fb7185]/15 text-[#fb7185] border border-[#fb7185]/30 px-1.5 py-0.5 rounded text-[11px] font-semibold">
                    Mod High
                  </span>
                ) : (
                  <span className="bg-[#34d399]/15 text-[#34d399] border border-[#34d399]/30 px-1.5 py-0.5 rounded text-[11px] font-semibold">
                    {fund.risk_category.replace(' Risk', '')}
                  </span>
                );

              return (
                <tr
                  key={fund.scheme_name}
                  onClick={() => onSelectFund(fund)}
                  data-interactive="true"
                  className="hover:bg-[#162520]/65 cursor-pointer transition-colors"
                >
                  <td className="p-2.5 font-medium text-[#ecfdf5] sticky left-0 bg-[#0b1310]/95 backdrop-blur-md shadow-[2px_0_8px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center gap-2">
                      <Coins className="text-[#fbbf24] w-3.5 h-3.5 shrink-0" />
                      <span className="truncate max-w-[200px]" title={fund.scheme_name}>
                        {fund.scheme_name}
                      </span>
                    </div>
                  </td>
                  <td className="p-2.5 text-[#9ca3af]">{fund.amc_name}</td>
                  <td className="p-2.5 text-[#ecfdf5]">{fund.category}</td>
                  <td className="p-2.5 text-[#9ca3af]">{fund.sub_category}</td>
                  <td className="p-2.5 text-[#ecfdf5] truncate max-w-[130px]">{fund.fund_manager}</td>
                  <td className="p-2.5 text-center text-[#fbbf24] text-[13px]">{starsStr}</td>
                  <td className="p-2.5 text-center font-mono text-[11px] text-[#ecfdf5] tabular-nums">{fund.risk_level}</td>
                  <td className="p-2.5 text-center">{riskBadge}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#9ca3af] tabular-nums">₹{fund.min_sip.toLocaleString()}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#9ca3af] tabular-nums">₹{fund.min_lumpsum.toLocaleString()}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#ecfdf5] tabular-nums">{fund.expense_ratio}%</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#ecfdf5] font-semibold tabular-nums">
                    ₹{fund.fund_size_cr.toLocaleString()}
                  </td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#6b7280] tabular-nums">{fund.fund_age_yr}y</td>
                  <td className="p-2.5 text-right">{ret1YBadge}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#2dd4bf] font-semibold tabular-nums">+{fund.returns_3yr}%</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#fbbf24] font-semibold tabular-nums">+{fund.returns_5yr}%</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#ecfdf5] tabular-nums">{fund.sd}%</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#9ca3af] tabular-nums">{fund.beta}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#34d399] font-bold tabular-nums">{fund.sharpe}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#ecfdf5] tabular-nums">{fund.sortino}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#34d399] font-semibold tabular-nums">+{fund.alpha}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#9ca3af] tabular-nums">{fund.return_score}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#9ca3af] tabular-nums">{fund.sharpe_score}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#9ca3af] tabular-nums">{fund.rating_score}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] text-[#9ca3af] tabular-nums">{fund.risk_score}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] tabular-nums">
                    <div className="flex items-center justify-end gap-1.5">
                      <span className="font-bold text-[#fbbf24]">{fund.fund_score}</span>
                      <div className="w-10 bg-[#050908] h-2 rounded-full overflow-hidden border border-white/[0.08]">
                        <div
                          className="bg-gradient-to-r from-[#34d399] to-[#fbbf24] h-full rounded-full"
                          style={{ width: `${fund.fund_score}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
            {displayedFunds.length === 0 && (
              <tr>
                <td colSpan={26} className="p-8 text-center text-[#9ca3af]">
                  No mutual fund schemes match your current filter selection. Try resetting slicers.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination & Summary Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1 text-[#9ca3af] text-[12px]">
        <div className="flex items-center gap-2">
          <span>Rows per page: <strong className="text-[#ecfdf5]">{rowsPerPage}</strong></span>
          <span className="text-[#6b7280]" aria-hidden="true">·</span>
          <span>DAX Measures calculated with risk-free benchmark Rf=6.5%</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#101b17] hover:bg-[#162520] text-[#ecfdf5] disabled:opacity-40 disabled:pointer-events-none transition-colors border border-white/[0.09]"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>
          <span className="px-2 font-mono text-[11px] text-[#ecfdf5] tabular-nums">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#101b17] hover:bg-[#162520] text-[#ecfdf5] disabled:opacity-40 disabled:pointer-events-none transition-colors border border-white/[0.09]"
          >
            <span>Next</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
