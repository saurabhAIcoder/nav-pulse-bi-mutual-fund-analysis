import React from 'react';
import { MutualFund, FilterState } from '../types';
import { SlicersConsole } from '../components/SlicersConsole';
import { InstitutionalLedgerTable } from '../components/InstitutionalLedgerTable';
import { Table2 } from 'lucide-react';

interface InstitutionalLedgerViewProps {
  funds: MutualFund[];
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  onSelectFund: (fund: MutualFund) => void;
}

export const InstitutionalLedgerView: React.FC<InstitutionalLedgerViewProps> = ({
  funds,
  filters,
  onFilterChange,
  onResetFilters,
  onSelectFund
}) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="fintech-glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-['Outfit'] text-[18px] text-[#ecfdf5] font-bold flex items-center gap-2">
            <Table2 className="text-[#34d399] w-5 h-5" />
            Institutional Ledger &amp; Regulatory Data Room
          </h2>
          <p className="text-[12px] text-[#9ca3af]">
            AlphaVault 26-column SEBI compliance, audit log metrics, expense ratios, and historical CAGR data
          </p>
        </div>
      </div>

      <SlicersConsole
        filters={filters}
        onFilterChange={onFilterChange}
        onResetFilters={onResetFilters}
      />

      <InstitutionalLedgerTable
        funds={funds}
        searchQuery={filters.search}
        onSearchChange={(search) => onFilterChange({ search })}
        onSelectFund={onSelectFund}
      />
    </div>
  );
};
