/** A mutual fund scheme returned by the MF API. */
export interface MutualFundScheme { schemeCode: number; schemeName: string; }
/** Metadata supplied with mutual fund NAV responses. */
export interface MutualFundMeta {
  fund_house: string; scheme_type: string; scheme_category: string; scheme_code: number;
  scheme_name: string; isin_growth: string | null; isin_div_reinvestment: string | null;
}
/** A NAV observation from the API. */
export interface MutualFundNavEntry { date: string; nav: string; }
/** Latest NAV and dated history response. */
export interface MutualFundNavResponse { meta: MutualFundMeta; data: MutualFundNavEntry[]; status: string; }
