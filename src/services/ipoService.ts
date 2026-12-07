import type { IpoApplication, IpoApplicationDraft, IpoIssue } from '@/shared/types/ipo';

const STORAGE_KEY = 'banking-demo-ipo-applications';

const issues: IpoIssue[] = [
  { id: 'northstar', company: 'Northstar Technologies', symbol: 'NST', sector: 'Technology', status: 'Open', priceLabel: '₹420 – ₹448', priceLow: 420, priceHigh: 448, lotShares: 33, lotLabel: '33 shares', dates: '06 Dec – 09 Dec 2026', accent: 'violet' },
  { id: 'greenfield', company: 'Greenfield Renewables', symbol: 'GFR', sector: 'Clean energy', status: 'Open', priceLabel: '₹186 – ₹196', priceLow: 186, priceHigh: 196, lotShares: 76, lotLabel: '76 shares', dates: '05 Dec – 08 Dec 2026', accent: 'green' },
  { id: 'harbor', company: 'Harbor Life Sciences', symbol: 'HLS', sector: 'Healthcare', status: 'Upcoming', priceLabel: '₹—', priceLow: null, priceHigh: null, lotShares: null, lotLabel: 'To be announced', dates: 'Opens 14 Dec 2026', accent: 'blue' },
  { id: 'copper', company: 'Copperline Industries', symbol: 'CLI', sector: 'Manufacturing', status: 'Closed', priceLabel: '₹310 – ₹326', priceLow: 310, priceHigh: 326, lotShares: 46, lotLabel: '46 shares', dates: 'Closed 02 Dec 2026', accent: 'orange' },
];

/** Returns all illustrative IPO issues. */
export function getIpoIssues(): IpoIssue[] {
  return issues;
}

/** Finds one illustrative IPO issue by route ID. */
export function getIpoIssue(issueId: string): IpoIssue | undefined {
  return issues.find((issue) => issue.id === issueId);
}

/** Reads locally saved demo IPO applications and reports corrupted data. */
export function getIpoApplications(): IpoApplication[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    const applications = JSON.parse(stored) as unknown;
    if (!Array.isArray(applications)) throw new Error('Invalid application data');
    return applications as IpoApplication[];
  } catch {
    throw new Error('Saved demo applications could not be read.');
  }
}

/** Saves one validated demo application and rejects duplicate issue applications. */
export function saveIpoApplication(issue: IpoIssue, draft: IpoApplicationDraft): IpoApplication {
  if (issue.status !== 'Open') throw new Error('Applications are available only while an issue is open.');
  if (!draft.lots || !draft.bidPrice) throw new Error('Enter the number of lots and a bid price.');

  const applications = getIpoApplications();
  if (applications.some((application) => application.issueId === issue.id)) {
    throw new Error('A demo application already exists for this IPO.');
  }

  const lots = Number(draft.lots);
  const bidPrice = Number(draft.bidPrice);
  if (!Number.isInteger(lots) || lots < 1) throw new Error('Lot quantity must be a positive whole number.');
  if (!Number.isFinite(bidPrice) || issue.priceLow === null || issue.priceHigh === null || bidPrice < issue.priceLow || bidPrice > issue.priceHigh) {
    throw new Error(`Bid price must be within ₹${issue.priceLow}–₹${issue.priceHigh}.`);
  }
  if (!draft.consent) throw new Error('Confirm that you understand this is a demo application.');

  const application: IpoApplication = {
    id: `ipo-${issue.id}-${Date.now()}`,
    issueId: issue.id,
    issueSymbol: issue.symbol,
    lots,
    bidPrice,
    status: 'Submitted',
    createdAt: new Date().toISOString(),
    reference: `IPO-DEMO-${issue.symbol}-${Date.now().toString().slice(-6)}`,
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...applications, application]));
  return application;
}
