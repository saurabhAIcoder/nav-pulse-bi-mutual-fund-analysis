import React from 'react';
import { FilterState } from '../types';
import { SlidersHorizontal, FilterX, ChevronDown } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface SlicersConsoleProps {
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onResetFilters: () => void;
}

export const SlicersConsole: React.FC<SlicersConsoleProps> = ({
  filters,
  onFilterChange,
  onResetFilters
}) => {
  let activeCount = 0;
  if (filters.amc !== 'ALL') activeCount++;
  if (filters.category !== 'ALL') activeCount++;
  if (filters.subCategory !== 'ALL') activeCount++;
  if (filters.manager !== 'ALL') activeCount++;
  if (filters.riskBand !== 'ALL') activeCount++;
  if (filters.riskLevel !== 'ALL') activeCount++;
  if (filters.minStars !== 'ALL') activeCount++;
  if (filters.search.trim() !== '') activeCount++;

  const riskBands = [
    { id: 'ALL', label: 'All Risk' },
    { id: 'Very High Risk', label: 'Very High' },
    { id: 'Moderately High Risk', label: 'Mod High' },
    { id: 'Moderate Risk', label: 'Moderate' },
    { id: 'Low Risk', label: 'Low Risk' }
  ];

  const levels = ['ALL', '6', '5', '4', '3', '2', '1'];
  const stars = ['5', '4', '3', 'ALL'];

  return (
    <section className="fintech-glass-panel rounded-xl p-3.5 transition-all">
      {/* Upper Row: Dropdowns & Action */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2.5">
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-2 pr-2">
            <SlidersHorizontal className="text-[#34d399] w-4 h-4" />
            <span className="font-['Outfit'] text-[13px] text-[#ecfdf5] font-semibold">
              Interactive Slicers
            </span>
            <span className="text-[#6b7280]" aria-hidden="true">·</span>
            <span className="font-mono text-[11px] text-[#fbbf24] font-semibold tabular-nums">
              {activeCount} Active
            </span>
          </div>

          {/* AMC Dropdown */}
          <div className="relative">
            <select
              value={filters.amc}
              onChange={(e) => onFilterChange({ amc: e.target.value })}
              className="appearance-none bg-[#080d0b]/90 text-[#ecfdf5] font-sans text-[13px] px-3 py-1.5 pr-8 rounded-lg hover:bg-[#121e19] transition-colors focus:outline-none cursor-pointer border border-white/[0.09] focus:border-[#34d399]/60"
            >
              <option value="ALL">AMC: All Institutions</option>
              <option value="Invesco Mutual Fund">Invesco Mutual Fund</option>
              <option value="HSBC Mutual Fund">HSBC Mutual Fund</option>
              <option value="WhiteOak Capital">WhiteOak Capital</option>
              <option value="Edelweiss AMC">Edelweiss AMC</option>
              <option value="Kotak Mahindra">Kotak Mahindra</option>
              <option value="Mahindra Manulife">Mahindra Manulife</option>
              <option value="HDFC AMC">HDFC AMC</option>
              <option value="PGIM India">PGIM India</option>
              <option value="UTI Mutual Fund">UTI Mutual Fund</option>
              <option value="360 ONE AMC">360 ONE AMC</option>
              <option value="ICICI Prudential">ICICI Prudential</option>
              <option value="Baroda BNP Paribas">Baroda BNP Paribas</option>
              <option value="Sundaram Mutual">Sundaram Mutual</option>
              <option value="Mirae Asset">Mirae Asset</option>
              <option value="DSP Mutual Fund">DSP Mutual Fund</option>
              <option value="Bajaj Finserv AMC">Bajaj Finserv AMC</option>
              <option value="SBI Mutual Fund">SBI Mutual Fund</option>
              <option value="Aditya Birla SL">Aditya Birla SL</option>
              <option value="Union Mutual Fund">Union Mutual Fund</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-[#9ca3af] pointer-events-none" />
          </div>

          {/* Category Dropdown */}
          <div className="relative">
            <select
              value={filters.category}
              onChange={(e) => onFilterChange({ category: e.target.value })}
              className="appearance-none bg-[#080d0b]/90 text-[#ecfdf5] font-sans text-[13px] px-3 py-1.5 pr-8 rounded-lg hover:bg-[#121e19] transition-colors focus:outline-none cursor-pointer border border-white/[0.09] focus:border-[#34d399]/60"
            >
              <option value="ALL">Category: All Assets</option>
              <option value="Equity">Equity</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Debt">Debt</option>
              <option value="Solution Oriented">Solution Oriented</option>
              <option value="Other">Other</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-[#9ca3af] pointer-events-none" />
          </div>

          {/* Sub Category Dropdown */}
          <div className="relative">
            <select
              value={filters.subCategory}
              onChange={(e) => onFilterChange({ subCategory: e.target.value })}
              className="appearance-none bg-[#080d0b]/90 text-[#ecfdf5] font-sans text-[13px] px-3 py-1.5 pr-8 rounded-lg hover:bg-[#121e19] transition-colors focus:outline-none cursor-pointer border border-white/[0.09] focus:border-[#34d399]/60"
            >
              <option value="ALL">Sub-Category: All</option>
              <option value="Large Cap">Large Cap</option>
              <option value="Mid Cap">Mid Cap</option>
              <option value="Small Cap">Small Cap</option>
              <option value="Flexi Cap">Flexi Cap</option>
              <option value="Aggressive Hybrid">Aggressive Hybrid</option>
              <option value="Corporate Bond">Corporate Bond</option>
              <option value="Liquid">Liquid Fund</option>
              <option value="ELSS">ELSS Tax Saver</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-[#9ca3af] pointer-events-none" />
          </div>

          {/* Fund Manager Dropdown */}
          <div className="relative">
            <select
              value={filters.manager}
              onChange={(e) => onFilterChange({ manager: e.target.value })}
              className="appearance-none bg-[#080d0b]/90 text-[#ecfdf5] font-sans text-[13px] px-3 py-1.5 pr-8 rounded-lg hover:bg-[#121e19] transition-colors focus:outline-none cursor-pointer border border-white/[0.09] focus:border-[#34d399]/60"
            >
              <option value="ALL">Fund Manager: All</option>
              <option value="Aditya Khemani">Aditya Khemani</option>
              <option value="Venugopal Manghat">Venugopal Manghat</option>
              <option value="Ramesh Mantri">Ramesh Mantri</option>
              <option value="Trideep Bhattacharya">Trideep Bhattacharya</option>
              <option value="Devender Singhal">Devender Singhal</option>
              <option value="Krishna Sanghavi">Krishna Sanghavi</option>
              <option value="Gopal Agrawal">Gopal Agrawal</option>
              <option value="Vinay Paharia">Vinay Paharia</option>
              <option value="Sharwan Goyal">Sharwan Goyal</option>
              <option value="Mayur Patel">Mayur Patel</option>
              <option value="Ihab Dalwai">Ihab Dalwai</option>
              <option value="Ankit Jain">Ankit Jain</option>
              <option value="Aparna Karnik">Aparna Karnik</option>
              <option value="Lokesh Mallya">Lokesh Mallya</option>
              <option value="Kaustubh Gupta">Kaustubh Gupta</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-2.5 text-[#9ca3af] pointer-events-none" />
          </div>
        </div>

        {/* Action button & Context */}
        <div className="flex items-center gap-2.5">
          <MagneticButton
            onClick={onResetFilters}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080d0b]/90 hover:bg-[#162520] text-[#cbd5e1] hover:text-[#34d399] border border-white/[0.1] transition-colors font-sans text-[11px] font-semibold whitespace-nowrap shrink-0"
            type="button"
          >
            <FilterX className="w-3.5 h-3.5 text-[#34d399]" />
            <span>Reset Slicers</span>
          </MagneticButton>
          <span className="text-[#6b7280] font-mono text-[11px] px-1 hidden md:inline">
            DAX Context: AlphaVault Live
          </span>
        </div>
      </div>

      {/* Lower Row: Risk Band Chips & Star Ratings */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/[0.06]">
        {/* Risk Band Buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-sans text-[11px] font-semibold text-[#6b7280] mr-1">
            Risk Band:
          </span>
          {riskBands.map((band) => {
            const isSelected = filters.riskBand === band.id;
            return (
              <button
                key={band.id}
                type="button"
                onClick={() => onFilterChange({ riskBand: band.id })}
                className={`px-2.5 py-1 rounded-lg text-[12px] font-sans transition-all whitespace-nowrap ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#10b981]/22 to-[#f59e0b]/18 text-[#6ee7b7] font-semibold border border-[#34d399]/45 shadow-[0_0_12px_rgba(16,185,129,0.2)]'
                    : 'bg-[#080d0b]/75 text-[#9ca3af] hover:text-[#ecfdf5] border border-white/[0.06] hover:border-white/[0.15]'
                }`}
              >
                {band.label}
              </button>
            );
          })}
        </div>

        {/* SEBI Risk Level & Min Stars */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="font-sans text-[11px] font-semibold text-[#6b7280]">
              SEBI Level:
            </span>
            <div className="flex items-center gap-0.5 bg-[#080d0b]/85 p-0.5 rounded-lg border border-white/[0.08]">
              {levels.map((lvl) => {
                const isSelected = filters.riskLevel === lvl;
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => onFilterChange({ riskLevel: lvl })}
                    className={`px-2 py-0.5 rounded-md font-mono text-[11px] transition-all tabular-nums ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#10b981]/25 to-[#f59e0b]/20 text-[#ecfdf5] font-bold border border-[#34d399]/35'
                        : 'text-[#9ca3af] hover:text-[#ecfdf5]'
                    }`}
                  >
                    {lvl === 'ALL' ? 'ALL' : `L${lvl}`}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1 bg-[#080d0b]/85 px-2.5 py-0.5 rounded-lg border border-white/[0.08]">
            <span className="font-sans text-[11px] font-semibold text-[#6b7280] pr-1">
              Min Stars:
            </span>
            {stars.map((st) => {
              const isSelected = filters.minStars === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => onFilterChange({ minStars: st })}
                  className={`px-1.5 py-0.5 rounded font-mono text-[11px] transition-all ${
                    isSelected
                      ? 'text-[#fbbf24] font-bold bg-[#fbbf24]/15'
                      : 'text-[#9ca3af] hover:text-[#fbbf24]'
                  }`}
                >
                  {st === 'ALL' ? 'ALL' : `${st}★`}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
