const features = [
  { icon: '↗', title: 'Invest with clarity', text: 'Explore listed companies and build a portfolio around your goals.' },
  { icon: '▤', title: 'Track your holdings', text: 'Keep shares and investment activity together in one view.' },
  { icon: '◷', title: 'Stay up to date', text: 'Review market movements and your portfolio at a glance.' },
];

/** Introduces the demo Demat experience with an illustrative portfolio preview. */
export default function DematPage() {
  return <section className="dashboard-content demat-page"><div className="demat-hero"><div><span className="eyebrow">DEMAT &amp; INVESTMENTS</span><h1>Your investments,<br /><em>all in one place.</em></h1><p>Get a clearer view of your shares, follow your portfolio, and take your next investing step with confidence.</p><a className="btn btn-light" href="#demat-features">Explore Demat →</a></div><aside className="demat-preview"><small>PORTFOLIO PREVIEW</small><h2>My investments <span>DEMO</span></h2><label>Total portfolio value</label><strong>₹ 2,48,650.00</strong><p className="demat-growth">↗ 4.8% this month</p><div className="demat-chart" aria-label="Illustrative rising portfolio trend"><i /><i /><i /><i /><i /><i /><i /><i /></div><small>Portfolio trend <span>Last 30 days</span></small></aside></div><div id="demat-features" className="demat-section-head"><div><span className="eyebrow">BUILT AROUND YOU</span><h2>A simpler way to invest</h2></div><p>Everything you need to stay connected to your investments.</p></div><div className="demat-feature-grid">{features.map((feature, index) => <article className="surface-card demat-feature" key={feature.title}><span className="feature-icon">{feature.icon}</span><small>0{index + 1}</small><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div><p className="demo-note">ⓘ Portfolio figures are illustrative and do not represent real holdings or investment advice.</p></section>;
}
