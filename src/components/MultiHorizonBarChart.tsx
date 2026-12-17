import React, { useState } from 'react';
import { MutualFund } from '../types';

interface MultiHorizonBarChartProps {
  funds: MutualFund[];
}

export const MultiHorizonBarChart: React.FC<MultiHorizonBarChartProps> = ({ funds }) => {
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);

  const categories = [
    { key: 'Equity', label: 'Equity', default1Y: 32.5, default3Y: 25.4, default5Y: 23.7 },
    { key: 'Hybrid', label: 'Hybrid', default1Y: 23.8, default3Y: 21.0, default5Y: 22.0 },
    { key: 'Debt', label: 'Debt', default1Y: 8.3, default3Y: 7.5, default5Y: 7.6 },
    { key: 'Solution Oriented', label: 'Solution', default1Y: 23.9, default3Y: 18.7, default5Y: 17.8 },
    { key: 'Other', label: 'Others', default1Y: 27.1, default3Y: 20.9, default5Y: 19.8 }
  ];

  const chartData = categories.map((cat) => {
    const catFunds = funds.filter((f) => f.category === cat.key);
    if (catFunds.length === 0) {
      return {
        label: cat.label,
        r1: cat.default1Y,
        r3: cat.default3Y,
        r5: cat.default5Y
      };
    }
    const r1 = +(catFunds.reduce((a, b) => a + b.returns_1yr, 0) / catFunds.length).toFixed(1);
    const r3 = +(catFunds.reduce((a, b) => a + b.returns_3yr, 0) / catFunds.length).toFixed(1);
    const r5 = +(catFunds.reduce((a, b) => a + b.returns_5yr, 0) / catFunds.length).toFixed(1);
    return {
      label: cat.label,
      r1,
      r3,
      r5
    };
  });

  const maxVal = 38;
  const barHeightMax = 155;

  const getHeight = (val: number) => {
    return Math.max(8, Math.min(barHeightMax, (val / maxVal) * barHeightMax));
  };

  const equityData = chartData.find((c) => c.label === 'Equity');
  const equityAlpha = equityData ? (equityData.r1 - 22.8).toFixed(1) : '+9.7';

  return (
    <div className="fintech-card rounded-xl p-4 flex flex-col justify-between h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5 gap-2">
        <div className="flex flex-col">
          <h2 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold">
            Average Mutual Fund Returns
          </h2>
          <span className="font-sans text-[12px] text-[#9ca3af]">
            AlphaVault Multi-Horizon Matrix across Asset Classes
          </span>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2 rounded-sm bg-[#34d399]" />
            <span className="font-sans text-[11px] font-semibold text-[#9ca3af]">1Y</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2 rounded-sm bg-[#2dd4bf]" />
            <span className="font-sans text-[11px] font-semibold text-[#9ca3af]">3Y</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2.5 h-2 rounded-sm bg-[#fbbf24]" />
            <span className="font-sans text-[11px] font-semibold text-[#9ca3af]">5Y</span>
          </div>
        </div>
      </div>

      {/* Clustered Bars Plot Area */}
      <div className="h-80 flex flex-col justify-end bg-[#050908]/92 rounded-lg p-3 border border-white/[0.06]">
        <svg className="w-full h-full" viewBox="0 0 440 220" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="bar1Y" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="bar3Y" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5eead4" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
            <linearGradient id="bar5Y" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>

          {[10, 20, 30].map((tick) => {
            const gy = 180 - getHeight(tick);
            return (
              <line
                key={tick}
                x1="10"
                x2="430"
                y1={gy}
                y2={gy}
                stroke="#1c2b24"
                strokeDasharray="3 3"
                strokeWidth="1"
              />
            );
          })}

          <line
            x1="10"
            x2="430"
            y1="180"
            y2="180"
            stroke="#253830"
            strokeWidth="1.2"
          />

          {chartData.map((item, idx) => {
            const groupX = 25 + idx * 85;
            const h1 = getHeight(item.r1);
            const h3 = getHeight(item.r3);
            const h5 = getHeight(item.r5);

            const y1 = 180 - h1;
            const y3 = 180 - h3;
            const y5 = 180 - h5;
            const isActive = hoveredCat === item.label;

            return (
              <g
                key={item.label}
                transform={`translate(${groupX}, 0)`}
                onMouseEnter={() => setHoveredCat(item.label)}
                onMouseLeave={() => setHoveredCat(null)}
                className="cursor-pointer"
                opacity={hoveredCat && !isActive ? 0.5 : 1}
              >
                <rect x="0" y={y1} width="16" height={h1} rx="3" fill="url(#bar1Y)" />
                <text
                  x="8"
                  y={y1 - 5}
                  textAnchor="middle"
                  fill="#34d399"
                  fontFamily="JetBrains Mono"
                  fontSize="9"
                  fontWeight="600"
                >
                  {item.r1}%
                </text>

                <rect x="19" y={y3} width="16" height={h3} rx="3" fill="url(#bar3Y)" />
                <text
                  x="27"
                  y={y3 - 5}
                  textAnchor="middle"
                  fill="#2dd4bf"
                  fontFamily="JetBrains Mono"
                  fontSize="9"
                  fontWeight="600"
                >
                  {item.r3}%
                </text>

                <rect x="38" y={y5} width="16" height={h5} rx="3" fill="url(#bar5Y)" />
                <text
                  x="46"
                  y={y5 - 5}
                  textAnchor="middle"
                  fill="#fbbf24"
                  fontFamily="JetBrains Mono"
                  fontSize="9"
                  fontWeight="600"
                >
                  {item.r5}%
                </text>

                <text
                  x="27"
                  y="198"
                  textAnchor="middle"
                  fill={isActive ? '#34d399' : '#ecfdf5'}
                  fontFamily="Plus Jakarta Sans"
                  fontSize="11"
                  fontWeight="600"
                >
                  {item.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Footer Info */}
      <div className="flex items-center justify-between text-[12px] pt-2.5 text-[#9ca3af]">
        <span>Benchmark: BSE 500 TRI (1Y: 22.8%)</span>
        <span className="text-[#34d399] font-mono text-[11px] font-semibold tabular-nums">
          Equity Alpha: {equityAlpha.startsWith('-') ? '' : '+'}{equityAlpha}%
        </span>
      </div>
    </div>
  );
};
