import React from 'react';
import { MutualFund } from '../types';
import { X, CheckCircle2, ShieldAlert } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

interface FundDetailModalProps {
  fund: MutualFund | null;
  onClose: () => void;
}

export const FundDetailModal: React.FC<FundDetailModalProps> = ({ fund, onClose }) => {
  if (!fund) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#040605]/82 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="fintech-glass-panel border border-[#34d399]/35 rounded-2xl p-6 max-w-2xl w-full mx-4 shadow-[0_24px_60px_rgba(2,6,4,0.85),0_0_32px_rgba(16,185,129,0.14)] relative text-[#ecfdf5]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-[#9ca3af] hover:text-[#ecfdf5] transition-colors p-1.5 rounded-lg hover:bg-white/[0.07]"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category & Risk Metadata */}
        <div className="flex items-center gap-2 mb-2 flex-wrap text-[12px]">
          <span className="font-sans font-semibold text-[#34d399]">
            {fund.category} / {fund.sub_category}
          </span>
          <span className="text-[#6b7280]" aria-hidden="true">·</span>
          <span className="text-[#fbbf24] font-mono inline-flex items-center gap-1 tabular-nums">
            <ShieldAlert className="w-3.5 h-3.5" />
            SEBI Level {fund.risk_level} · {fund.risk_category}
          </span>
          <span className="text-[#6b7280]" aria-hidden="true">·</span>
          <span className="text-[#fbbf24] font-mono font-bold">
            {'★'.repeat(fund.rating)}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-['Outfit'] text-[22px] text-[#ecfdf5] font-bold">
          {fund.scheme_name}
        </h3>
        <p className="font-sans text-[13px] text-[#9ca3af] mb-4">
          {fund.amc_name} · Lead Fund Manager: <span className="text-[#ecfdf5] font-medium">{fund.fund_manager}</span>
        </p>

        {/* 4 KPI Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
          <div className="bg-[#080d0b]/85 rounded-xl p-3 border border-white/[0.07]">
            <span className="font-sans text-[11px] font-semibold text-[#9ca3af]">
              1Y Return
            </span>
            <div className="font-mono text-[20px] font-bold text-[#34d399] tabular-nums mt-0.5">
              +{fund.returns_1yr}%
            </div>
          </div>

          <div className="bg-[#080d0b]/85 rounded-xl p-3 border border-white/[0.07]">
            <span className="font-sans text-[11px] font-semibold text-[#9ca3af]">
              3Y Return
            </span>
            <div className="font-mono text-[20px] font-bold text-[#2dd4bf] tabular-nums mt-0.5">
              +{fund.returns_3yr}%
            </div>
          </div>

          <div className="bg-[#080d0b]/85 rounded-xl p-3 border border-white/[0.07]">
            <span className="font-sans text-[11px] font-semibold text-[#9ca3af]">
              Sharpe Ratio
            </span>
            <div className="font-mono text-[20px] font-bold text-[#6ee7b7] tabular-nums mt-0.5">
              {fund.sharpe}
            </div>
          </div>

          <div className="bg-[#080d0b]/85 rounded-xl p-3 border border-white/[0.07]">
            <span className="font-sans text-[11px] font-semibold text-[#9ca3af]">
              Fund Score
            </span>
            <div className="font-mono text-[20px] font-bold text-[#fbbf24] tabular-nums mt-0.5">
              {fund.fund_score}/100
            </div>
          </div>
        </div>

        {/* Detailed Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4 font-sans text-[12px] py-3.5 border-t border-white/[0.07]">
          <div>
            <span className="text-[#9ca3af]">Fund Size (AUM):</span>{' '}
            <span className="font-mono text-[#ecfdf5] font-semibold tabular-nums">
              ₹{fund.fund_size_cr.toLocaleString()} Cr
            </span>
          </div>
          <div>
            <span className="text-[#9ca3af]">Expense Ratio (TER):</span>{' '}
            <span className="font-mono text-[#ecfdf5] font-semibold tabular-nums">
              {fund.expense_ratio}%
            </span>
          </div>
          <div>
            <span className="text-[#9ca3af]">Standard Deviation:</span>{' '}
            <span className="font-mono text-[#ecfdf5] tabular-nums">
              {fund.sd}%
            </span>
          </div>
          <div>
            <span className="text-[#9ca3af]">Beta:</span>{' '}
            <span className="font-mono text-[#ecfdf5] tabular-nums">
              {fund.beta}
            </span>
          </div>
          <div>
            <span className="text-[#9ca3af]">Sortino Ratio:</span>{' '}
            <span className="font-mono text-[#ecfdf5] tabular-nums">
              {fund.sortino}
            </span>
          </div>
          <div>
            <span className="text-[#9ca3af]">Alpha vs Benchmark:</span>{' '}
            <span className="font-mono text-[#34d399] font-bold tabular-nums">
              +{fund.alpha}%
            </span>
          </div>
          <div>
            <span className="text-[#9ca3af]">Min SIP Amount:</span>{' '}
            <span className="font-mono text-[#ecfdf5] tabular-nums">
              ₹{fund.min_sip.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-[#9ca3af]">Min Lumpsum:</span>{' '}
            <span className="font-mono text-[#ecfdf5] tabular-nums">
              ₹{fund.min_lumpsum.toLocaleString()}
            </span>
          </div>
          <div>
            <span className="text-[#9ca3af]">Fund Vintage:</span>{' '}
            <span className="font-mono text-[#ecfdf5] tabular-nums">
              {fund.fund_age_yr} Years
            </span>
          </div>
        </div>

        {/* Quant Subscores Breakdown */}
        <div className="mt-2 pt-3 border-t border-white/[0.07] grid grid-cols-4 gap-2 text-center text-[11px] font-mono tabular-nums">
          <div className="bg-[#080d0b]/85 p-2 rounded-lg border border-white/[0.06]">
            <div className="text-[#9ca3af]">Return Sc</div>
            <div className="text-[#34d399] font-bold mt-0.5">{fund.return_score}</div>
          </div>
          <div className="bg-[#080d0b]/85 p-2 rounded-lg border border-white/[0.06]">
            <div className="text-[#9ca3af]">Sharpe Sc</div>
            <div className="text-[#2dd4bf] font-bold mt-0.5">{fund.sharpe_score}</div>
          </div>
          <div className="bg-[#080d0b]/85 p-2 rounded-lg border border-white/[0.06]">
            <div className="text-[#9ca3af]">Rating Sc</div>
            <div className="text-[#fbbf24] font-bold mt-0.5">{fund.rating_score}</div>
          </div>
          <div className="bg-[#080d0b]/85 p-2 rounded-lg border border-white/[0.06]">
            <div className="text-[#9ca3af]">Risk Sc</div>
            <div className="text-[#fb7185] font-bold mt-0.5">{fund.risk_score}</div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-[11px] text-[#9ca3af] flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#34d399]" />
            Validated in AlphaVault Dec-2026 Audit Log
          </span>
          <MagneticButton
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#34d399] to-[#fbbf24] text-[#040706] font-sans text-[12px] font-bold hover:brightness-110 transition-all shadow-[0_0_16px_rgba(52,211,153,0.35)]"
          >
            Done
          </MagneticButton>
        </div>
      </div>
    </div>
  );
};
