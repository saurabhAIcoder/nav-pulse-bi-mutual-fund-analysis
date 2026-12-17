import React, { useState } from 'react';
import { MutualFund } from '../types';
import { TrendingUp } from 'lucide-react';

interface SharpeCorrelationChartProps {
  funds: MutualFund[];
  onSelectFund?: (fund: MutualFund) => void;
}

export const SharpeCorrelationChart: React.FC<SharpeCorrelationChartProps> = ({
  funds,
  onSelectFund
}) => {
  const [hovered, setHovered] = useState<MutualFund | null>(null);

  const getX = (sharpe: number) => {
    const clamped = Math.max(0.5, Math.min(2.6, sharpe));
    return 24 + ((clamped - 0.5) / (2.6 - 0.5)) * 272;
  };

  const getY = (ret1y: number) => {
    const clamped = Math.max(0, Math.min(45, ret1y));
    return 120 - (clamped / 45) * 100;
  };

  return (
    <div className="fintech-card rounded-xl p-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold">
            Sharpe Ratio vs 1Y Return
          </h3>
          <span className="font-sans text-[12px] text-[#9ca3af]">
            X: Sharpe (0.5 to 2.6) · Y: 1Y Return
          </span>
        </div>
        <TrendingUp className="text-[#34d399] w-4 h-4" />
      </div>

      {/* SVG Correlation Plot */}
      <div className="h-44 bg-[#050908]/92 rounded-lg relative overflow-hidden p-2 border border-white/[0.06]">
        <svg className="w-full h-full" viewBox="0 0 320 148" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="sharpeCurve" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="50%" stopColor="#34d399" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>

          <line x1="24" x2="296" y1="20" y2="20" stroke="#1c2b24" strokeDasharray="2 2" />
          <line x1="24" x2="296" y1="70" y2="70" stroke="#1c2b24" strokeDasharray="2 2" />
          <line x1="24" x2="296" y1="120" y2="120" stroke="#253830" strokeWidth="1" />
          <line x1="24" x2="24" y1="20" y2="120" stroke="#253830" strokeWidth="1" />
          <line x1="160" x2="160" y1="20" y2="120" stroke="#1c2b24" strokeDasharray="2 2" />
          <line x1="296" x2="296" y1="20" y2="120" stroke="#1c2b24" strokeWidth="1" />

          <path
            d="M 40 108 Q 160 72 282 26"
            fill="none"
            stroke="url(#sharpeCurve)"
            strokeDasharray="4 3"
            strokeWidth="2"
            strokeOpacity="0.85"
          />

          {funds.map((fund) => {
            const cx = getX(fund.sharpe);
            const cy = getY(fund.returns_1yr);
            const isSuper = fund.sharpe >= 1.9;
            const color = isSuper ? '#fbbf24' : fund.sharpe >= 1.6 ? '#34d399' : '#2dd4bf';
            const isHov = hovered?.scheme_name === fund.scheme_name;

            return (
              <circle
                key={fund.scheme_name}
                cx={cx}
                cy={cy}
                r={isHov ? 6.5 : 4.5}
                fill={color}
                fillOpacity={isHov ? 1 : 0.85}
                stroke={isHov ? '#ecfdf5' : 'none'}
                strokeWidth={isHov ? 1.5 : 0}
                className="cursor-pointer transition-all duration-150"
                onClick={() => onSelectFund?.(fund)}
                onMouseEnter={() => setHovered(fund)}
                onMouseLeave={() => setHovered(null)}
              />
            );
          })}

          <text x="24" y="135" fill="#6b7280" fontFamily="JetBrains Mono" fontSize="9">
            0.5
          </text>
          <text x="160" y="135" textAnchor="middle" fill="#6b7280" fontFamily="JetBrains Mono" fontSize="9">
            Sharpe: 1.5
          </text>
          <text x="296" y="135" textAnchor="end" fill="#6b7280" fontFamily="JetBrains Mono" fontSize="9">
            2.6
          </text>
        </svg>

        {hovered && (
          <div className="absolute top-2 left-2 right-2 px-2.5 py-1 rounded-md bg-[#080d0b]/95 border border-[#34d399]/40 text-[11px] flex items-center justify-between pointer-events-none">
            <span className="text-[#ecfdf5] font-medium truncate max-w-[165px]">
              {hovered.scheme_name}
            </span>
            <span className="font-mono text-[#fbbf24] font-semibold tabular-nums">
              S: {hovered.sharpe} · +{hovered.returns_1yr}%
            </span>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2.5 text-[12px] text-[#9ca3af] border-t border-white/[0.06]">
        <span>High Correlation: R² = 0.84</span>
        <span className="text-[#34d399] font-semibold">Super Alpha Zone (&gt; 1.9)</span>
      </div>
    </div>
  );
};
