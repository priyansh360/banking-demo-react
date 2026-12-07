export const ROUTES = {
  HOME: '/', LOGIN: '/login', SIGNUP: '/signup', DASHBOARD: '/dashboard',
  OPEN_DEPOSIT: '/dashboard/deposits/open', ADD_PAYEE: '/dashboard/send-money/add-payee',
  VIEW_PAYEES: '/dashboard/send-money/payees', ACCOUNT_DETAILS: '/dashboard/accounts/details',
  RECENT_TRANSACTIONS: '/dashboard/accounts/transactions', MUTUAL_FUNDS_EXPLORE: '/dashboard/mutual-funds/explore',
  IPO_APPLICATION: (issueId: string) => `/dashboard/ipo/apply/${encodeURIComponent(issueId)}`,
} as const;
