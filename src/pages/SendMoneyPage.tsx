import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPayees } from '@/services/payeeService';
import type { Payee } from '@/shared/types/payee';
import { ROUTES } from '@/shared/constants/routes';

/** Shows recipient selection, saved favourites, and one-time transfer options. */
export default function SendMoneyPage() {
  const [payees, setPayees] = useState<Payee[]>([]); const [selected, setSelected] = useState(''); const navigate = useNavigate();
  useEffect(() => { setPayees(getPayees()); }, []);
  const selectedPayee = payees.find((payee) => payee.id === selected);
  return <section className="dashboard-content" aria-labelledby="send-money-title"><div className="page-heading"><div><span className="eyebrow">TRANSFERS</span><h1 id="send-money-title">Send Money</h1><p>Choose a recipient or make a one-time transfer.</p></div></div>
    <div className="send-money-layout"><article className="surface-card send-recipient-card"><label className="form-label fw-semibold" htmlFor="payee-select">To</label><select id="payee-select" className="form-select form-select-lg" value={selected} onChange={(event) => setSelected(event.target.value)}><option value="">Select a payee</option><optgroup label="My accounts"><option value="self">Savings Account •••• 8443</option></optgroup><optgroup label="Other payees">{payees.map((payee) => <option value={payee.id} key={payee.id}>{payee.name} · {payee.bankName} · {payee.accountNumber}</option>)}</optgroup></select>
      {selectedPayee && <div className="selected-payee"><span className="payee-avatar">{selectedPayee.name[0]}</span><div><strong>{selectedPayee.name}</strong><small>{selectedPayee.bankName} · {selectedPayee.accountNumber}</small></div><span className="verified">✓</span></div>}
      <p className="muted mt-3">My accounts&nbsp; / &nbsp;Other payees</p><h2 className="subheading">Favourite Payees ({payees.length})</h2><div className="favorite-row">{payees.slice(0, 4).map((payee) => <button key={payee.id} className="favorite-person" onClick={() => setSelected(payee.id)}><span>{payee.name[0]}</span><small>{payee.name.split(' ')[0]}</small></button>)}<button className="favorite-person favorite-person--add" onClick={() => navigate(ROUTES.ADD_PAYEE)}><span>＋</span><small>Add new</small></button></div>
      <div className="card-actions"><button className="btn btn-outline-primary" onClick={() => navigate(ROUTES.ADD_PAYEE)}>Add Payee</button><button className="btn btn-link" onClick={() => navigate(ROUTES.VIEW_PAYEES)}>View Payees</button></div>
    </article><aside className="surface-card one-time-card"><h2>One Time Transfer <span className="new-badge">★ NEW</span></h2><p>You can send up to ₹10,000 per day without adding a payee.</p><button className="transfer-option" onClick={() => navigate(ROUTES.ADD_PAYEE)}><span>▣</span><div><strong>Mobile Number</strong><small>Mobile number + bank name</small></div>›</button><button className="transfer-option" onClick={() => navigate(ROUTES.ADD_PAYEE)}><span>▤</span><div><strong>Bank Account</strong><small>Via NEFT / IMPS / Internal transfer</small></div>›</button></aside></div>
  </section>;
}
