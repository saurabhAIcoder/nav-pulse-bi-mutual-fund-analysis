import React, { useState } from 'react';
import { FilterState, HorizonType } from '../types';
import {
  RotateCcw,
  FileSpreadsheet,
  FileText,
  User,
  Database,
  History,
  Filter,
  Check,
  Flame,
  X
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface HeaderProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  sidebarCollapsed: boolean;
  cursorFxEnabled: boolean;
  onToggleCursorFx: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  sidebarCollapsed,
  cursorFxEnabled,
  onToggleCursorFx
}) => {
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const horizons: HorizonType[] = ['1M', '1Y', '3Y', '5Y', 'MAX'];

  const handleExport = (type: 'Excel' | 'PDF') => {
    setExportNotice(`Exporting AlphaVault Dec-2026 log to ${type}...`);
    setTimeout(() => {
      setExportNotice(
        `Report generated: AlphaVault_Audit_Report.${type.toLowerCase() === 'excel' ? 'xlsx' : 'pdf'}`
      );
      setTimeout(() => setExportNotice(null), 3500);
    }, 700);
  };

  return (
    <header
      className={`fixed top-0 right-0 z-40 bg-[#050908]/86 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(2,6,4,0.72)] transition-[left] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        sidebarCollapsed ? 'left-[76px]' : 'left-64'
      }`}
    >
      {/* Top Header Row */}
      <div className="h-14 px-4 flex items-center justify-between gap-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-tr from-[#34d399] to-[#fbbf24] shadow-[0_0_10px_rgba(52,211,153,0.85)] shrink-0" />
            <h1 className="font-['Outfit'] text-[16px] text-[#ecfdf5] font-bold tracking-tight whitespace-nowrap truncate">
              AlphaVault Quant Fund Terminal
            </h1>
          </div>

          <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0c1411]/85 border border-white/[0.08] text-[#9ca3af]">
            <Database className="w-3.5 h-3.5 text-[#34d399] shrink-0" />
            <span className="font-mono text-[11px] truncate max-w-[290px]">
              Log: AlphaVault_Dec2026_Audit_Log.xlsx [SEBI_Live]
            </span>
          </div>

          <div className="hidden 2xl:flex items-center gap-1.5 text-[#9ca3af] whitespace-nowrap">
            <History className="w-3.5 h-3.5 text-[#6b7280]" />
            <span className="font-mono text-[11px] tabular-nums">
              Refreshed: 17-Dec-2026 11:45 AM IST
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {exportNotice && (
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#10b981]/15 border border-[#34d399]/40 text-[#34d399] text-[11px] font-mono">
              <Check className="w-3.5 h-3.5" />
              <span>{exportNotice}</span>
            </div>
          )}

          <MagneticButton
            onClick={onToggleCursorFx}
            type="button"
            flame={cursorFxEnabled}
            title={cursorFxEnabled ? 'Disable Fire Cursor FX' : 'Enable Fire Cursor FX'}
            className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border transition-colors text-[11px] font-semibold whitespace-nowrap shrink-0 ${
              cursorFxEnabled
                ? 'bg-gradient-to-r from-[#f59e0b]/18 to-[#10b981]/15 border-[#fbbf24]/40 text-[#fde68a]'
                : 'bg-[#101b17]/80 border-white/[0.08] text-[#9ca3af] hover:text-[#ecfdf5]'
            }`}
          >
            <Flame className={`w-3.5 h-3.5 ${cursorFxEnabled ? 'text-[#fbbf24]' : 'text-[#6b7280]'}`} />
            <span>Fire FX</span>
          </MagneticButton>

          <MagneticButton
            onClick={onResetFilters}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#101b17]/90 hover:bg-[#162520] text-[#cbd5e1] hover:text-[#ecfdf5] border border-white/[0.1] transition-colors text-[11px] font-semibold whitespace-nowrap shrink-0"
            title="Reset All Slicers"
            type="button"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#34d399]" />
            <span>Reset Slicers</span>
          </MagneticButton>

          <div className="flex items-center gap-1.5">
            <MagneticButton
              onClick={() => handleExport('Excel')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#101b17]/90 hover:bg-[#162520] text-[#cbd5e1] hover:text-[#ecfdf5] border border-white/[0.1] transition-colors text-[11px] font-semibold whitespace-nowrap shrink-0"
              title="Export to Excel"
              type="button"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#34d399]" />
              <span className="hidden sm:inline">Excel</span>
            </MagneticButton>

            <MagneticButton
              onClick={() => handleExport('PDF')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#101b17]/90 hover:bg-[#162520] text-[#cbd5e1] hover:text-[#ecfdf5] border border-white/[0.1] transition-colors text-[11px] font-semibold whitespace-nowrap shrink-0"
              title="Export to PDF"
              type="button"
            >
              <FileText className="w-3.5 h-3.5 text-[#fbbf24]" />
              <span className="hidden sm:inline">PDF</span>
            </MagneticButton>
          </div>

          <div className="h-5 w-[1px] bg-white/[0.1] mx-0.5" />

          <div
            className="w-8 h-8 rounded-full bg-gradient-to-br from-[#34d399] via-[#14b8a6] to-[#fbbf24] flex items-center justify-center text-[#040706] shadow-[0_0_14px_rgba(52,211,153,0.4)] shrink-0"
            title="Senior Portfolio Strategist"
          >
            <User className="w-4 h-4 stroke-[2.5]" />
          </div>
        </div>
      </div>

      {/* Sub-Header Slicers Summary Bar */}
      <div className="h-11 px-4 flex items-center gap-3 overflow-x-auto bg-[#080f0c]/88 custom-scrollbar">
        <div className="flex items-center gap-1.5 text-[#9ca3af] shrink-0">
          <Filter className="w-3.5 h-3.5 text-[#34d399]" />
          <span className="font-sans text-[11px] text-[#9ca3af] font-semibold">
            Slicers:
          </span>
        </div>

        {/* Clean interactive summary items */}
        <div className="flex items-center gap-2 shrink-0 text-[12px]">
          <button
            type="button"
            onClick={() => filters.amc !== 'ALL' && onFilterChange({ amc: 'ALL' })}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] transition-colors whitespace-nowrap ${
              filters.amc !== 'ALL'
                ? 'bg-[#10b981]/18 border-[#34d399]/40 text-[#6ee7b7] cursor-pointer'
                : 'bg-[#101b17]/75 border-white/[0.07] text-[#9ca3af] cursor-default'
            }`}
          >
            <span>AMC: {filters.amc === 'ALL' ? 'All' : filters.amc}</span>
            {filters.amc !== 'ALL' && <X className="w-3 h-3" />}
          </button>

          <button
            type="button"
            onClick={() => filters.category !== 'ALL' && onFilterChange({ category: 'ALL' })}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] transition-colors whitespace-nowrap ${
              filters.category !== 'ALL'
                ? 'bg-[#10b981]/18 border-[#34d399]/40 text-[#6ee7b7] cursor-pointer'
                : 'bg-[#101b17]/75 border-white/[0.07] text-[#9ca3af] cursor-default'
            }`}
          >
            <span>Category: {filters.category === 'ALL' ? 'All' : filters.category}</span>
            {filters.category !== 'ALL' && <X className="w-3 h-3" />}
          </button>

          <button
            type="button"
            onClick={() => filters.subCategory !== 'ALL' && onFilterChange({ subCategory: 'ALL' })}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] transition-colors whitespace-nowrap ${
              filters.subCategory !== 'ALL'
                ? 'bg-[#10b981]/18 border-[#34d399]/40 text-[#6ee7b7] cursor-pointer'
                : 'bg-[#101b17]/75 border-white/[0.07] text-[#9ca3af] cursor-default'
            }`}
          >
            <span>Sub Cat: {filters.subCategory === 'ALL' ? 'All' : filters.subCategory}</span>
            {filters.subCategory !== 'ALL' && <X className="w-3 h-3" />}
          </button>

          <button
            type="button"
            onClick={() => filters.riskBand !== 'ALL' && onFilterChange({ riskBand: 'ALL' })}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] transition-colors whitespace-nowrap ${
              filters.riskBand !== 'ALL'
                ? 'bg-[#f59e0b]/18 border-[#fbbf24]/40 text-[#fde68a] cursor-pointer'
                : 'bg-[#101b17]/75 border-white/[0.07] text-[#9ca3af] cursor-default'
            }`}
          >
            <span>Risk: {filters.riskBand === 'ALL' ? 'All' : filters.riskBand.replace(' Risk', '')}</span>
            {filters.riskBand !== 'ALL' && <X className="w-3 h-3" />}
          </button>

          <button
            type="button"
            onClick={() => filters.riskLevel !== 'ALL' && onFilterChange({ riskLevel: 'ALL' })}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] transition-colors whitespace-nowrap ${
              filters.riskLevel !== 'ALL'
                ? 'bg-[#14b8a6]/20 border-[#2dd4bf]/40 text-[#99f6e4] cursor-pointer'
                : 'bg-[#101b17]/75 border-white/[0.07] text-[#9ca3af] cursor-default'
            }`}
          >
            <span>Level: {filters.riskLevel === 'ALL' ? 'All' : `L${filters.riskLevel}`}</span>
            {filters.riskLevel !== 'ALL' && <X className="w-3 h-3" />}
          </button>

          <button
            type="button"
            onClick={() => filters.minStars !== 'ALL' && onFilterChange({ minStars: 'ALL' })}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] transition-colors whitespace-nowrap ${
              filters.minStars !== 'ALL'
                ? 'bg-[#10b981]/18 border-[#34d399]/40 text-[#6ee7b7] cursor-pointer'
                : 'bg-[#101b17]/75 border-white/[0.07] text-[#9ca3af] cursor-default'
            }`}
          >
            <span>Min: {filters.minStars === 'ALL' ? 'All' : `${filters.minStars}★`}</span>
            {filters.minStars !== 'ALL' && <X className="w-3 h-3" />}
          </button>
        </div>

        {/* Active Horizon Selector */}
        <div className="ml-auto pl-3 border-l border-white/[0.08] flex items-center gap-2 shrink-0">
          <span className="font-sans text-[11px] text-[#6b7280] font-semibold whitespace-nowrap">
            Active Horizon
          </span>
          <div className="flex items-center p-0.5 rounded-lg bg-[#101b17]/90 border border-white/[0.08]">
            {horizons.map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => onFilterChange({ activeHorizon: h })}
                className={`px-2.5 py-0.5 rounded-md font-mono text-[11px] transition-all whitespace-nowrap ${
                  filters.activeHorizon === h
                    ? 'bg-gradient-to-r from-[#34d399] to-[#fbbf24] text-[#040706] font-bold shadow-[0_0_12px_rgba(52,211,153,0.4)]'
                    : 'text-[#9ca3af] hover:text-[#ecfdf5]'
                }`}
              >
                {h}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};
