import React, { useEffect, useRef, useState } from 'react';
import { MutualFund, HorizonType } from '../types';
import {
  Layers,
  TrendingUp,
  LineChart,
  PieChart,
  Scale,
  Percent,
  Landmark,
  ShieldCheck,
  ArrowUpRight,
  ArrowDownRight,
  X,
  Sparkles
} from 'lucide-react';

interface KpiMetricsStripProps {
  funds: MutualFund[];
  isFiltered: boolean;
  activeHorizon: HorizonType;
  onSelectFund?: (fund: MutualFund) => void;
}

type KpiId =
  | 'schemes'
  | 'ret1y'
  | 'ret3y'
  | 'ret5y'
  | 'sharpe'
  | 'ter'
  | 'aum'
  | 'score';

function useAnimatedNumber(target: number, decimals = 1, duration = 620) {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    const startVal = currentRef.current;
    const diff = target - startVal;
    if (Math.abs(diff) < 0.0001) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = startVal + diff * eased;
      currentRef.current = val;
      setDisplay(val);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        currentRef.current = target;
        setDisplay(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return decimals === 0
    ? Math.round(display).toLocaleString()
    : display.toFixed(decimals);
}

interface MiniSparklineProps {
  points: number[];
  stroke: string;
  id: string;
}

const MiniSparkline: React.FC<MiniSparklineProps> = ({ points, stroke, id }) => {
  const width = 96;
  const height = 28;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;

  const coords = points.map((p, idx) => {
    const x = (idx / (points.length - 1)) * (width - 6) + 3;
    const y = height - 4 - ((p - min) / range) * (height - 8);
    return { x, y };
  });

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${height} L ${coords[0].x.toFixed(1)} ${height} Z`;
  const last = coords[coords.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-7 overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.34" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#spark-${id})`} />
      <path
        d={linePath}
        fill="none"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={last.x}
        cy={last.y}
        r="2.4"
        fill={stroke}
        className="drop-shadow-[0_0_4px_currentColor]"
      />
    </svg>
  );
};

export const KpiMetricsStrip: React.FC<KpiMetricsStripProps> = ({
  funds,
  isFiltered,
  activeHorizon,
  onSelectFund
}) => {
  const [selectedKpi, setSelectedKpi] = useState<KpiId | null>(null);

  const count = funds.length;
  const numericCount = isFiltered ? count : 1824;

  const numAvg1Y =
    count > 0 ? funds.reduce((a, b) => a + b.returns_1yr, 0) / count : 0;
  const numAvg3Y =
    count > 0 ? funds.reduce((a, b) => a + b.returns_3yr, 0) / count : 0;
  const numAvg5Y =
    count > 0 ? funds.reduce((a, b) => a + b.returns_5yr, 0) / count : 0;
  const numSharpe =
    count > 0 ? funds.reduce((a, b) => a + b.sharpe, 0) / count : 0;
  const numTer =
    count > 0 ? funds.reduce((a, b) => a + b.expense_ratio, 0) / count : 0;
  const totalAumCr = funds.reduce((a, b) => a + b.fund_size_cr, 0);
  const numAumDisplay = isFiltered ? totalAumCr / 1000 : 52.8;
  const numScore =
    count > 0 ? funds.reduce((a, b) => a + b.fund_score, 0) / count : 0;

  const animCount = useAnimatedNumber(numericCount, 0);
  const anim1Y = useAnimatedNumber(numAvg1Y, 1);
  const anim3Y = useAnimatedNumber(numAvg3Y, 1);
  const anim5Y = useAnimatedNumber(numAvg5Y, 1);
  const animSharpe = useAnimatedNumber(numSharpe, 2);
  const animTer = useAnimatedNumber(numTer, 2);
  const animAum = useAnimatedNumber(numAumDisplay, 1);
  const animScore = useAnimatedNumber(numScore, 1);

  const kpis: {
    id: KpiId;
    label: string;
    value: string;
    unit?: string;
    trend: string;
    trendUp: boolean;
    subLabel: string;
    accentColor: string;
    textColor: string;
    badgeClass: string;
    icon: React.ReactNode;
    spark: number[];
    horizonHighlight?: HorizonType;
  }[] = [
    {
      id: 'schemes',
      label: 'Total Schemes',
      value: animCount,
      trend: '+64 NFO',
      trendUp: true,
      subLabel: 'SEBI Tracked',
      accentColor: '#34d399',
      textColor: 'text-[#ecfdf5]',
      badgeClass: 'text-[#34d399]',
      icon: <Layers className="w-3.5 h-3.5 text-[#34d399]" />,
      spark: [1540, 1595, 1642, 1690, 1738, 1785, 1824]
    },
    {
      id: 'ret1y',
      label: 'Avg 1Y Return',
      value: `${anim1Y}%`,
      trend: '+4.8% BM',
      trendUp: true,
      subLabel: '1Y Average',
      accentColor: '#10b981',
      textColor: 'text-[#34d399]',
      badgeClass: 'text-[#34d399]',
      icon: <TrendingUp className="w-3.5 h-3.5 text-[#34d399]" />,
      spark: [19.4, 21.1, 22.3, 23.7, 24.5, 25.4, Math.max(8, numAvg1Y)],
      horizonHighlight: '1Y'
    },
    {
      id: 'ret3y',
      label: 'Avg 3Y Return',
      value: `${anim3Y}%`,
      trend: '+2.6% QoQ',
      trendUp: true,
      subLabel: 'TRI Post-Tax',
      accentColor: '#2dd4bf',
      textColor: 'text-[#2dd4bf]',
      badgeClass: 'text-[#2dd4bf]',
      icon: <LineChart className="w-3.5 h-3.5 text-[#2dd4bf]" />,
      spark: [15.8, 16.9, 18.0, 19.1, 19.9, 20.6, Math.max(6, numAvg3Y)],
      horizonHighlight: '3Y'
    },
    {
      id: 'ret5y',
      label: 'Avg 5Y Return',
      value: `${anim5Y}%`,
      trend: '+1.8% LT',
      trendUp: true,
      subLabel: '5Y CAGR',
      accentColor: '#fbbf24',
      textColor: 'text-[#fbbf24]',
      badgeClass: 'text-[#fbbf24]',
      icon: <PieChart className="w-3.5 h-3.5 text-[#fbbf24]" />,
      spark: [14.2, 15.5, 16.8, 17.7, 18.6, 19.4, Math.max(6, numAvg5Y)],
      horizonHighlight: '5Y'
    },
    {
      id: 'sharpe',
      label: 'Sharpe Ratio',
      value: animSharpe,
      trend: '+0.22 Alpha',
      trendUp: true,
      subLabel: 'Rf = 6.5%',
      accentColor: '#34d399',
      textColor: 'text-[#6ee7b7]',
      badgeClass: 'text-[#34d399]',
      icon: <Scale className="w-3.5 h-3.5 text-[#34d399]" />,
      spark: [1.38, 1.46, 1.55, 1.64, 1.72, 1.80, Math.max(0.5, numSharpe)]
    },
    {
      id: 'ter',
      label: 'Avg TER',
      value: `${animTer}%`,
      trend: '-18 bps',
      trendUp: false,
      subLabel: 'Direct Plan',
      accentColor: '#f59e0b',
      textColor: 'text-[#fde68a]',
      badgeClass: 'text-[#34d399]',
      icon: <Percent className="w-3.5 h-3.5 text-[#fbbf24]" />,
      spark: [0.85, 0.79, 0.73, 0.68, 0.64, 0.60, Math.max(0.2, numTer)]
    },
    {
      id: 'aum',
      label: 'Aggregate AUM',
      value: isFiltered ? `₹${animAum}k Cr` : `₹${animAum}L Cr`,
      trend: '+21.2% YoY',
      trendUp: true,
      subLabel: 'Vault Pool',
      accentColor: '#10b981',
      textColor: 'text-[#ecfdf5]',
      badgeClass: 'text-[#34d399]',
      icon: <Landmark className="w-3.5 h-3.5 text-[#34d399]" />,
      spark: [37.4, 40.2, 42.9, 45.6, 48.1, 50.5, 52.8]
    },
    {
      id: 'score',
      label: 'Fund Score',
      value: animScore,
      unit: '/100',
      trend: '+3.4 pts',
      trendUp: true,
      subLabel: 'AlphaVault',
      accentColor: '#fbbf24',
      textColor: 'text-[#fbbf24]',
      badgeClass: 'text-[#fbbf24]',
      icon: <ShieldCheck className="w-3.5 h-3.5 text-[#fbbf24]" />,
      spark: [84.1, 85.7, 87.2, 88.6, 89.9, 90.8, Math.max(70, numScore)]
    }
  ];

  const getInsightData = (id: KpiId) => {
    if (funds.length === 0) return null;
    const sortedBy = (fn: (f: MutualFund) => number, asc = false) =>
      [...funds].sort((a, b) => (asc ? fn(a) - fn(b) : fn(b) - fn(a)));

    switch (id) {
      case 'ret1y': {
        const list = sortedBy((f) => f.returns_1yr);
        return {
          title: '1-Year Return Distribution',
          leader: list[0],
          leaderVal: `+${list[0].returns_1yr}%`,
          min: `+${list[list.length - 1].returns_1yr}%`,
          median: `+${list[Math.floor(list.length / 2)].returns_1yr}%`,
          max: `+${list[0].returns_1yr}%`
        };
      }
      case 'ret3y': {
        const list = sortedBy((f) => f.returns_3yr);
        return {
          title: '3-Year CAGR Distribution',
          leader: list[0],
          leaderVal: `+${list[0].returns_3yr}%`,
          min: `+${list[list.length - 1].returns_3yr}%`,
          median: `+${list[Math.floor(list.length / 2)].returns_3yr}%`,
          max: `+${list[0].returns_3yr}%`
        };
      }
      case 'ret5y': {
        const list = sortedBy((f) => f.returns_5yr);
        return {
          title: '5-Year CAGR Distribution',
          leader: list[0],
          leaderVal: `+${list[0].returns_5yr}%`,
          min: `+${list[list.length - 1].returns_5yr}%`,
          median: `+${list[Math.floor(list.length / 2)].returns_5yr}%`,
          max: `+${list[0].returns_5yr}%`
        };
      }
      case 'sharpe': {
        const list = sortedBy((f) => f.sharpe);
        return {
          title: 'Risk-Adjusted Sharpe Spread',
          leader: list[0],
          leaderVal: `${list[0].sharpe}`,
          min: `${list[list.length - 1].sharpe}`,
          median: `${list[Math.floor(list.length / 2)].sharpe}`,
          max: `${list[0].sharpe}`
        };
      }
      case 'ter': {
        const list = sortedBy((f) => f.expense_ratio, true);
        return {
          title: 'Lowest Expense Ratio Advantage',
          leader: list[0],
          leaderVal: `${list[0].expense_ratio}%`,
          min: `${list[0].expense_ratio}%`,
          median: `${list[Math.floor(list.length / 2)].expense_ratio}%`,
          max: `${list[list.length - 1].expense_ratio}%`
        };
      }
      case 'aum': {
        const list = sortedBy((f) => f.fund_size_cr);
        return {
          title: 'Largest Assets Under Management',
          leader: list[0],
          leaderVal: `₹${list[0].fund_size_cr.toLocaleString()} Cr`,
          min: `₹${list[list.length - 1].fund_size_cr.toLocaleString()} Cr`,
          median: `₹${list[Math.floor(list.length / 2)].fund_size_cr.toLocaleString()} Cr`,
          max: `₹${list[0].fund_size_cr.toLocaleString()} Cr`
        };
      }
      case 'score':
      case 'schemes':
      default: {
        const list = sortedBy((f) => f.fund_score);
        return {
          title: id === 'schemes' ? 'Top Quant Scheme in Scope' : 'Composite Quant Score Spread',
          leader: list[0],
          leaderVal: `${list[0].fund_score}/100`,
          min: `${list[list.length - 1].fund_score}`,
          median: `${list[Math.floor(list.length / 2)].fund_score}`,
          max: `${list[0].fund_score}`
        };
      }
    }
  };

  const activeInsight = selectedKpi ? getInsightData(selectedKpi) : null;

  return (
    <div className="flex flex-col gap-2.5">
      <section className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-2.5">
        {kpis.map((kpi) => {
          const isActive = selectedKpi === kpi.id;
          const isHorizonMatch = kpi.horizonHighlight === activeHorizon;

          return (
            <button
              key={kpi.id}
              type="button"
              onClick={() => setSelectedKpi(isActive ? null : kpi.id)}
              className={`fintech-card group text-left rounded-xl p-3 flex flex-col justify-between cursor-pointer transition-all hover:-translate-y-0.5 ${
                isActive
                  ? 'ring-1 ring-[#34d399]/65 shadow-[0_0_24px_rgba(16,185,129,0.22)]'
                  : isHorizonMatch
                  ? 'ring-1 ring-[#fbbf24]/40'
                  : ''
              }`}
              title={`Click to inspect ${kpi.label} distribution`}
            >
              {/* Header row */}
              <div className="flex items-center justify-between gap-1 text-[#9ca3af]">
                <span className="font-sans text-[11px] font-semibold truncate">
                  {kpi.label}
                </span>
                <span className="shrink-0 transition-transform duration-200 group-hover:scale-110">
                  {kpi.icon}
                </span>
              </div>

              {/* Animated Value */}
              <div className="mt-1.5 flex items-baseline gap-1">
                <span
                  className={`font-mono text-[20px] font-bold tabular-nums leading-none ${kpi.textColor}`}
                >
                  {kpi.value}
                </span>
                {kpi.unit && (
                  <span className="text-[#6b7280] font-mono text-[11px] tabular-nums">
                    {kpi.unit}
                  </span>
                )}
              </div>

              {/* Mini Sparkline */}
              <div className="my-1.5">
                <MiniSparkline
                  points={kpi.spark}
                  stroke={kpi.accentColor}
                  id={kpi.id}
                />
              </div>

              {/* Trend & Context */}
              <div className="flex items-center justify-between gap-1 font-mono text-[10px] tabular-nums">
                <span className={`inline-flex items-center gap-0.5 font-semibold ${kpi.badgeClass}`}>
                  {kpi.trendUp ? (
                    <ArrowUpRight className="w-3 h-3" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3" />
                  )}
                  {kpi.trend}
                </span>
                <span className="text-[#6b7280] truncate">{kpi.subLabel}</span>
              </div>
            </button>
          );
        })}
      </section>

      {/* Interactive KPI Breakdown Drawer */}
      {selectedKpi && activeInsight && (
        <div className="fintech-glass-panel rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4 border border-[#34d399]/35 shadow-[0_0_24px_rgba(16,185,129,0.12)]">
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-[#fbbf24] shrink-0" />
            <div>
              <div className="font-['Outfit'] text-[13px] font-semibold text-[#ecfdf5]">
                {activeInsight.title}
              </div>
              <div className="text-[11px] text-[#9ca3af] font-mono tabular-nums flex items-center gap-2 mt-0.5">
                <span>Min: {activeInsight.min}</span>
                <span aria-hidden="true">·</span>
                <span>Median: {activeInsight.median}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#34d399] font-semibold">Max: {activeInsight.max}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-[11px] text-[#6b7280]">Top Scheme in Filter</div>
              <button
                type="button"
                onClick={() => onSelectFund?.(activeInsight.leader)}
                className="font-sans text-[12px] font-semibold text-[#34d399] hover:text-[#6ee7b7] hover:underline"
              >
                {activeInsight.leader.scheme_name} ({activeInsight.leaderVal})
              </button>
            </div>
            <button
              type="button"
              onClick={() => setSelectedKpi(null)}
              className="p-1.5 rounded-lg text-[#9ca3af] hover:text-[#ecfdf5] hover:bg-white/[0.06] transition-colors"
              aria-label="Close KPI Insight"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
