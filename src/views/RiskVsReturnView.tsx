import React, { useState } from 'react';
import { MutualFund } from '../types';
import { CircleDot, Zap, Compass, Filter } from 'lucide-react';

interface RiskVsReturnViewProps {
  funds: MutualFund[];
  onSelectFund: (fund: MutualFund) => void;
}

export const RiskVsReturnView: React.FC<RiskVsReturnViewProps> = ({
  funds,
  onSelectFund
}) => {
  const [selectedQuadrant, setSelectedQuadrant] = useState<string>('ALL');
  const [xAxisMetric, setXAxisMetric] = useState<'sd' | 'beta'>('sd');
  const [yAxisMetric, setYAxisMetric] = useState<'returns_1yr' | 'returns_3yr' | 'sharpe'>('returns_1yr');
  const [hovered, setHovered] = useState<MutualFund | null>(null);

  const filteredFunds = funds.filter((f) => {
    if (selectedQuadrant === 'ALL') return true;
    const isHighReturn = f.returns_1yr >= 22;
    const isHighRisk = f.sd >= 15;

    if (selectedQuadrant === 'Q1') return isHighReturn && isHighRisk;
    if (selectedQuadrant === 'Q2') return isHighReturn && !isHighRisk;
    if (selectedQuadrant === 'Q3') return !isHighReturn && !isHighRisk;
    if (selectedQuadrant === 'Q4') return !isHighReturn && isHighRisk;
    return true;
  });

  const w = 720;
  const h = 240;
  const pad = { l: 48, r: 24, t: 22, b: 32 };
  const pw = w - pad.l - pad.r;
  const ph = h - pad.t - pad.b;

  const getXVal = (f: MutualFund) => (xAxisMetric === 'sd' ? f.sd : f.beta);
  const getYVal = (f: MutualFund) => f[yAxisMetric];

  const xMin = 0;
  const xMax = xAxisMetric === 'sd' ? 26 : 1.3;
  const yMin = 0;
  const yMax = yAxisMetric === 'sharpe' ? 2.8 : 45;

  const mapX = (val: number) =>
    pad.l + (Math.max(xMin, Math.min(xMax, val)) - xMin) / (xMax - xMin) * pw;
  const mapY = (val: number) =>
    pad.t + (1 - (Math.max(yMin, Math.min(yMax, val)) - yMin) / (yMax - yMin)) * ph;

  return (
    <div className="flex flex-col gap-4">
      <div className="fintech-glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-['Outfit'] text-[18px] text-[#ecfdf5] font-bold flex items-center gap-2">
            <CircleDot className="text-[#34d399] w-5 h-5" />
            Risk vs Return Volatility Studio
          </h2>
          <p className="text-[12px] text-[#9ca3af]">
            Dynamic AlphaVault Matrix with Frontier Curves, Quadrant Diagnostics, and Beta Sensitivities
          </p>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[11px] font-sans text-[#6b7280] font-semibold flex items-center gap-1">
            <Filter className="w-3 h-3" /> Quadrant:
          </span>
          {[
            { id: 'ALL', label: 'All Quadrants' },
            { id: 'Q2', label: 'Q II: Low Risk / High Alpha' },
            { id: 'Q1', label: 'Q I: Aggressive Growth' },
            { id: 'Q3', label: 'Q III: Defensive' },
            { id: 'Q4', label: 'Q IV: Lagging' }
          ].map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setSelectedQuadrant(q.id)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-sans transition-all whitespace-nowrap ${
                selectedQuadrant === q.id
                  ? 'bg-gradient-to-r from-[#34d399] to-[#fbbf24] text-[#040706] font-bold shadow-[0_0_10px_rgba(52,211,153,0.35)]'
                  : 'bg-[#080d0b]/80 text-[#9ca3af] hover:text-[#ecfdf5] border border-white/[0.06]'
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* Axis Configuration Strip */}
      <div className="fintech-glass-panel p-3 rounded-xl flex flex-wrap items-center justify-between gap-3 text-[12px]">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-[#6b7280] font-semibold text-[11px]">X-Axis Metric:</span>
            <button
              type="button"
              onClick={() => setXAxisMetric('sd')}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all ${
                xAxisMetric === 'sd'
                  ? 'bg-[#34d399]/18 text-[#34d399] font-bold border border-[#34d399]/45'
                  : 'text-[#9ca3af] hover:text-[#ecfdf5]'
              }`}
            >
              Standard Deviation (SD %)
            </button>
            <button
              type="button"
              onClick={() => setXAxisMetric('beta')}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all ${
                xAxisMetric === 'beta'
                  ? 'bg-[#34d399]/18 text-[#34d399] font-bold border border-[#34d399]/45'
                  : 'text-[#9ca3af] hover:text-[#ecfdf5]'
              }`}
            >
              Market Beta (β)
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[#6b7280] font-semibold text-[11px]">Y-Axis Metric:</span>
            <button
              type="button"
              onClick={() => setYAxisMetric('returns_1yr')}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all ${
                yAxisMetric === 'returns_1yr'
                  ? 'bg-[#fbbf24]/18 text-[#fbbf24] font-bold border border-[#fbbf24]/45'
                  : 'text-[#9ca3af] hover:text-[#ecfdf5]'
              }`}
            >
              1Y Return (%)
            </button>
            <button
              type="button"
              onClick={() => setYAxisMetric('returns_3yr')}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all ${
                yAxisMetric === 'returns_3yr'
                  ? 'bg-[#fbbf24]/18 text-[#fbbf24] font-bold border border-[#fbbf24]/45'
                  : 'text-[#9ca3af] hover:text-[#ecfdf5]'
              }`}
            >
              3Y CAGR (%)
            </button>
            <button
              type="button"
              onClick={() => setYAxisMetric('sharpe')}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all ${
                yAxisMetric === 'sharpe'
                  ? 'bg-[#fbbf24]/18 text-[#fbbf24] font-bold border border-[#fbbf24]/45'
                  : 'text-[#9ca3af] hover:text-[#ecfdf5]'
              }`}
            >
              Sharpe Ratio
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 text-[#fbbf24] font-mono text-[11px]">
          <Zap className="w-3.5 h-3.5" />
          <span>Interactive Outlier Detection Enabled</span>
        </div>
      </div>

      {/* Live Configurable Scatter Plot */}
      <div className="fintech-card p-4 rounded-xl">
        <div className="relative h-64 bg-[#050908]/92 rounded-lg border border-white/[0.06] p-2">
          <svg className="w-full h-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid meet">
            <line x1={pad.l} x2={w - pad.r} y1={h - pad.b} y2={h - pad.b} stroke="#253830" />
            <line x1={pad.l} x2={pad.l} y1={pad.t} y2={h - pad.b} stroke="#253830" />
            <line
              x1={pad.l}
              x2={w - pad.r}
              y1={pad.t + ph / 2}
              y2={pad.t + ph / 2}
              stroke="#34d399"
              strokeDasharray="4 4"
              strokeOpacity="0.35"
            />
            <line
              x1={pad.l + pw / 2}
              x2={pad.l + pw / 2}
              y1={pad.t}
              y2={h - pad.b}
              stroke="#fbbf24"
              strokeDasharray="4 4"
              strokeOpacity="0.35"
            />

            {filteredFunds.map((f) => {
              const cx = mapX(getXVal(f));
              const cy = mapY(getYVal(f));
              const isHov = hovered?.scheme_name === f.scheme_name;
              const col = f.returns_1yr >= 28 ? '#34d399' : f.sd >= 15 ? '#fbbf24' : '#2dd4bf';
              return (
                <circle
                  key={f.scheme_name}
                  cx={cx}
                  cy={cy}
                  r={isHov ? 9 : 6}
                  fill={col}
                  fillOpacity={isHov ? 1 : 0.8}
                  stroke={isHov ? '#ecfdf5' : col}
                  strokeWidth={isHov ? 2 : 1}
                  className="cursor-pointer transition-all"
                  onClick={() => onSelectFund(f)}
                  onMouseEnter={() => setHovered(f)}
                  onMouseLeave={() => setHovered(null)}
                />
              );
            })}

            <text x={w / 2} y={h - 6} textAnchor="middle" fill="#9ca3af" fontFamily="JetBrains Mono" fontSize="10">
              {xAxisMetric === 'sd' ? 'Standard Deviation (%)' : 'Market Beta (β)'}
            </text>
            <text x={14} y={h / 2} textAnchor="middle" fill="#9ca3af" fontFamily="JetBrains Mono" fontSize="10" transform={`rotate(-90 14 ${h / 2})`}>
              {yAxisMetric === 'sharpe' ? 'Sharpe' : yAxisMetric === 'returns_3yr' ? '3Y CAGR %' : '1Y Return %'}
            </text>
          </svg>

          {hovered && (
            <div className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-[#080d0b]/95 border border-[#34d399]/45 text-[11px] font-mono pointer-events-none">
              <div className="text-[#34d399] font-semibold">{hovered.scheme_name}</div>
              <div className="text-[#ecfdf5] tabular-nums">
                {xAxisMetric === 'sd' ? `SD: ${hovered.sd}%` : `Beta: ${hovered.beta}`} ·{' '}
                {yAxisMetric === 'sharpe'
                  ? `Sharpe: ${hovered.sharpe}`
                  : `${yAxisMetric === 'returns_3yr' ? '3Y' : '1Y'}: +${hovered[yAxisMetric]}%`}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Grid of 4 Quadrant Analysis Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="fintech-card p-3.5 rounded-xl">
          <div className="flex items-center justify-between mb-1">
            <span className="font-sans text-[11px] font-bold text-[#34d399]">Quadrant II (Alpha Stars)</span>
            <span className="font-mono text-[11px] text-[#ecfdf5]">Low SD / High Ret</span>
          </div>
          <p className="text-[11px] text-[#9ca3af]">
            WhiteOak Capital Flexi Cap, HDFC Balanced Advantage, ICICI Pru Multi-Asset. Consistent risk-adjusted compounding above Sharpe 1.85.
          </p>
        </div>

        <div className="fintech-card p-3.5 rounded-xl">
          <div className="flex items-center justify-between mb-1">
            <span className="font-sans text-[11px] font-bold text-[#fbbf24]">Quadrant I (Aggressive)</span>
            <span className="font-mono text-[11px] text-[#ecfdf5]">High SD / High Ret</span>
          </div>
          <p className="text-[11px] text-[#9ca3af]">
            Invesco India Midcap Fund, HSBC Small Cap Direct, Edelweiss Mid Cap. Captures high beta cyclical upside.
          </p>
        </div>

        <div className="fintech-card p-3.5 rounded-xl">
          <div className="flex items-center justify-between mb-1">
            <span className="font-sans text-[11px] font-bold text-[#2dd4bf]">Quadrant III (Defensive)</span>
            <span className="font-mono text-[11px] text-[#ecfdf5]">Low SD / Mod Ret</span>
          </div>
          <p className="text-[11px] text-[#9ca3af]">
            SBI Magnum Medium Duration, ABSL Corporate Bond Fund, Kotak Liquid Direct. Low drawdown ballast for core portfolios.
          </p>
        </div>

        <div className="fintech-card p-3.5 rounded-xl">
          <div className="flex items-center justify-between mb-1">
            <span className="font-sans text-[11px] font-bold text-[#fb7185]">Quadrant IV (Watchlist)</span>
            <span className="font-mono text-[11px] text-[#ecfdf5]">High SD / Low Ret</span>
          </div>
          <p className="text-[11px] text-[#9ca3af]">
            Underperforming cyclical exposures requiring tactical rebalancing toward high-Sharpe core funds.
          </p>
        </div>
      </div>

      {/* Filtered Outliers Table */}
      <div className="fintech-card p-4 rounded-xl">
        <h3 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-semibold mb-3 flex items-center gap-2">
          <Compass className="w-4 h-4 text-[#34d399]" />
          Funds in Selected Risk-Return Quadrant ({filteredFunds.length} Funds)
        </h3>

        <div className="overflow-x-auto custom-scrollbar rounded-lg border border-white/[0.06]">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-[#050908] text-[#9ca3af] font-sans text-[11px] font-semibold border-b border-white/[0.08]">
              <tr>
                <th className="p-2.5">Fund Name</th>
                <th className="p-2.5">Category</th>
                <th className="p-2.5 text-right">Std Dev (%)</th>
                <th className="p-2.5 text-right">Beta (β)</th>
                <th className="p-2.5 text-right text-[#34d399]">1Y Return</th>
                <th className="p-2.5 text-right text-[#2dd4bf]">Sharpe</th>
                <th className="p-2.5 text-right">Sortino</th>
                <th className="p-2.5 text-right">AUM (₹ Cr)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05] font-sans text-[12px]">
              {filteredFunds.map((f) => (
                <tr
                  key={f.scheme_name}
                  onClick={() => onSelectFund(f)}
                  data-interactive="true"
                  className="hover:bg-[#162520]/60 cursor-pointer transition-colors"
                >
                  <td className="p-2.5 font-medium text-[#ecfdf5]">{f.scheme_name}</td>
                  <td className="p-2.5 text-[#9ca3af]">{f.sub_category}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] tabular-nums">{f.sd}%</td>
                  <td className="p-2.5 text-right font-mono text-[11px] tabular-nums">{f.beta}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] font-bold text-[#34d399] tabular-nums">
                    +{f.returns_1yr}%
                  </td>
                  <td className="p-2.5 text-right font-mono text-[11px] font-bold text-[#2dd4bf] tabular-nums">
                    {f.sharpe}
                  </td>
                  <td className="p-2.5 text-right font-mono text-[11px] tabular-nums">{f.sortino}</td>
                  <td className="p-2.5 text-right font-mono text-[11px] tabular-nums">₹{f.fund_size_cr.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
