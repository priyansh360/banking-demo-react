import type { MutualFundNavResponse, MutualFundScheme } from '@/shared/types/mutualFund';

const API_BASE_URL = 'https://api.mfapi.in/mf';

/** Requests and parses JSON from the MF API. */
async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json() as Promise<T>;
}

/** Searches schemes using a name or fund house. */
export function searchSchemes(query: string): Promise<MutualFundScheme[]> {
  return getJson(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}`);
}

/** Fetches the latest NAV and metadata for a scheme. */
export function fetchLatestNav(code: number): Promise<MutualFundNavResponse> {
  return getJson(`${API_BASE_URL}/${code}/latest`);
}

/** Fetches dated NAV entries within a range. */
export function fetchNavHistory(code: number, startDate: string, endDate: string): Promise<MutualFundNavResponse> {
  const params = new URLSearchParams({ startDate, endDate });
  return getJson(`${API_BASE_URL}/${code}?${params}`);
}

/** Fetches one page of the mutual fund scheme directory. */
export function fetchSchemes(limit: number, offset: number): Promise<MutualFundScheme[]> {
  return getJson(`${API_BASE_URL}?limit=${limit}&offset=${offset}`);
}
