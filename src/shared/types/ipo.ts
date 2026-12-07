/** Status of an illustrative IPO issue. */
export type IpoStatus = 'Open' | 'Upcoming' | 'Closed';

/** Illustrative IPO issue shown in the IPO center. */
export interface IpoIssue {
  id: string;
  company: string;
  symbol: string;
  sector: string;
  status: IpoStatus;
  priceLabel: string;
  priceLow: number | null;
  priceHigh: number | null;
  lotShares: number | null;
  lotLabel: string;
  dates: string;
  accent: string;
}

/** Customer-entered fields for a demo IPO application. */
export interface IpoApplicationDraft {
  lots: string;
  bidPrice: string;
  consent: boolean;
}

/** A locally saved demo IPO application. */
export interface IpoApplication {
  id: string;
  issueId: string;
  issueSymbol: string;
  lots: number;
  bidPrice: number;
  status: 'Submitted';
  createdAt: string;
  reference: string;
}
