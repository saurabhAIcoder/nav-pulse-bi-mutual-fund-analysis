import React from 'react';
import { MutualFund, FilterState } from '../types';
import { SlicersConsole } from '../components/SlicersConsole';
import { KpiMetricsStrip } from '../components/KpiMetricsStrip';
import { RiskScatterChart } from '../components/RiskScatterChart';
import { MultiHorizonBarChart } from '../components/MultiHorizonBarChart';
import { TopFundsScoreChart } from '../components/TopFundsScoreChart';
import { RiskDonutChart } from '../components/RiskDonutChart';
import { AmcReturnChart } from '../components/AmcReturnChart';
import { SharpeCorrelationChart } from '../components/SharpeCorrelationChart';
import { RatingDistributionChart } from '../components/RatingDistributionChart';
import { CategoryScoreChart } from '../components/CategoryScoreChart';
import { InstitutionalLedgerTable } from '../components/InstitutionalLedgerTable';

interface OverviewCockpitProps {
  funds: MutualFund[];
  filters: FilterState;
  onFilterChange: (filters: Partial<FilterState>) => void;
  onResetFilters: () => void;
  onSelectFund: (fund: MutualFund) => void;
}

export const OverviewCockpit: React.FC<OverviewCockpitProps> = ({
  funds,
  filters,
  onFilterChange,
  onResetFilters,
  onSelectFund
}) => {
  const isFiltered =
    filters.amc !== 'ALL' ||
    filters.category !== 'ALL' ||
    filters.subCategory !== 'ALL' ||
    filters.manager !== 'ALL' ||
    filters.riskBand !== 'ALL' ||
    filters.riskLevel !== 'ALL' ||
    filters.minStars !== 'ALL' ||
    filters.search.trim() !== '';

  return (
    <div className="flex flex-col w-full gap-3.5">
      {/* 1. Top Slicers Console */}
      <SlicersConsole
        filters={filters}
        onFilterChange={onFilterChange}
        onResetFilters={onResetFilters}
      />

      {/* 2. 8-Tile DAX KPI Metric Strip */}
      <KpiMetricsStrip
        funds={funds}
        isFiltered={isFiltered}
        activeHorizon={filters.activeHorizon}
        onSelectFund={onSelectFund}
      />

      {/* 3. Middle Analytical Section: Scatter & Clustered Multi-Horizon */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-3.5 items-stretch">
        <div className="xl:col-span-7">
          <RiskScatterChart funds={funds} onSelectFund={onSelectFund} />
        </div>
        <div className="xl:col-span-5">
          <MultiHorizonBarChart funds={funds} />
        </div>
      </section>

      {/* 4. Lower Analytical Section: Top 10 by Score, Risk-o-Meter Donut, AMC Return */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 items-stretch">
        <TopFundsScoreChart funds={funds} onSelectFund={onSelectFund} />
        <RiskDonutChart funds={funds} />
        <AmcReturnChart
          funds={funds}
          onSelectAmc={(amc) => onFilterChange({ amc })}
        />
      </section>

      {/* 5. Supplementary Visuals Row: Sharpe Correlation, Rating Bell Curve, Category Score */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 items-stretch">
        <SharpeCorrelationChart funds={funds} onSelectFund={onSelectFund} />
        <RatingDistributionChart
          funds={funds}
          onSelectRating={(r) => onFilterChange({ minStars: r })}
        />
        <CategoryScoreChart
          funds={funds}
          onSelectCategory={(cat) => onFilterChange({ category: cat })}
        />
      </section>

      {/* 6. Institutional Ledger & Performance Scorecard Table */}
      <InstitutionalLedgerTable
        funds={funds}
        searchQuery={filters.search}
        onSearchChange={(search) => onFilterChange({ search })}
        onSelectFund={onSelectFund}
      />
    </div>
  );
};
