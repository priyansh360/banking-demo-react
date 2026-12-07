import { afterEach, describe, expect, it, vi } from 'vitest';
import { login, signup } from '@/services/authService';
import { getPayees, savePayee } from '@/services/payeeService';
import { fetchLatestNav, fetchNavHistory, fetchSchemes, searchSchemes } from '@/services/mutualFundService';
import { getIpoApplications, getIpoIssue, getIpoIssues, saveIpoApplication } from '@/services/ipoService';
import type { Payee } from '@/shared/types/payee';

const navResponse = {
  meta: {
    fund_house: 'HDFC Mutual Fund', scheme_type: 'Open Ended', scheme_category: 'Equity',
    scheme_code: 125497, scheme_name: 'HDFC Top 100 Fund', isin_growth: null, isin_div_reinvestment: null,
  },
  data: [{ date: '26-10-2024', nav: '892.45600' }],
  status: 'SUCCESS',
};

// Creates a JSON response for mocked service requests.
function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
}

describe('auth service', () => {
  it('accepts the static demo credentials and normalizes the email', () => {
    expect(login('  PRIYANSH.MISHRA19@GMAIL.COM ', '123456')).toEqual({
      name: 'Priyansh Mishra', email: 'priyansh.mishra19@gmail.com',
    });
  });

  it('rejects a wrong password or email', () => {
    expect(login('priyansh.mishra19@gmail.com', 'wrong')).toBeNull();
    expect(login('someone@example.com', '123456')).toBeNull();
  });

  it('trims signup fields and lowercases the email', () => {
    expect(signup('  Nia Shah  ', ' NIA@EXAMPLE.COM ')).toEqual({ name: 'Nia Shah', email: 'nia@example.com' });
  });
});

describe('payee service', () => {
  it('seeds demo payees the first time it is read', () => {
    const payees = getPayees();
    expect(payees).toHaveLength(2);
    expect(JSON.parse(localStorage.getItem('banking-demo-payees') ?? '[]')).toEqual(payees);
  });

  it('returns stored payees without replacing them', () => {
    const stored: Payee[] = [{ id: 'custom', name: 'Taylor Lee', accountNumber: '123456', bankName: 'Demo Bank', ifsc: 'DEMO0000001', accountType: 'Savings' }];
    localStorage.setItem('banking-demo-payees', JSON.stringify(stored));
    expect(getPayees()).toEqual(stored);
  });

  it('appends a new payee to storage', () => {
    const payee: Payee = { id: 'new-1', name: 'Maya Rao', accountNumber: '987654', bankName: 'Demo Bank', ifsc: 'DEMO0000002', accountType: 'Savings' };
    savePayee(payee);
    expect(getPayees()).toContainEqual(payee);
  });
});

describe('mutual fund service', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('encodes search terms and parses scheme responses', async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse([{ schemeCode: 1, schemeName: 'HDFC Fund' }]));
    vi.stubGlobal('fetch', fetchMock);
    await expect(searchSchemes('HDFC Top 100')).resolves.toEqual([{ schemeCode: 1, schemeName: 'HDFC Fund' }]);
    expect(fetchMock).toHaveBeenCalledWith('https://api.mfapi.in/mf/search?q=HDFC%20Top%20100');
  });

  it('requests latest NAV and a paginated scheme list', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(jsonResponse(navResponse)).mockResolvedValueOnce(jsonResponse([]));
    vi.stubGlobal('fetch', fetchMock);
    await expect(fetchLatestNav(125497)).resolves.toEqual(navResponse);
    await expect(fetchSchemes(12, 24)).resolves.toEqual([]);
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      'https://api.mfapi.in/mf/125497/latest', 'https://api.mfapi.in/mf?limit=12&offset=24',
    ]);
  });

  it('encodes NAV history query parameters and reports HTTP failures', async () => {
    const fetchMock = vi.fn().mockResolvedValueOnce(jsonResponse(navResponse)).mockResolvedValueOnce(jsonResponse({}, 503));
    vi.stubGlobal('fetch', fetchMock);
    await expect(fetchNavHistory(42, '2024-01-01', '2024-12-31')).resolves.toEqual(navResponse);
    await expect(fetchLatestNav(99)).rejects.toThrow('Request failed: 503');
    expect(fetchMock).toHaveBeenCalledWith('https://api.mfapi.in/mf/42?startDate=2024-01-01&endDate=2024-12-31');
  });
});

describe('IPO service', () => {
  it('returns the demo issue directory and looks up an issue by ID', () => {
    expect(getIpoIssues()).toHaveLength(4);
    expect(getIpoIssue('northstar')?.company).toBe('Northstar Technologies');
    expect(getIpoIssue('missing')).toBeUndefined();
  });

  it('returns an empty application list when storage has no record', () => {
    expect(getIpoApplications()).toEqual([]);
  });

  it('reports malformed saved application data', () => {
    localStorage.setItem('banking-demo-ipo-applications', '{broken');
    expect(() => getIpoApplications()).toThrow('Saved demo applications could not be read.');
  });

  it.each([
    ['closed issues', 'Applications are available only while an issue is open.'],
    ['missing lots', 'Enter the number of lots and a bid price.'],
  ])('rejects invalid applications: %s', (_caseName, expectedMessage) => {
    const issue = getIpoIssue('northstar');
    if (!issue) throw new Error('Expected the seeded open IPO issue.');
    const changedIssue = _caseName === 'closed issues' ? { ...issue, status: 'Closed' as const } : issue;
    const draft = _caseName === 'missing lots' ? { lots: '', bidPrice: '420', consent: true } : { lots: '1', bidPrice: '420', consent: true };
    expect(() => saveIpoApplication(changedIssue, draft)).toThrow(expectedMessage);
  });

  it('rejects non-whole lots, out-of-range prices, missing consent, and duplicate applications', () => {
    const issue = getIpoIssue('northstar');
    if (!issue) throw new Error('Expected the seeded open IPO issue.');
    expect(() => saveIpoApplication(issue, { lots: '1.5', bidPrice: '420', consent: true })).toThrow('Lot quantity must be a positive whole number.');
    expect(() => saveIpoApplication(issue, { lots: '1', bidPrice: '500', consent: true })).toThrow('Bid price must be within');
    expect(() => saveIpoApplication(issue, { lots: '1', bidPrice: '420', consent: false })).toThrow('Confirm that you understand');
    localStorage.setItem('banking-demo-ipo-applications', JSON.stringify([{ issueId: 'northstar' }]));
    expect(() => saveIpoApplication(issue, { lots: '1', bidPrice: '420', consent: true })).toThrow('A demo application already exists');
  });

  it('saves a valid application with a reference and submitted status', () => {
    const issue = getIpoIssue('northstar');
    if (!issue) throw new Error('Expected the seeded open IPO issue.');
    const application = saveIpoApplication(issue, { lots: '2', bidPrice: '420', consent: true });
    expect(application).toMatchObject({ issueId: 'northstar', lots: 2, bidPrice: 420, status: 'Submitted' });
    expect(application.reference).toContain('IPO-DEMO-NST-');
    expect(getIpoApplications()).toEqual([application]);
  });
});
