import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardHeader from '@/components/dashboard/DashboardHeader';
import MutualFundPanel from '@/components/mutual-funds/MutualFundPanel';
import MutualFundSchemeOption from '@/components/mutual-funds/MutualFundSchemeOption';
import { useDashboard } from '@/context/DashboardContext';
import { fetchLatestNav, fetchNavHistory, fetchSchemes, searchSchemes } from '@/services/mutualFundService';
import type { MutualFundNavEntry, MutualFundNavResponse, MutualFundScheme } from '@/shared/types/mutualFund';
import { ROUTES } from '@/shared/constants/routes';

const PAGE_SIZE = 12;

/** Formats an API NAV amount as Indian rupees. */
function formatNav(value: string): string { return new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(Number(value)); }

/** Searches mutual fund schemes, displays NAV details, and browses the directory. */
export default function MutualFundsExplorerPage() {
  const [query, setQuery] = useState('HDFC'); const [results, setResults] = useState<MutualFundScheme[]>([]); const [searching, setSearching] = useState(true); const [searchError, setSearchError] = useState('');
  const [selected, setSelected] = useState<MutualFundScheme | null>(null); const [latest, setLatest] = useState<MutualFundNavResponse | null>(null); const [latestError, setLatestError] = useState(''); const [loadingLatest, setLoadingLatest] = useState(false);
  const today = new Date().toISOString().slice(0, 10); const prior = new Date(); prior.setFullYear(prior.getFullYear() - 1);
  const [startDate, setStartDate] = useState(prior.toISOString().slice(0, 10)); const [endDate, setEndDate] = useState(today); const [history, setHistory] = useState<MutualFundNavEntry[]>([]); const [historyError, setHistoryError] = useState(''); const [loadingHistory, setLoadingHistory] = useState(false);
  const [offset, setOffset] = useState(0); const [schemes, setSchemes] = useState<MutualFundScheme[]>([]); const [hasNext, setHasNext] = useState(false); const [loadingList, setLoadingList] = useState(true); const [listError, setListError] = useState('');
  const navigate = useNavigate(); const { selectTab } = useDashboard();

  useEffect(() => { let active = true; searchSchemes('HDFC').then((items) => { if (active) setResults(items); }).catch(() => { if (active) setSearchError('Could not load fund search results. Try searching again.'); }).finally(() => { if (active) setSearching(false); }); return () => { active = false; }; }, []);
  useEffect(() => { let active = true; setLoadingList(true); fetchSchemes(PAGE_SIZE, offset).then((items) => { if (active) { setSchemes(items); setHasNext(items.length === PAGE_SIZE); } }).catch(() => { if (active) setListError('Could not load the scheme list. Please try again.'); }).finally(() => { if (active) setLoadingList(false); }); return () => { active = false; }; }, [offset]);

  /** Runs a scheme search from the search form. */
  async function handleSearch(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (!query.trim()) { setSearchError('Enter a fund or fund house to search.'); return; } setSearching(true); setSearchError(''); try { setResults(await searchSchemes(query.trim())); } catch { setSearchError('Could not load fund search results. Check your connection and try again.'); } finally { setSearching(false); } }
  /** Loads latest NAV information for the selected scheme. */
  async function selectScheme(scheme: MutualFundScheme) { setSelected(scheme); setLatest(null); setHistory([]); setLatestError(''); setLoadingLatest(true); try { setLatest(await fetchLatestNav(scheme.schemeCode)); } catch { setLatestError('Could not load latest NAV. Please try again.'); } finally { setLoadingLatest(false); } }
  /** Loads NAV history using the chosen dates. */
  async function handleHistory(event: FormEvent<HTMLFormElement>) { event.preventDefault(); if (!selected) return; setLoadingHistory(true); setHistoryError(''); try { const response = await fetchNavHistory(selected.schemeCode, startDate, endDate); setHistory(response.data); } catch { setHistoryError('Could not load NAV history for these dates.'); } finally { setLoadingHistory(false); } }
  /** Returns to the dashboard Mutual Funds tab. */
  function backToFunds() { selectTab('mutual-funds'); navigate(ROUTES.DASHBOARD); }

  const latestEntry = latest?.data[0];
  return <main className="dashboard container-fluid"><DashboardHeader /><section className="mf-explorer dashboard-content"><button className="back-link" onClick={backToFunds}>← Back to Mutual Funds</button><div className="page-heading"><div><span className="eyebrow">INVESTING</span><h1>Explore Mutual Funds</h1><p>Search schemes and review latest NAV and historical values.</p></div></div>
    <MutualFundPanel title="Search schemes" description="Search by fund name or fund house." step="01" titleId="mf-search-title"><form className="mf-search-form" onSubmit={handleSearch}><label className="visually-hidden" htmlFor="scheme-search">Fund or fund house</label><input id="scheme-search" className="form-control" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try HDFC Top 100 Fund" /><button className="btn btn-primary" disabled={searching}>{searching ? 'Searching…' : 'Search funds'}</button></form>{searchError && <p className="form-error">{searchError}</p>}{searching && <p className="muted">Loading schemes…</p>}{!searching && results.length === 0 && <p className="muted">No schemes match that search.</p>}<div className="mf-scheme-grid">{results.slice(0, 8).map((scheme) => <MutualFundSchemeOption key={scheme.schemeCode} scheme={scheme} onSelect={selectScheme} selected={selected?.schemeCode === scheme.schemeCode} />)}</div></MutualFundPanel>
    {selected && <div className="mf-selected-grid"><MutualFundPanel title={selected.schemeName} description={`Scheme code ${selected.schemeCode}`} eyebrow="SELECTED SCHEME" step="02" titleId="mf-latest-title">{loadingLatest && <p className="muted">Loading latest NAV…</p>}{latestError && <p className="form-error">{latestError}</p>}{latest && latestEntry && <><div className="mf-latest-value"><span>Latest NAV</span><strong>₹{formatNav(latestEntry.nav)}</strong><small>As of {latestEntry.date}</small></div><dl className="mf-meta"><div><dt>Fund house</dt><dd>{latest.meta.fund_house}</dd></div><div><dt>Category</dt><dd>{latest.meta.scheme_category}</dd></div><div><dt>Scheme type</dt><dd>{latest.meta.scheme_type}</dd></div><div><dt>Growth ISIN</dt><dd>{latest.meta.isin_growth ?? 'Not provided'}</dd></div></dl></>}</MutualFundPanel>
      <MutualFundPanel title="NAV history" description="Choose a date range." step="03" titleId="mf-history-title"><form className="mf-date-form" onSubmit={handleHistory}><label>Start date<input className="form-control" type="date" value={startDate} max={endDate} onChange={(event) => setStartDate(event.target.value)} required /></label><label>End date<input className="form-control" type="date" value={endDate} min={startDate} max={today} onChange={(event) => setEndDate(event.target.value)} required /></label><button className="btn btn-outline-primary" disabled={loadingHistory}>{loadingHistory ? 'Loading…' : 'Get NAV history'}</button></form>{historyError && <p className="form-error">{historyError}</p>}{!loadingHistory && history.length === 0 && !historyError && <p className="muted">Select dates to load NAV history.</p>}{history.length > 0 && <div className="table-responsive mt-3"><table className="table"><thead><tr><th>Date</th><th className="text-end">NAV</th></tr></thead><tbody>{history.map((item, index) => <tr key={`${item.date}-${index}`}><td>{item.date}</td><td className="text-end">₹{formatNav(item.nav)}</td></tr>)}</tbody></table></div>}</MutualFundPanel>
    </div>}
    <MutualFundPanel title="Browse all schemes" description="Browse the scheme directory page by page." step="04" titleId="mf-directory-title">{listError && <p className="form-error">{listError}</p>}{loadingList ? <p className="muted">Loading scheme directory…</p> : <><div className="mf-directory-grid">{schemes.map((scheme) => <MutualFundSchemeOption key={scheme.schemeCode} scheme={scheme} onSelect={selectScheme} variant="directory" />)}</div><div className="pagination-row"><span>Page {Math.floor(offset / PAGE_SIZE) + 1}</span><div><button className="btn btn-sm btn-outline-primary" disabled={!offset} onClick={() => setOffset(Math.max(0, offset - PAGE_SIZE))}>Previous</button><button className="btn btn-sm btn-outline-primary" disabled={!hasNext} onClick={() => setOffset(offset + PAGE_SIZE)}>Next</button></div></div></>}</MutualFundPanel>
    <p className="small muted">Fund and NAV data are provided by MFAPI. Demo information only; not investment advice.</p>
  </section></main>;
}
