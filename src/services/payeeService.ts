import type { Payee } from '@/shared/types/payee';

const STORAGE_KEY = 'banking-demo-payees';
const starterPayees: Payee[] = [
  { id: 'payee-1', name: 'Aarav Sharma', accountNumber: '•••• 4821', bankName: 'HDFC Bank', ifsc: 'HDFC0001234', accountType: 'Savings' },
  { id: 'payee-2', name: 'Neha Verma', accountNumber: '•••• 9076', bankName: 'ICICI Bank', ifsc: 'ICIC0000789', accountType: 'Savings' },
];

/** Reads demo payees from local storage and seeds an initial list once. */
export function getPayees(): Payee[] {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) return JSON.parse(stored) as Payee[];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(starterPayees));
  return starterPayees;
}

/** Adds a new payee to the demo list. */
export function savePayee(payee: Payee): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...getPayees(), payee]));
}
