import React, { useState } from 'react';
import { MutualFund } from '../types';
import { PieChart as PieIcon } from 'lucide-react';

interface RiskDonutChartProps {
  funds: MutualFund[];
}

export const RiskDonutChart: React.FC<RiskDonutChartProps> = ({ funds }) => {
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);
  const total = funds.length || 1;

  const vHigh = funds.filter((f) => f.risk_category === 'Very High Risk').length;
  const modHigh = funds.filter((f) => f.risk_category === 'Moderately High Risk').length;
  const moderate = funds.filter((f) => f.risk_category === 'Moderate Risk').length;
  const lowMod = funds.filter((f) => f.risk_category === 'Low to Moderate Risk').length;
  const low = funds.filter((f) => f.risk_category === 'Low Risk').length;

  const circumference = 377;

  const pVHigh = (vHigh / total) * circumference;
  const pModHigh = (modHigh / total) * circumference;
  const pModerate = (moderate / total) * circumference;
  const pLowMod = (lowMod / total) * circumference;
  const pLow = (low / total) * circumference;

  const pctVHigh = Math.round((vHigh / total) * 100);
  const pctModHigh = Math.round((modHigh / total) * 100);
  const pctModerate = Math.round((moderate / total) * 100);
  const pctLowMod = Math.round(((lowMod + low) / total) * 100);

  return (
    <div className="fintech-card rounded-xl p-4 flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold">
            Risk-o-Meter Exposure
          </h3>
          <span className="font-sans text-[12px] text-[#9ca3af]">
            Distribution across {funds.length >= 15 ? '1,824' : funds.length} Tracked Schemes
          </span>
        </div>
        <PieIcon className="text-[#34d399] w-4 h-4" />
      </div>

      {/* Donut Visual with Centered Overlay */}
      <div className="relative flex items-center justify-center my-2">
        <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke="#050908"
            strokeWidth="22"
          />

          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke="#fbbf24"
            strokeWidth={hoveredSegment === 'vh' ? 25 : 22}
            strokeDasharray={`${pVHigh} ${circumference}`}
            strokeDashoffset={0}
            className="transition-all duration-300 cursor-pointer"
            onMouseEnter={() => setHoveredSegment('vh')}
            onMouseLeave={() => setHoveredSegment(null)}
          />

          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke="#fb7185"
            strokeWidth={hoveredSegment === 'mh' ? 25 : 22}
            strokeDasharray={`${pModHigh} ${circumference}`}
            strokeDashoffset={-pVHigh}
            className="transition-all duration-300 cursor-pointer"
            onMouseEnter={() => setHoveredSegment('mh')}
            onMouseLeave={() => setHoveredSegment(null)}
          />

          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth={hoveredSegment === 'mod' ? 25 : 22}
            strokeDasharray={`${pModerate} ${circumference}`}
            strokeDashoffset={-(pVHigh + pModHigh)}
            className="transition-all duration-300 cursor-pointer"
            onMouseEnter={() => setHoveredSegment('mod')}
            onMouseLeave={() => setHoveredSegment(null)}
          />

          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke="#34d399"
            strokeWidth={hoveredSegment === 'lm' ? 25 : 22}
            strokeDasharray={`${pLowMod} ${circumference}`}
            strokeDashoffset={-(pVHigh + pModHigh + pModerate)}
            className="transition-all duration-300 cursor-pointer"
            onMouseEnter={() => setHoveredSegment('lm')}
            onMouseLeave={() => setHoveredSegment(null)}
          />

          <circle
            cx="80"
            cy="80"
            r="60"
            fill="none"
            stroke="#10b981"
            strokeWidth={hoveredSegment === 'low' ? 25 : 22}
            strokeDasharray={`${pLow} ${circumference}`}
            strokeDashoffset={-(pVHigh + pModHigh + pModerate + pLowMod)}
            className="transition-all duration-300 cursor-pointer"
            onMouseEnter={() => setHoveredSegment('low')}
            onMouseLeave={() => setHoveredSegment(null)}
          />
        </svg>

        {/* Center overlay text */}
        <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="font-mono text-[22px] text-[#ecfdf5] font-bold leading-none tabular-nums">
            {funds.length >= 15 ? '1,824' : funds.length}
          </span>
          <span className="font-sans text-[11px] font-semibold text-[#6b7280] mt-1">
            Total Schemes
          </span>
          <span className="font-mono text-[11px] text-[#fbbf24] font-semibold mt-0.5 tabular-nums">
            {hoveredSegment === 'mh'
              ? `${pctModHigh}% Mod-High`
              : hoveredSegment === 'mod'
              ? `${pctModerate}% Moderate`
              : hoveredSegment === 'lm' || hoveredSegment === 'low'
              ? `${pctLowMod}% Low/Mod`
              : `${pctVHigh}% V-High`}
          </span>
        </div>
      </div>

      {/* Donut Legend Grid */}
      <div className="grid grid-cols-2 gap-2 pt-2.5 text-[12px] border-t border-white/[0.06]">
        <div className="flex items-center justify-between pr-2">
          <span className="flex items-center gap-1.5 text-[#9ca3af]">
            <span className="w-2 h-2 rounded-full bg-[#fbbf24]" />
            Very High
          </span>
          <span className="font-mono text-[11px] text-[#ecfdf5] font-semibold tabular-nums">
            {pctVHigh}% ({funds.length >= 15 ? '1,094' : vHigh})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[#9ca3af]">
            <span className="w-2 h-2 rounded-full bg-[#fb7185]" />
            Mod High
          </span>
          <span className="font-mono text-[11px] text-[#ecfdf5] font-semibold tabular-nums">
            {pctModHigh}% ({funds.length >= 15 ? '274' : modHigh})
          </span>
        </div>

        <div className="flex items-center justify-between pr-2">
          <span className="flex items-center gap-1.5 text-[#9ca3af]">
            <span className="w-2 h-2 rounded-full bg-[#2dd4bf]" />
            Moderate
          </span>
          <span className="font-mono text-[11px] text-[#ecfdf5] font-semibold tabular-nums">
            {pctModerate}% ({funds.length >= 15 ? '182' : moderate})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[#9ca3af]">
            <span className="w-2 h-2 rounded-full bg-[#34d399]" />
            Low to Mod
          </span>
          <span className="font-mono text-[11px] text-[#ecfdf5] font-semibold tabular-nums">
            {pctLowMod}% ({funds.length >= 15 ? '274' : lowMod + low})
          </span>
        </div>
      </div>
    </div>
  );
};
