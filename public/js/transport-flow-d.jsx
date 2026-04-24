// Transport Flow — Variant D: Customer Portal
// Simpler, customer-facing view. Leads with "Run a price" CTA.
// Shows: needs attention | delivering today | recent bookings
// Individual shipment: milestones (bottom-up), docs (filtered), ledger (no costs), pay-now

const PORTAL_SHIPMENTS = [
  // Needs attention
  { id:'SHP-100042', ref:'MSC-BL-2024-7821', mode:'ocean', customer:'Atlantic Traders', origin:'Antwerp', destination:'New York', eta:'Apr 23', status:'customs', attention:'Upload commercial invoice by 18:00 ET or bonded warehouse ($180/day).',  docsNeeded:['Commercial Invoice'], value:14200, paid:false  },
  { id:'SHP-100502', ref:'AWB-3812-LAX',     mode:'air',   customer:'Atlantic Traders', origin:'Frankfurt', destination:'Los Angeles', eta:'Apr 24', status:'pickup', attention:'Cargo pickup tomorrow 08:00 — confirm warehouse access.',                docsNeeded:['Pickup Authorization'], value:8600, paid:false },
  // Delivering today
  { id:'SHP-100012', ref:'CMR-902-BER',      mode:'road',  customer:'Atlantic Traders', origin:'Rotterdam', destination:'Berlin',      eta:'Today 15:30', status:'delivery', attention:null, docsNeeded:[], value:4800, paid:true  },
  { id:'SHP-100008', ref:'AWB-2211-CDG',     mode:'air',   customer:'Atlantic Traders', origin:'Mexico City', destination:'Paris',    eta:'Today 18:00', status:'delivery', attention:'POD required upon delivery.', docsNeeded:['POD'], value:6900, paid:false },
  // Recent
  { id:'SHP-099982', ref:'CMR-800-MAD',      mode:'road',  customer:'Atlantic Traders', origin:'Lisbon', destination:'Madrid',        eta:'Apr 20',      status:'delivered',attention:null, docsNeeded:[], value:2200, paid:true  },
  { id:'SHP-099968', ref:'AWB-1900-FRA',     mode:'air',   customer:'Atlantic Traders', origin:'Hong Kong', destination:'Frankfurt',  eta:'Apr 19',      status:'delivered',attention:null, docsNeeded:[], value:12800, paid:true  },
];

const PORTAL_MILESTONES = [
  { label:'Shipment delivered', done:false, current:false, date:'Expected Apr 23' },
  { label:'Final mile pickup',  done:false, current:false, date:'Scheduled Apr 22' },
  { label:'Customs clearance',  done:false, current:true,  date:'In progress · Blocked', warn:true },
  { label:'Arrived at port',    done:true,  current:false, date:'Apr 20 · 03:10' },
  { label:'Departed origin',    done:true,  current:false, date:'Apr 05 · 18:00' },
  { label:'Booking confirmed',  done:true,  current:false, date:'Apr 03 · 15:22' },
];

const PORTAL_MODE_META = {
  ocean: { icon:'directions_boat', color:'#0D9488', bg:'bg-teal-50 text-teal' },
  air:   { icon:'flight',          color:'#2563EB', bg:'bg-blue-50 text-blue-700' },
  road:  { icon:'local_shipping',  color:'#7C3AED', bg:'bg-purple-50 text-purple-700' },
};

function PortalShipmentRow({ s, onOpen }) {
  const m = PORTAL_MODE_META[s.mode];
  return (
    <button onClick={() => onOpen(s)} className="w-full text-left bg-white rounded-xl border border-ink-100 p-4 hover:border-ink-200 hover:shadow-sm transition-all group">
      <div className="flex items-start gap-3">
        <div className={cx('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', m.bg)}>
          <Icon name={m.icon} size={18}/>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className="font-mono text-sm font-bold text-ink-900">{s.id}</span>
            <span className="text-2xs text-ink-400 font-mono">{s.ref}</span>
            {s.attention && <span className="text-2xs font-semibold text-neg bg-neg/10 px-1.5 py-0.5 rounded ring-1 ring-neg/20">Action required</span>}
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-700 mb-1.5">
            <span>{s.origin}</span>
            <Icon name="arrow_forward" size={12} className="text-ink-300"/>
            <span>{s.destination}</span>
            <span className="text-ink-400">·</span>
            <span className="font-medium">ETA {s.eta}</span>
          </div>
          {s.attention && (
            <div className="flex items-start gap-1.5 text-2xs text-neg">
              <Icon name="warning_amber" size={12} className="flex-shrink-0 mt-0.5"/>
              <span>{s.attention}</span>
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span className="text-sm font-semibold text-ink-800 tabular">${s.value.toLocaleString()}</span>
          {!s.paid && s.status !== 'delivery' && s.status !== 'customs' && (
            <Button size="sm" variant="primary" icon="credit_card">Pay now</Button>
          )}
          {s.docsNeeded.length > 0 && (
            <Button size="sm" variant="secondary" icon="upload_file">Upload docs</Button>
          )}
          {s.status === 'delivered' && s.paid && (
            <Badge tone="pos" size="xs"><Icon name="check" size={10}/>Paid</Badge>
          )}
        </div>
      </div>
    </button>
  );
}

function PortalShipmentDetail({ s, onClose }) {
  const [activeView, setActiveView] = useState('tracking');
  if (!s) return null;
  const m = PORTAL_MODE_META[s.mode];
  const ledger = [
    { label:'Ocean freight',        amount:8900 },
    { label:'Origin handling',      amount:1200 },
    { label:'Customs brokerage',    amount:1100 },
    { label:'Destination trucking', amount:1800 },
    { label:'Documentation',        amount:240 },
    { label:'Service fee',          amount:960 },
  ];
  const total = ledger.reduce((a, r) => a + r.amount, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{background:'rgba(15,18,38,0.5)', backdropFilter:'blur(4px)'}}
      onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-pop w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="px-5 py-4 border-b border-ink-100 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-base font-bold text-ink-900">{s.id}</span>
              <div className={cx('flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded', m.bg)}>
                <Icon name={m.icon} size={13}/> {s.mode.charAt(0).toUpperCase()+s.mode.slice(1)}
              </div>
              {s.attention && <Badge tone="neg" size="xs"><Icon name="priority_high" size={10}/>Action needed</Badge>}
            </div>
            <div className="text-xs text-ink-500">{s.origin} → {s.destination} · ETA {s.eta}</div>
          </div>
          <div className="flex items-center gap-1.5">
            {!s.paid && <Button size="sm" variant="primary" icon="credit_card">Pay ${s.value.toLocaleString()}</Button>}
            {s.docsNeeded.length > 0 && <Button size="sm" variant="secondary" icon="upload_file">Upload docs</Button>}
            <IconButton icon="share" size="sm"/>
            <IconButton icon="close" size="sm" onClick={onClose}/>
          </div>
        </div>

        {/* Action banner */}
        {s.attention && (
          <div className="mx-4 mt-4 p-3 rounded-xl bg-neg/5 border border-neg/20 flex items-start gap-3">
            <Icon name="priority_high" size={18} className="text-neg flex-shrink-0 mt-0.5"/>
            <div className="flex-1">
              <div className="text-sm font-semibold text-neg mb-1">Action required</div>
              <p className="text-xs text-ink-700">{s.attention}</p>
              {s.docsNeeded.map(d => (
                <div key={d} className="mt-2">
                  <Button size="sm" variant="primary" icon="upload_file">Upload {d}</Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View toggle */}
        <div className="px-4 pt-3 border-b border-ink-100 flex items-center gap-0.5">
          {[['tracking','Tracking','timeline'], ['docs','Documents','folder'], ['ledger','Invoice','receipt_long']].map(([v,l,ic]) => (
            <button key={v} onClick={() => setActiveView(v)}
              className={cx('px-3 h-9 text-sm font-semibold inline-flex items-center gap-1.5 border-b-2 -mb-px transition-colors',
                activeView===v ? 'border-teal text-teal' : 'border-transparent text-ink-500 hover:text-ink-800')}>
              <Icon name={ic} size={14}/>{l}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto scroll-thin p-5">
          {/* Tracking — bottom-up milestones (UPS style) */}
          {activeView === 'tracking' && (
            <div>
              <div className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-4">
                Shipment progress
              </div>
              {/* Progress bar */}
              <div className="mb-5">
                <div className="flex items-center justify-between text-2xs text-ink-500 mb-1.5">
                  <span>Booking confirmed</span><span>Delivered</span>
                </div>
                <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-teal to-warn" style={{width:'62%'}}/>
                </div>
                <div className="text-center mt-1 text-2xs font-semibold text-teal">62% complete</div>
              </div>
              <div className="space-y-0">
                {PORTAL_MILESTONES.map((m, i) => (
                  <div key={i} className="relative flex items-start gap-3 pb-4 last:pb-0">
                    {i < PORTAL_MILESTONES.length - 1 && (
                      <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-ink-200"/>
                    )}
                    <div className={cx(
                      'relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ring-4 ring-white',
                      m.warn    ? 'bg-neg text-white' :
                      m.current ? 'bg-teal text-white' :
                      m.done    ? 'bg-pos text-white' : 'bg-ink-100 text-ink-400'
                    )}>
                      <Icon name={m.warn ? 'warning_amber' : m.done || m.current ? 'check' : 'radio_button_unchecked'} size={16}/>
                    </div>
                    <div className="flex-1 pt-1">
                      <div className={cx('text-sm font-semibold', m.warn ? 'text-neg' : m.current ? 'text-teal' : m.done ? 'text-ink-900' : 'text-ink-500')}>{m.label}</div>
                      <div className="text-xs text-ink-500 mt-0.5">{m.date}</div>
                      {m.warn && (
                        <div className="mt-2">
                          <Button size="sm" variant="primary" icon="upload_file">Upload invoice</Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 p-3 bg-ink-25 rounded-lg border border-ink-100">
                <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-ink-700">
                  <Icon name="support_agent" size={14}/> Carrier contact
                </div>
                <div className="text-xs text-ink-700"><strong>MSC — NJ local office</strong></div>
                <div className="text-xs text-ink-500">+1 (201) 555-0142 · msc-newjersey@msc.com</div>
                <div className="flex items-center gap-1.5 mt-2">
                  <Button size="sm" variant="ghost" icon="call">Call</Button>
                  <Button size="sm" variant="ghost" icon="mail">Email</Button>
                </div>
              </div>
            </div>
          )}

          {/* Documents */}
          {activeView === 'docs' && (
            <div>
              <div className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3">Documents</div>
              <div className="space-y-2">
                {[
                  { name:'Bill of Lading', status:'available', size:'1.2 MB' },
                  { name:'Packing List', status:'available', size:'84 KB' },
                  { name:'Certificate of Origin', status:'available', size:'240 KB' },
                  { name:'Commercial Invoice', status:'missing', size:'Required by customs' },
                  { name:'Insurance Certificate', status:'available', size:'120 KB' },
                ].map((d, i) => {
                  const missing = d.status === 'missing';
                  return (
                    <div key={i} className={cx('flex items-center gap-3 p-3 rounded-lg border', missing ? 'bg-neg/5 border-neg/30' : 'bg-white border-ink-100')}>
                      <Icon name={missing ? 'upload_file' : 'description'} size={18} className={missing ? 'text-neg' : 'text-ink-500'}/>
                      <div className="flex-1 min-w-0">
                        <div className={cx('text-sm font-medium', missing ? 'text-neg' : 'text-ink-800')}>{d.name}</div>
                        <div className="text-2xs text-ink-500">{d.size}</div>
                      </div>
                      {missing ? (
                        <Button size="sm" variant="primary" icon="upload">Upload</Button>
                      ) : (
                        <Button size="sm" variant="ghost" icon="download">Download</Button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Notes published to portal (public only) */}
              <div className="mt-5">
                <div className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-2">Updates from ops team</div>
                <div className="space-y-2">
                  <div className="p-3 bg-white rounded-lg border border-ink-100">
                    <div className="text-xs font-semibold text-ink-800 mb-0.5">J. Doe · 2h ago</div>
                    <div className="text-xs text-ink-700">Customs hold in progress. Commercial invoice has been requested from your team — please upload as soon as possible to avoid storage fees.</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Invoice / ledger (customer-facing, no supplier costs) */}
          {activeView === 'ledger' && (
            <div>
              <div className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3">Invoice</div>
              {!s.paid && (
                <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-amber-800">Invoice due</div>
                    <div className="text-xs text-amber-700">INV-2024-1882 · Issued Apr 21</div>
                  </div>
                  <Button variant="primary" size="md" icon="credit_card">Pay ${total.toLocaleString()} now</Button>
                </div>
              )}
              <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-ink-25 border-b border-ink-100">
                      <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Service</th>
                      <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100">
                    {ledger.map((row, i) => (
                      <tr key={i} className="hover:bg-ink-25/50">
                        <td className="px-4 py-2.5 text-ink-800">{row.label}</td>
                        <td className="px-4 py-2.5 text-right tabular font-medium text-ink-900">${row.amount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-ink-200 bg-ink-25">
                      <td className="px-4 py-3 text-sm font-bold text-ink-900">Total</td>
                      <td className="px-4 py-3 text-right tabular text-sm font-bold text-ink-900">${total.toLocaleString()} USD</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              {!s.paid && (
                <div className="mt-3">
                  <Button variant="primary" size="lg" icon="credit_card" className="w-full justify-center">
                    Pay ${total.toLocaleString()} with card
                  </Button>
                  <p className="text-2xs text-ink-400 text-center mt-1.5">Secured by Stripe · Terms accepted Apr 3, 2026</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function VariantD_Portal() {
  const [showQuote, setShowQuote] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [quoteOrigin, setQuoteOrigin] = useState('');
  const [quoteDest, setQuoteDest]   = useState('');

  const attention  = PORTAL_SHIPMENTS.filter(s => s.attention);
  const delivering = PORTAL_SHIPMENTS.filter(s => s.eta.startsWith('Today'));
  const recent     = PORTAL_SHIPMENTS.filter(s => s.status === 'delivered');

  return (
    <div className="bg-gradient-to-br from-navy via-navy-700 to-[#0F2040] rounded-xl overflow-hidden flex flex-col h-full">
      {/* Portal topbar */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-white/8">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 288.07 288.07" className="w-8 h-8">
            <path fill="#ffffff" fillRule="evenodd" d="M144.04,0C64.49,0,0,64.49,0,144.04s64.49,144.04,144.04,144.04,144.04-64.49,144.04-144.04S223.58,0,144.04,0Z"/>
            <circle cx="144.04" cy="144.04" r="16.76" fill="#3b82f6"/>
          </svg>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-white tracking-tight">exfresso</div>
            <div className="text-2xs text-white/40 uppercase tracking-wider">Customer Portal</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative text-white/70 hover:text-white transition-colors">
            <Icon name="notifications" size={20}/>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-neg ring-2 ring-navy"/>
          </button>
          <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center text-white text-xs font-bold">AT</div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto scroll-thin">
        {/* Run a price — hero CTA */}
        {!showQuote ? (
          <div className="px-6 pt-8 pb-6">
            <div className="text-white/60 text-sm mb-1">Good morning, Atlantic Traders</div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-4">Ship something today?</h1>
            <button
              onClick={() => setShowQuote(true)}
              className="w-full py-5 rounded-2xl bg-gradient-to-br from-teal to-teal/80 text-white font-bold text-lg hover:from-teal/90 hover:to-teal/70 transition-all shadow-xl shadow-teal/30 flex items-center justify-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon name="request_quote" size={22}/>
              </div>
              Run a price
              <Icon name="arrow_forward" size={20} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>
        ) : (
          <div className="px-6 pt-6 pb-4">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold">Get a quote</h2>
                <button onClick={() => setShowQuote(false)} className="text-white/50 hover:text-white"><Icon name="close" size={18}/></button>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <input value={quoteOrigin} onChange={e => setQuoteOrigin(e.target.value)} placeholder="Origin city or port code"
                  className="flex-1 h-10 px-3 text-sm bg-white/10 border border-white/15 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-teal/60 focus:ring-1 focus:ring-teal/40"/>
                <button className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center hover:bg-white/15">
                  <Icon name="swap_horiz" size={18} className="text-white/70"/>
                </button>
                <input value={quoteDest} onChange={e => setQuoteDest(e.target.value)} placeholder="Destination city or port code"
                  className="flex-1 h-10 px-3 text-sm bg-white/10 border border-white/15 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-teal/60 focus:ring-1 focus:ring-teal/40"/>
              </div>
              <button className="w-full h-10 bg-teal rounded-lg text-white font-bold text-sm hover:bg-teal/90 transition-colors flex items-center justify-center gap-2">
                <Icon name="search" size={18}/>Search routes
              </button>
            </div>
          </div>
        )}

        <div className="px-6 pb-8 space-y-6">
          {/* Needs attention */}
          {attention.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Icon name="priority_high" size={16} className="text-neg"/>
                <h2 className="text-sm font-bold text-white">Needs your attention</h2>
                <span className="text-2xs bg-neg/20 text-neg-100 px-1.5 py-0.5 rounded font-semibold">{attention.length}</span>
              </div>
              <div className="space-y-2">
                {attention.map(s => <PortalShipmentRow key={s.id} s={s} onOpen={setSelectedShipment}/>)}
              </div>
            </div>
          )}

          {/* Delivering today */}
          {delivering.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Icon name="local_shipping" size={16} className="text-teal-300"/>
                <h2 className="text-sm font-bold text-white">Delivering today</h2>
                <span className="text-2xs bg-teal/20 text-teal-200 px-1.5 py-0.5 rounded font-semibold">{delivering.length}</span>
              </div>
              <div className="space-y-2">
                {delivering.map(s => <PortalShipmentRow key={s.id} s={s} onOpen={setSelectedShipment}/>)}
              </div>
            </div>
          )}

          {/* Recent bookings */}
          {recent.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon name="history" size={16} className="text-white/50"/>
                  <h2 className="text-sm font-bold text-white">Recent</h2>
                </div>
                <button className="text-xs text-teal-300 hover:text-teal-200 font-medium">View all →</button>
              </div>
              <div className="space-y-2">
                {recent.map(s => <PortalShipmentRow key={s.id} s={s} onOpen={setSelectedShipment}/>)}
              </div>
            </div>
          )}

          {/* Shareable tracking link note */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/8 flex items-center gap-3">
            <Icon name="link" size={18} className="text-teal-300 flex-shrink-0"/>
            <div className="flex-1">
              <div className="text-xs font-semibold text-white">Shareable tracking links</div>
              <div className="text-2xs text-white/50 mt-0.5">Share a live link for any shipment — no login required. Not recommended for high-risk routes.</div>
            </div>
            <Button size="sm" variant="ghost" className="!text-teal-300 !hover:bg-white/10">Generate link</Button>
          </div>
        </div>
      </div>

      {selectedShipment && (
        <PortalShipmentDetail s={selectedShipment} onClose={() => setSelectedShipment(null)}/>
      )}
    </div>
  );
}

Object.assign(window, { VariantD_Portal });
