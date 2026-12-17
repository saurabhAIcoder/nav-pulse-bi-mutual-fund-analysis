export interface MutualFund {
  scheme_name: string;
  amc_name: string;
  category: 'Equity' | 'Hybrid' | 'Debt' | 'Solution Oriented' | 'Other';
  sub_category: string;
  fund_manager: string;
  rating: number; // 1 to 5
  risk_level: number; // 1 to 6
  risk_category: 'Low Risk' | 'Low to Moderate Risk' | 'Moderate Risk' | 'Moderately High Risk' | 'Very High Risk';
  min_sip: number;
  min_lumpsum: number;
  expense_ratio: number;
  fund_size_cr: number; // AUM in Crores
  fund_age_yr: number;
  returns_1m?: number;
  returns_1yr: number;
  returns_3yr: number;
  returns_5yr: number;
  returns_max?: number;
  sd: number; // Standard Deviation
  beta: number;
  sharpe: number;
  sortino: number;
  alpha: number;
  return_score: number;
  sharpe_score: number;
  rating_score: number;
  risk_score: number;
  fund_score: number;
}

export type ViewType =
  | 'overview-cockpit'
  | 'performance-matrix'
  | 'risk-volatility-scatter'
  | 'amc-peer-comparison'
  | 'fund-manager-intel'
  | 'institutional-ledger';

export type HorizonType = '1M' | '1Y' | '3Y' | '5Y' | 'MAX';

export interface FilterState {
  amc: string;
  category: string;
  subCategory: string;
  manager: string;
  riskBand: string;
  riskLevel: string;
  minStars: string;
  search: string;
  activeHorizon: HorizonType;
}
