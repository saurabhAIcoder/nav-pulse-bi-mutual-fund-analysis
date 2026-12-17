import React, { useState } from 'react';
import { MutualFund } from '../types';

interface RiskScatterChartProps {
  funds: MutualFund[];
  onSelectFund: (fund: MutualFund) => void;
}

export const RiskScatterChart: React.FC<RiskScatterChartProps> = ({
  funds,
  onSelectFund
}) => {
  const [hoveredFund, setHoveredFund] = useState<{
    fund: MutualFund;
    x: number;
    y: number;
  } | null>(null);

  const width = 620;
  const height = 280;
  const padding = { left: 45, right: 25, top: 30, bottom: 40 };

  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  const minSd = 0;
  const maxSd = 26;
  const minRet = 0;
  const maxRet = 46;

  const getX = (sd: number) => {
    const clamped = Math.max(minSd, Math.min(maxSd, sd));
    return padding.left + ((clamped - minSd) / (maxSd - minSd)) * plotWidth;
  };

  const getY = (ret: number) => {
    const clamped = Math.max(minRet, Math.min(maxRet, ret));
    return padding.top + (1 - (clamped - minRet) / (maxRet - minRet)) * plotHeight;
  };

  const getRadius = (aum: number) => {
    const minAum = 4000;
    const maxAum = 85000;
    const norm = Math.max(0, Math.min(1, (aum - minAum) / (maxAum - minAum)));
    return 8 + norm * 8;
  };

  const getColor = (risk: string) => {
    switch (risk) {
      case 'Very High Risk':
        return '#fbbf24';
      case 'Moderately High Risk':
        return '#fb7185';
      case 'Moderate Risk':
        return '#2dd4bf';
      case 'Low to Moderate Risk':
      case 'Low Risk':
      default:
        return '#34d399';
    }
  };

  return (
    <div className="fintech-card rounded-xl p-4 flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5 gap-2">
        <div className="flex flex-col">
          <h2 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold">
            Risk vs 1Y Return (sd vs returns_1yr)
          </h2>
          <span className="font-sans text-[12px] text-[#9ca3af]">
            AlphaVault Alpha Matrix · Bubble Size = Fund Size (₹ Cr) · Color = Risk Category
          </span>
        </div>
        <span className="px-2.5 py-1 rounded-lg bg-[#080d0b]/85 text-[#34d399] font-mono text-[11px] font-semibold border border-[#34d399]/25 whitespace-nowrap shrink-0">
          Zone: Alpha Quadrant
        </span>
      </div>

      {/* Scatter Chart Plot Area */}
      <div className="relative w-full h-80 bg-[#050908]/92 rounded-lg p-2 flex flex-col justify-between overflow-hidden border border-white/[0.06]">
        {/* Quadrant Watermarks */}
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 pointer-events-none opacity-30">
          <div className="border-r border-b border-white/[0.07] flex items-start justify-start p-2.5">
            <span className="font-sans text-[10px] font-semibold text-[#34d399]">
              Quadrant II: Low Risk / High Return (Alpha)
            </span>
          </div>
          <div className="border-b border-white/[0.07] flex items-start justify-end p-2.5">
            <span className="font-sans text-[10px] font-semibold text-[#fbbf24]">
              Quadrant I: Aggressive Growth
            </span>
          </div>
          <div className="border-r border-white/[0.07] flex items-end justify-start p-2.5">
            <span className="font-sans text-[10px] font-semibold text-[#6b7280]">
              Quadrant III: Conservative / Defensive
            </span>
          </div>
          <div className="flex items-end justify-end p-2.5">
            <span className="font-sans text-[10px] font-semibold text-[#fb7185]">
              Quadrant IV: High Volatility Lag
            </span>
          </div>
        </div>

        {/* SVG Scatter Plot */}
        <svg
          className="w-full h-full relative z-10"
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <filter id="bubbleGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Horizontal Grid lines */}
          {[40, 30, 20, 10, 0].map((val) => {
            const y = getY(val);
            return (
              <g key={`y-grid-${val}`}>
                <line
                  x1={padding.left}
                  x2={width - padding.right}
                  y1={y}
                  y2={y}
                  stroke="#1c2b24"
                  strokeDasharray={val === 0 ? undefined : '3 3'}
                  strokeWidth={val === 0 ? 1.5 : 1}
                />
                <text
                  x={padding.left - 8}
                  y={y + 3}
                  textAnchor="end"
                  fill="#6b7280"
                  fontFamily="JetBrains Mono"
                  fontSize="10"
                >
                  {val}%
                </text>
              </g>
            );
          })}

          {/* Vertical Grid lines */}
          {[5, 10, 15, 20, 25].map((sdVal) => {
            const x = getX(sdVal);
            const isMedian = sdVal === 15;
            return (
              <g key={`x-grid-${sdVal}`}>
                <line
                  x1={x}
                  x2={x}
                  y1={padding.top}
                  y2={height - padding.bottom}
                  stroke={isMedian ? '#34d399' : '#1c2b24'}
                  strokeDasharray={isMedian ? '4 4' : '3 3'}
                  strokeWidth={isMedian ? 1.5 : 1}
                  strokeOpacity={isMedian ? 0.55 : 1}
                />
                <text
                  x={x}
                  y={height - padding.bottom + 16}
                  textAnchor="middle"
                  fill={isMedian ? '#34d399' : '#6b7280'}
                  fontFamily="JetBrains Mono"
                  fontSize="10"
                  fontWeight={isMedian ? 'bold' : 'normal'}
                >
                  {isMedian ? '15% (Median SD)' : `${sdVal}%`}
                </text>
              </g>
            );
          })}

          {/* Median Return horizontal divider */}
          <line
            x1={padding.left}
            x2={width - padding.right}
            y1={getY(22)}
            y2={getY(22)}
            stroke="#fbbf24"
            strokeDasharray="4 4"
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />

          {/* Fund Scatter Nodes */}
          {funds.map((fund) => {
            const cx = getX(fund.sd);
            const cy = getY(fund.returns_1yr);
            const r = getRadius(fund.fund_size_cr);
            const color = getColor(fund.risk_category);
            const isHovered = hoveredFund?.fund.scheme_name === fund.scheme_name;

            return (
              <g
                key={fund.scheme_name}
                className="cursor-pointer"
                onClick={() => onSelectFund(fund)}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.ownerSVGElement?.getBoundingClientRect();
                  if (rect) {
                    setHoveredFund({
                      fund,
                      x: e.clientX - rect.left,
                      y: e.clientY - rect.top
                    });
                  }
                }}
                onMouseLeave={() => setHoveredFund(null)}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={isHovered ? r + 6 : r + 2.5}
                  fill="none"
                  stroke={color}
                  strokeOpacity={isHovered ? 0.95 : 0.38}
                  strokeWidth={isHovered ? 2 : 1.2}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={color}
                  fillOpacity={isHovered ? 0.98 : 0.8}
                  filter={isHovered ? 'url(#bubbleGlow)' : undefined}
                />
              </g>
            );
          })}
        </svg>

        {/* Floating Dynamic Tooltip */}
        {hoveredFund && (
          <div
            className="absolute z-30 p-3 bg-[#080d0b]/95 backdrop-blur-xl rounded-xl shadow-2xl pointer-events-none text-[#ecfdf5] border border-[#34d399]/45 min-w-[230px]"
            style={{
              left: `${Math.min(hoveredFund.x + 15, width - 250)}px`,
              top: `${Math.max(10, hoveredFund.y - 45)}px`
            }}
          >
            <div className="font-['Outfit'] text-[13px] text-[#34d399] font-semibold truncate leading-tight">
              {hoveredFund.fund.scheme_name}
            </div>
            <div className="text-[11px] text-[#9ca3af] mt-0.5 truncate">
              {hoveredFund.fund.amc_name} · {hoveredFund.fund.sub_category}
            </div>
            <div className="grid grid-cols-2 gap-1.5 mt-2 pt-1.5 border-t border-white/[0.08] font-mono text-[11px] tabular-nums">
              <div>
                1Y Ret: <span className="text-[#34d399] font-bold">+{hoveredFund.fund.returns_1yr}%</span>
              </div>
              <div>
                Std Dev: <span className="text-[#ecfdf5]">{hoveredFund.fund.sd}%</span>
              </div>
              <div>
                Sharpe: <span className="text-[#fbbf24] font-bold">{hoveredFund.fund.sharpe}</span>
              </div>
              <div>
                AUM: <span className="text-[#ecfdf5]">₹{hoveredFund.fund.fund_size_cr.toLocaleString()} Cr</span>
              </div>
            </div>
            <div className="mt-1.5 text-[10px] text-[#fbbf24] font-medium text-right">
              Click bubble for scorecard drilldown
            </div>
          </div>
        )}
      </div>

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center justify-between text-[12px] pt-2.5 text-[#9ca3af]">
        <div className="flex items-center gap-3.5 flex-wrap">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#fbbf24] shadow-[0_0_8px_#fbbf24]" />
            <span>Very High Risk</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#fb7185] shadow-[0_0_8px_#fb7185]" />
            <span>Moderately High</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#2dd4bf] shadow-[0_0_8px_#2dd4bf]" />
            <span>Moderate</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399]" />
            <span>Low / Debt</span>
          </div>
        </div>
        <span className="font-mono text-[11px] text-[#6b7280]">Hover bubble for drilldown metrics</span>
      </div>
    </div>
  );
};
