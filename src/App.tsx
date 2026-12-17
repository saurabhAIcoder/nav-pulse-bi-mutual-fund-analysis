/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { MutualFund, ViewType, FilterState } from './types';
import { initialFundsDataset } from './data/mockFunds';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { FundDetailModal } from './components/FundDetailModal';
import { FireCursorSystem } from './components/FireCursorSystem';
import { OverviewCockpit } from './views/OverviewCockpit';
import { PerformanceMatrixView } from './views/PerformanceMatrixView';
import { RiskVsReturnView } from './views/RiskVsReturnView';
import { AmcPeerRankingView } from './views/AmcPeerRankingView';
import { ManagerIntelView } from './views/ManagerIntelView';
import { InstitutionalLedgerView } from './views/InstitutionalLedgerView';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('overview-cockpit');
  const [selectedFund, setSelectedFund] = useState<MutualFund | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [cursorFxEnabled, setCursorFxEnabled] = useState(true);

  const initialFilters: FilterState = {
    amc: 'ALL',
    category: 'ALL',
    subCategory: 'ALL',
    manager: 'ALL',
    riskBand: 'ALL',
    riskLevel: 'ALL',
    minStars: 'ALL',
    search: '',
    activeHorizon: '3Y'
  };

  const [filters, setFilters] = useState<FilterState>(initialFilters);

  const handleFilterChange = (updates: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updates }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  const filteredFunds = useMemo(() => {
    return initialFundsDataset.filter((fund) => {
      if (filters.amc !== 'ALL' && fund.amc_name !== filters.amc) {
        return false;
      }
      if (filters.category !== 'ALL' && fund.category !== filters.category) {
        return false;
      }
      if (filters.subCategory !== 'ALL' && fund.sub_category !== filters.subCategory) {
        return false;
      }
      if (filters.manager !== 'ALL' && fund.fund_manager !== filters.manager) {
        return false;
      }
      if (filters.riskBand !== 'ALL' && fund.risk_category !== filters.riskBand) {
        return false;
      }
      if (filters.riskLevel !== 'ALL' && String(fund.risk_level) !== filters.riskLevel) {
        return false;
      }
      if (filters.minStars !== 'ALL' && fund.rating < Number(filters.minStars)) {
        return false;
      }
      if (filters.search.trim() !== '') {
        const query = filters.search.toLowerCase();
        const matchesName = fund.scheme_name.toLowerCase().includes(query);
        const matchesAmc = fund.amc_name.toLowerCase().includes(query);
        const matchesManager = fund.fund_manager.toLowerCase().includes(query);
        const matchesSubCat = fund.sub_category.toLowerCase().includes(query);
        if (!matchesName && !matchesAmc && !matchesManager && !matchesSubCat) {
          return false;
        }
      }
      return true;
    });
  }, [filters]);

  return (
    <div className="fintech-ambient-bg text-[#ecfdf5] font-sans antialiased min-h-screen">
      {/* Custom Fire Cursor, Particle Trail & Click Ripples */}
      <FireCursorSystem enabled={cursorFxEnabled} />

      {/* 1. Left Fixed Collapsible Navigation Sidebar */}
      <Sidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        totalRowsLoaded={15420}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />

      {/* 2. Main Workspace Layout */}
      <div
        className={`flex flex-col min-h-screen transition-[padding-left] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          sidebarCollapsed ? 'pl-[76px]' : 'pl-64'
        }`}
      >
        {/* Top Fixed Glass Header */}
        <Header
          filters={filters}
          onFilterChange={handleFilterChange}
          onResetFilters={handleResetFilters}
          sidebarCollapsed={sidebarCollapsed}
          cursorFxEnabled={cursorFxEnabled}
          onToggleCursorFx={() => setCursorFxEnabled((prev) => !prev)}
        />

        {/* Dynamic Main Analytical Canvas */}
        <main className="w-full pt-[116px] px-4 pb-8 flex-1">
          {currentView === 'overview-cockpit' && (
            <OverviewCockpit
              funds={filteredFunds}
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              onSelectFund={setSelectedFund}
            />
          )}

          {currentView === 'performance-matrix' && (
            <PerformanceMatrixView
              funds={filteredFunds}
              onSelectFund={setSelectedFund}
            />
          )}

          {currentView === 'risk-volatility-scatter' && (
            <RiskVsReturnView
              funds={filteredFunds}
              onSelectFund={setSelectedFund}
            />
          )}

          {currentView === 'amc-peer-comparison' && (
            <AmcPeerRankingView
              funds={filteredFunds}
              onSelectFund={setSelectedFund}
            />
          )}

          {currentView === 'fund-manager-intel' && (
            <ManagerIntelView
              funds={filteredFunds}
              onSelectFund={setSelectedFund}
            />
          )}

          {currentView === 'institutional-ledger' && (
            <InstitutionalLedgerView
              funds={filteredFunds}
              filters={filters}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
              onSelectFund={setSelectedFund}
            />
          )}
        </main>
      </div>

      {/* Drill-through modal */}
      <FundDetailModal
        fund={selectedFund}
        onClose={() => setSelectedFund(null)}
      />
    </div>
  );
}
