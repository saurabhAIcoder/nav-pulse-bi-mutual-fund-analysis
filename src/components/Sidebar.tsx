import React from 'react';
import { ViewType } from '../types';
import {
  LayoutDashboard,
  CandlestickChart,
  CircleDot,
  BarChart3,
  BadgeCheck,
  Table2,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  totalRowsLoaded?: number;
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  onViewChange,
  totalRowsLoaded = 15420,
  collapsed,
  onToggleCollapse
}) => {
  const navItems: { id: ViewType; label: string; icon: React.ReactNode }[] = [
    {
      id: 'overview-cockpit',
      label: 'Overview Cockpit',
      icon: <LayoutDashboard className="w-[18px] h-[18px]" />
    },
    {
      id: 'performance-matrix',
      label: 'Performance Matrix',
      icon: <CandlestickChart className="w-[18px] h-[18px]" />
    },
    {
      id: 'risk-volatility-scatter',
      label: 'Risk vs Return',
      icon: <CircleDot className="w-[18px] h-[18px]" />
    },
    {
      id: 'amc-peer-comparison',
      label: 'AMC Peer Ranking',
      icon: <BarChart3 className="w-[18px] h-[18px]" />
    },
    {
      id: 'fund-manager-intel',
      label: 'Manager Intel',
      icon: <BadgeCheck className="w-[18px] h-[18px]" />
    },
    {
      id: 'institutional-ledger',
      label: 'Institutional Ledger',
      icon: <Table2 className="w-[18px] h-[18px]" />
    }
  ];

  const activeIndex = Math.max(
    0,
    navItems.findIndex((item) => item.id === currentView)
  );

  return (
    <aside
      className={`fixed left-0 top-0 h-full z-50 flex flex-col justify-between bg-[#050908]/94 backdrop-blur-2xl border-r border-white/[0.08] shadow-[4px_0_32px_rgba(2,6,4,0.72)] transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        collapsed ? 'w-[76px]' : 'w-64'
      }`}
    >
      {/* Top Glow Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#34d399]/50 to-transparent"
      />

      <div className="flex flex-col">
        {/* Brand Header with Custom AlphaVault Logo */}
        <div
          className={`h-14 flex items-center border-b border-white/[0.07] transition-all duration-300 ${
            collapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#34d399]/25 via-[#14b8a6]/15 to-[#fbbf24]/25 flex items-center justify-center border border-[#34d399]/45 shadow-[0_0_16px_rgba(16,185,129,0.24)] shrink-0">
              {/* Custom Diamond Vault SVG Logo */}
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 2.5L21 8.5V15.5L12 21.5L3 15.5V8.5L12 2.5Z"
                  stroke="#34d399"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M8.5 14.5L11.5 9.5L14 12.5L16.5 8.5"
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {!collapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-['Outfit'] font-bold text-[15px] text-[#ecfdf5] tracking-tight leading-none truncate">
                  AlphaVault BI
                </span>
                <span className="font-sans text-[11px] bg-gradient-to-r from-[#34d399] to-[#fbbf24] bg-clip-text text-transparent mt-1 font-semibold tracking-wide truncate">
                  Quant Wealth Engine
                </span>
              </div>
            )}
          </div>

          {!collapsed && (
            <MagneticButton
              onClick={onToggleCollapse}
              type="button"
              flame={false}
              title="Collapse Sidebar"
              aria-label="Collapse Sidebar"
              className="p-1.5 rounded-lg text-[#9ca3af] hover:text-[#34d399] hover:bg-white/[0.06] transition-colors shrink-0"
            >
              <PanelLeftClose className="w-4 h-4" />
            </MagneticButton>
          )}
        </div>

        {/* Expand button when collapsed */}
        {collapsed && (
          <div className="flex justify-center pt-3 pb-1">
            <MagneticButton
              onClick={onToggleCollapse}
              type="button"
              flame={false}
              title="Expand Sidebar"
              aria-label="Expand Sidebar"
              className="p-2 rounded-lg text-[#9ca3af] hover:text-[#34d399] hover:bg-white/[0.06] border border-white/[0.06] transition-colors"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </MagneticButton>
          </div>
        )}

        {/* Section Heading */}
        {!collapsed && (
          <div className="px-4 pt-4 pb-1.5">
            <span className="font-sans text-[11px] text-[#6b7280] font-semibold tracking-wide">
              Portfolio Modules
            </span>
          </div>
        )}

        {/* Nav List */}
        <nav className="relative flex flex-col gap-1.5 mt-1.5 px-2.5">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 w-[3px] h-5 rounded-full bg-gradient-to-b from-[#6ee7b7] via-[#34d399] to-[#fbbf24] shadow-[0_0_10px_#34d399] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] z-20"
            style={{
              transform: `translateY(${activeIndex * 46 + 10}px)`
            }}
          />

          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                title={collapsed ? item.label : undefined}
                type="button"
                className={`group relative flex items-center h-[40px] rounded-xl transition-all duration-200 text-left w-full text-[13px] font-sans overflow-hidden whitespace-nowrap ${
                  collapsed ? 'justify-center px-0' : 'gap-3 px-3'
                } ${
                  isActive
                    ? 'text-[#ecfdf5] font-semibold bg-gradient-to-r from-[#10b981]/20 via-[#14b8a6]/12 to-[#f59e0b]/10 border border-[#34d399]/35 shadow-[inset_0_0_18px_rgba(16,185,129,0.14),0_0_16px_rgba(16,185,129,0.12)]'
                    : 'text-[#9ca3af] hover:text-[#ecfdf5] hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                <span
                  className={`relative z-10 transition-all duration-200 ${
                    isActive
                      ? 'text-[#34d399] drop-shadow-[0_0_8px_rgba(52,211,153,0.65)]'
                      : 'text-[#6b7280] group-hover:text-[#34d399] group-hover:scale-110'
                  } ${!collapsed && isActive ? 'ml-1.5' : ''}`}
                >
                  {item.icon}
                </span>

                {!collapsed && (
                  <span className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 truncate">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Engine Status Bottom Panel */}
      <div
        className={`border-t border-white/[0.07] bg-gradient-to-t from-[#0c1411]/80 to-transparent transition-all ${
          collapsed ? 'p-3 flex flex-col items-center gap-1.5' : 'p-4 flex flex-col gap-1.5'
        }`}
      >
        {collapsed ? (
          <div
            className="flex flex-col items-center gap-1"
            title={`Audit Log Synced · ${totalRowsLoaded.toLocaleString()} Rows Loaded`}
          >
            <span className="w-2 h-2 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399] animate-pulse" />
            <span className="font-mono text-[10px] text-[#9ca3af] tabular-nums">
              {(totalRowsLoaded / 1000).toFixed(1)}k
            </span>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <span className="font-sans text-[11px] text-[#6b7280] font-semibold">
                Vault Sync
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#34d399] tabular-nums">
                <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399] animate-pulse" />
                Live Synced
              </span>
            </div>
            <div className="text-[12px] font-mono text-[#9ca3af] tabular-nums truncate">
              {totalRowsLoaded.toLocaleString()} Log Entries
            </div>
          </>
        )}
      </div>
    </aside>
  );
};
