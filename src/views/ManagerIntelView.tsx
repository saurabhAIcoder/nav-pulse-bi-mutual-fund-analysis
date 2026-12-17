import React from 'react';
import { MutualFund } from '../types';
import { BadgeCheck, Sparkles } from 'lucide-react';

interface ManagerIntelViewProps {
  funds: MutualFund[];
  onSelectFund: (fund: MutualFund) => void;
}

export const ManagerIntelView: React.FC<ManagerIntelViewProps> = ({
  funds,
  onSelectFund
}) => {
  const managers = [
    {
      name: 'Aditya Khemani',
      amc: 'Invesco Mutual Fund',
      tenure: '17+ Years',
      careerAlpha: '+12.15%',
      aumManaged: '₹41,200 Cr',
      philosophy: 'Bottom-up earnings compounders with strict balance sheet quality and scalable mid-cap leadership.',
      topFund: 'Invesco India Midcap Fund',
      sharpe: 2.16,
      rating: 5
    },
    {
      name: 'Venugopal Manghat',
      amc: 'HSBC Mutual Fund',
      tenure: '22+ Years',
      careerAlpha: '+14.20%',
      aumManaged: '₹36,800 Cr',
      philosophy: 'Emerging small-cap growth leaders benefiting from domestic capex cycles and rising market share.',
      topFund: 'HSBC Small Cap Direct',
      sharpe: 2.19,
      rating: 5
    },
    {
      name: 'Ramesh Mantri',
      amc: 'WhiteOak Capital',
      tenure: '19+ Years',
      careerAlpha: '+8.70%',
      aumManaged: '₹28,500 Cr',
      philosophy: 'OpcoFinco valuation discipline focusing on cash-flow efficiency, ROIC durability, and governance.',
      topFund: 'WhiteOak Capital Flexi Cap',
      sharpe: 1.98,
      rating: 5
    },
    {
      name: 'Trideep Bhattacharya',
      amc: 'Edelweiss AMC',
      tenure: '16+ Years',
      careerAlpha: '+10.65%',
      aumManaged: '₹31,400 Cr',
      philosophy: 'FAIR investment framework balancing secular growth tailwinds with disciplined valuation comfort.',
      topFund: 'Edelweiss Mid Cap Direct',
      sharpe: 2.01,
      rating: 5
    },
    {
      name: 'Devender Singhal',
      amc: 'Kotak Mahindra',
      tenure: '18+ Years',
      careerAlpha: '+9.40%',
      aumManaged: '₹52,900 Cr',
      philosophy: 'Balanced multi-cap allocation combining large-cap stability with tactical mid-and-small-cap alpha.',
      topFund: 'Kotak Multicap Fund',
      sharpe: 1.95,
      rating: 5
    },
    {
      name: 'Gopal Agrawal',
      amc: 'HDFC AMC',
      tenure: '21+ Years',
      careerAlpha: '+6.85%',
      aumManaged: '₹98,450 Cr',
      philosophy: 'Dynamic counter-cyclical equity-debt rebalancing engineered for steady compounding and drawdown control.',
      topFund: 'HDFC Balanced Advantage',
      sharpe: 1.93,
      rating: 5
    }
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="fintech-glass-panel p-4 rounded-xl">
        <h2 className="font-['Outfit'] text-[18px] text-[#ecfdf5] font-bold flex items-center gap-2">
          <BadgeCheck className="text-[#34d399] w-5 h-5" />
          Fund Manager Intelligence &amp; Alpha Track Record
        </h2>
        <p className="text-[12px] text-[#9ca3af]">
          AlphaVault Manager tenure, historical alpha generation against benchmarks, and investment doctrine
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {managers.map((mgr) => {
          const associatedFund = funds.find((f) => f.scheme_name === mgr.topFund);

          return (
            <div
              key={mgr.name}
              className="fintech-card p-4 rounded-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#34d399]/25 to-[#fbbf24]/25 border border-[#34d399]/40 flex items-center justify-center text-[#34d399] font-bold text-[13px]">
                      {mgr.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-['Outfit'] text-[15px] text-[#ecfdf5] font-bold leading-none">
                        {mgr.name}
                      </h3>
                      <span className="text-[11px] text-[#9ca3af]">{mgr.amc}</span>
                    </div>
                  </div>
                  <span className="text-[#fbbf24] font-mono text-[12px] font-bold">
                    {'★'.repeat(mgr.rating)}
                  </span>
                </div>

                <p className="text-[12px] text-[#9ca3af] mt-3 italic leading-relaxed line-clamp-2">
                  "{mgr.philosophy}"
                </p>

                <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-white/[0.06] text-[11px] font-sans">
                  <div>
                    <span className="text-[#6b7280]">Tenure:</span>{' '}
                    <span className="font-mono text-[#ecfdf5] font-semibold tabular-nums">{mgr.tenure}</span>
                  </div>
                  <div>
                    <span className="text-[#6b7280]">Career Alpha:</span>{' '}
                    <span className="font-mono text-[#34d399] font-bold tabular-nums">{mgr.careerAlpha}</span>
                  </div>
                  <div>
                    <span className="text-[#6b7280]">AUM:</span>{' '}
                    <span className="font-mono text-[#ecfdf5] tabular-nums">{mgr.aumManaged}</span>
                  </div>
                  <div>
                    <span className="text-[#6b7280]">Avg Sharpe:</span>{' '}
                    <span className="font-mono text-[#fbbf24] font-bold tabular-nums">{mgr.sharpe}</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-[11px] text-[#6b7280]">Top Scheme:</span>
                <button
                  type="button"
                  onClick={() => associatedFund && onSelectFund(associatedFund)}
                  className="text-[11px] text-[#34d399] hover:underline font-semibold flex items-center gap-1 truncate max-w-[190px]"
                  title={mgr.topFund}
                >
                  <Sparkles className="w-3 h-3 text-[#fbbf24] shrink-0" />
                  <span className="truncate">{mgr.topFund}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
