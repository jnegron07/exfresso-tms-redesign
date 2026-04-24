// Finance page — 2 variants.
// Classic: standard invoices table + manual cost entry.
// Modern (Scott's vision): real-time ledger, recost engine, anti-overbilling reconciliation.

// ── Shared mock data ──────────────────────────────────────────────
const FIN_INVOICES = [
  { id:'INV-2024-1882', shipment:'SHP-100042', customer:'Atlantic Traders', issued:'Apr 21', due:'May 21', amount:14200,  currency:'USD', status:'unpaid',    method:'credit', margin:22.3 },
  { id:'INV-2024-1871', shipment:'SHP-100012', customer:'EuroCold Chain',   issued:'Apr 20', due:'May 20', amount:4800,   currency:'EUR', status:'paid',      method:'wire',   margin:24.1 },
  { id:'INV-2024-1865', shipment:'SHP-100008', customer:'Bistro Paris',     issued:'Apr 18', due:'May 18', amount:6900,   currency:'EUR', status:'unpaid',    method:'credit', margin:19.8 },
  { id:'INV-2024-1851', shipment:'SHP-099982', customer:'Iberia Gourmet',   issued:'Apr 14', due:'May 14', amount:2200,   currency:'EUR', status:'paid',      method:'wire',   margin:25.6 },
  { id:'INV-2024-1840', shipment:'SHP-099968', customer:'Asia Tech Ltd',    issued:'Apr 10', due:'May 10', amount:12800,  currency:'USD', status:'paid',      method:'credit', margin:21.5 },
  { id:'INV-2024-1832', shipment:'SHP-099941', customer:'Fresh Market SA',  issued:'Apr 08', due:'Apr 22', amount:18400,  currency:'USD', status:'overdue',   method:'wire',   margin:18.2 },
  { id:'INV-2024-1820', shipment:'SHP-099910', customer:'Gulf Imports',     issued:'Apr 03', due:'Apr 17', amount:9200,   currency:'USD', status:'overdue',   method:'credit', margin:20.1 },
];

const FIN_LEDGER = [
  { id:'SHP-100042', customer:'Atlantic Traders', mode:'ocean', supplier:11530, billed:14200, margin:18.8, status:'reconcile', recosted:true,  delta:+480 },
  { id:'SHP-100502', customer:'Atlantic Traders', mode:'air',   supplier:7100,  billed:8600,  margin:17.4, status:'ok',        recosted:false, delta:null },
  { id:'SHP-100012', customer:'EuroCold Chain',   mode:'road',  supplier:3640,  billed:4800,  margin:24.2, status:'ok',        recosted:false, delta:null },
  { id:'SHP-100008', customer:'Bistro Paris',     mode:'air',   supplier:5540,  billed:6900,  margin:19.7, status:'reconcile', recosted:true,  delta:+220 },
  { id:'SHP-099982', customer:'Iberia Gourmet',   mode:'road',  supplier:1640,  billed:2200,  margin:25.5, status:'ok',        recosted:false, delta:null },
  { id:'SHP-099968', customer:'Asia Tech Ltd',    mode:'air',   supplier:10060, billed:12800, margin:21.4, status:'ok',        recosted:false, delta:null },
  { id:'SHP-099941', customer:'Fresh Market SA',  mode:'ocean', supplier:15120, billed:18400, margin:17.8, status:'overdue',   recosted:true,  delta:-310 },
];

// ── Classic variant ───────────────────────────────────────────────
function FinanceClassic() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = FIN_INVOICES.filter(inv =>
    (statusFilter === 'all' || inv.status === statusFilter) &&
    (!search || inv.id.toLowerCase().includes(search.toLowerCase()) || inv.customer.toLowerCase().includes(search.toLowerCase()))
  );

  const statusMap = {
    paid:    'bg-pos-50 text-pos ring-pos/20',
    unpaid:  'bg-warn-50 text-warn ring-warn/20',
    overdue: 'bg-neg-50 text-neg ring-neg/20',
  };

  const totals = {
    outstanding: FIN_INVOICES.filter(i => i.status !== 'paid').reduce((a, i) => a + i.amount, 0),
    paid: FIN_INVOICES.filter(i => i.status === 'paid').reduce((a, i) => a + i.amount, 0),
    overdue: FIN_INVOICES.filter(i => i.status === 'overdue').reduce((a, i) => a + i.amount, 0),
  };

  return (
    <div className="space-y-4">
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label:'Outstanding', value:`$${totals.outstanding.toLocaleString()}`, icon:'receipt_long', tone:'warn' },
          { label:'Paid this month', value:`$${totals.paid.toLocaleString()}`,    icon:'check_circle',  tone:'pos'  },
          { label:'Overdue',         value:`$${totals.overdue.toLocaleString()}`, icon:'warning_amber', tone:'neg'  },
          { label:'Avg. margin',     value:'22.4%',                               icon:'trending_up',   tone:'teal' },
        ].map(k => (
          <Card key={k.label} className="!p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className={cx('w-8 h-8 rounded-lg flex items-center justify-center',
                k.tone==='warn'?'bg-warn-50 text-warn': k.tone==='pos'?'bg-pos-50 text-pos': k.tone==='neg'?'bg-neg-50 text-neg':'bg-teal-50 text-teal')}>
                <Icon name={k.icon} size={16}/>
              </div>
              <span className="text-2xs text-ink-500 font-semibold uppercase tracking-wider">{k.label}</span>
            </div>
            <div className="text-xl font-bold text-ink-900 tabular">{k.value}</div>
          </Card>
        ))}
      </div>

      {/* Invoices table */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center gap-3 flex-wrap">
          <Input icon="search" placeholder="Search invoice or customer…" value={search} onChange={e => setSearch(e.target.value)} className="w-72"/>
          <Select value={statusFilter} onChange={setStatusFilter} options={[
            {value:'all', label:'All statuses'},{value:'paid',label:'Paid'},{value:'unpaid',label:'Unpaid'},{value:'overdue',label:'Overdue'}
          ]} className="w-40"/>
          <div className="ml-auto flex gap-2">
            <Button variant="secondary" size="md" icon="download">Export CSV</Button>
            <Button variant="primary"   size="md" icon="add">New invoice</Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-ink-25 border-b border-ink-100">
                {['Invoice #','Shipment','Customer','Issued','Due','Amount','Currency','Method','Status',''].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {filtered.map(inv => (
                <tr key={inv.id} className="hover:bg-ink-25/50 cursor-pointer">
                  <td className="px-4 py-3 font-mono font-semibold text-ink-800">{inv.id}</td>
                  <td className="px-4 py-3 font-mono text-ink-600">{inv.shipment}</td>
                  <td className="px-4 py-3 font-medium text-ink-800">{inv.customer}</td>
                  <td className="px-4 py-3 text-ink-600 tabular">{inv.issued}</td>
                  <td className="px-4 py-3 text-ink-600 tabular">{inv.due}</td>
                  <td className="px-4 py-3 tabular font-semibold text-ink-900">${inv.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-ink-600">{inv.currency}</td>
                  <td className="px-4 py-3">
                    <span className="text-2xs bg-ink-100 text-ink-600 px-1.5 py-0.5 rounded capitalize">{inv.method}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cx('inline-flex items-center gap-1 text-2xs font-semibold px-2 py-0.5 rounded-md ring-1 ring-inset capitalize', statusMap[inv.status])}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {inv.status !== 'paid' && <Button size="sm" variant="ghost" icon="send">Send</Button>}
                      <IconButton icon="more_vert" size="sm"/>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2.5 border-t border-ink-100 text-2xs text-ink-500 flex items-center justify-between">
          <span>{filtered.length} invoices</span>
          <span className="font-semibold text-ink-800">Total: ${filtered.reduce((a,i)=>a+i.amount,0).toLocaleString()}</span>
        </div>
      </Card>
    </div>
  );
}

// ── Modern variant (Scott's vision) ──────────────────────────────
function FinanceModern() {
  const [recosting, setRecosting] = useState(false);
  const [recosted,  setRecosted]  = useState(false);
  const [selected,  setSelected]  = useState(null);

  const runRecostAll = () => {
    setRecosting(true);
    setTimeout(() => { setRecosting(false); setRecosted(true); }, 1600);
  };

  const totalMargin  = (FIN_LEDGER.reduce((a,r)=>a+(r.billed-r.supplier),0) / FIN_LEDGER.reduce((a,r)=>a+r.billed,0) * 100).toFixed(1);
  const reconcileCount = FIN_LEDGER.filter(r=>r.status==='reconcile').length;
  const overdueCount   = FIN_LEDGER.filter(r=>r.status==='overdue').length;
  const recostedAlerts = FIN_LEDGER.filter(r=>r.recosted && r.delta && r.delta > 0).length;

  return (
    <div className="space-y-5">
      {/* Header KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label:'Active margin',          value:totalMargin+'%',      delta:'+1.2pp vs last month', tone:'teal', icon:'percent' },
          { label:'Pending reconciliation', value:reconcileCount,       delta:'Needs attention',       tone:'warn', icon:'balance' },
          { label:'Overdue invoices',        value:overdueCount,         delta:'$27,600 outstanding',   tone:'neg',  icon:'receipt_long' },
          { label:'Recost alerts',           value:recostedAlerts,       delta:'Rates above quoted',    tone:'warn', icon:'currency_exchange' },
        ].map(k => (
          <Card key={k.label} className="!p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={cx('w-9 h-9 rounded-lg flex items-center justify-center',
                k.tone==='teal'?'bg-teal-50 text-teal': k.tone==='warn'?'bg-warn-50 text-warn':'bg-neg-50 text-neg')}>
                <Icon name={k.icon} size={20}/>
              </div>
            </div>
            <div className="text-2xl font-bold text-ink-900 tabular">{k.value}</div>
            <div className="text-xs text-ink-500 mt-0.5">{k.label}</div>
            <div className={cx('text-2xs font-semibold mt-1',
              k.tone==='teal'?'text-teal': k.tone==='warn'?'text-warn':'text-neg')}>{k.delta}</div>
          </Card>
        ))}
      </div>

      {/* Real-time ledger */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-ink-900">Real-time ledger</h2>
              <Badge tone="teal" size="xs">Live</Badge>
            </div>
            <p className="text-xs text-ink-500 mt-0.5">Supplier cost vs. customer charge per shipment. Margins auto-applied at quote time.</p>
          </div>
          <div className="flex items-center gap-2">
            {recosted && recostedAlerts > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-warn font-semibold bg-warn/10 px-3 py-1.5 rounded-lg">
                <Icon name="trending_up" size={14}/>
                {recostedAlerts} shipments above market rate
              </div>
            )}
            <Button
              variant={recosted ? 'secondary' : 'ghost'}
              size="md"
              icon={recosting ? 'sync' : 'currency_exchange'}
              onClick={runRecostAll}
              disabled={recosting}
            >
              {recosting ? 'Running recost…' : recosted ? 'Recost again' : 'Recost all'}
            </Button>
            <Button variant="primary" size="md" icon="receipt_long">Generate invoices</Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-ink-25 border-b border-ink-100">
                <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Shipment</th>
                <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Customer</th>
                <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Mode</th>
                <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Supplier cost</th>
                <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Customer billed</th>
                <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Margin</th>
                {recosted && <th className="px-4 py-2.5 text-right text-2xs font-semibold text-warn uppercase tracking-wider">Market rate</th>}
                <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-2.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {FIN_LEDGER.map(row => {
                const m = row.billed - row.supplier;
                const mPct = ((m / row.billed) * 100).toFixed(1);
                const marketRate = recosted && row.delta ? row.supplier + row.delta : null;
                const isAlert = recosted && row.delta && row.delta > 0;
                return (
                  <tr key={row.id} className={cx('hover:bg-ink-25/50 cursor-pointer', isAlert && 'bg-warn/5')}
                    onClick={() => setSelected(selected===row.id ? null : row.id)}>
                    <td className="px-4 py-3 font-mono font-semibold text-ink-800">{row.id}</td>
                    <td className="px-4 py-3 text-ink-700">{row.customer}</td>
                    <td className="px-4 py-3">
                      <span className="text-2xs bg-ink-100 text-ink-600 px-1.5 py-0.5 rounded capitalize">{row.mode}</span>
                    </td>
                    <td className="px-4 py-3 text-right tabular text-ink-800">${row.supplier.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right tabular font-semibold text-ink-900">${row.billed.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right tabular font-bold text-pos">+{mPct}%</td>
                    {recosted && (
                      <td className={cx('px-4 py-3 text-right tabular font-semibold', isAlert ? 'text-warn' : 'text-pos')}>
                        {marketRate ? '$'+marketRate.toLocaleString() : '—'}
                        {isAlert && <Icon name="arrow_upward" size={11} className="ml-0.5 text-warn"/>}
                      </td>
                    )}
                    <td className="px-4 py-3">
                      {row.status === 'reconcile' ? (
                        <Badge tone="warn" size="xs"><Icon name="balance" size={10}/>Reconcile</Badge>
                      ) : row.status === 'overdue' ? (
                        <Badge tone="neg" size="xs"><Icon name="schedule" size={10}/>Overdue</Badge>
                      ) : (
                        <Badge tone="pos" size="xs"><Icon name="check" size={10}/>OK</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {row.status === 'reconcile' && <Button size="sm" variant="secondary" icon="balance">Reconcile</Button>}
                        {row.status === 'overdue'   && <Button size="sm" variant="primary"   icon="send">Send invoice</Button>}
                        <IconButton icon="receipt_long" size="sm"/>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-ink-25 border-t-2 border-ink-200">
                <td colSpan={3} className="px-4 py-3 text-xs font-bold text-ink-900">Totals</td>
                <td className="px-4 py-3 text-right tabular font-bold text-ink-900">${FIN_LEDGER.reduce((a,r)=>a+r.supplier,0).toLocaleString()}</td>
                <td className="px-4 py-3 text-right tabular font-bold text-ink-900">${FIN_LEDGER.reduce((a,r)=>a+r.billed,0).toLocaleString()}</td>
                <td className="px-4 py-3 text-right tabular font-bold text-pos">+{totalMargin}%</td>
                {recosted && <td className="px-4 py-3 text-right tabular font-bold text-warn">
                  ${FIN_LEDGER.reduce((a,r)=>a+r.supplier+(r.delta||0),0).toLocaleString()}
                </td>}
                <td colSpan={2}/>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Anti-overbilling callout — direct quote from transcript */}
        <div className="mx-4 mb-4 mt-3 p-3 rounded-lg bg-ink-25 border border-ink-200 flex items-start gap-2.5">
          <Icon name="info" size={16} className="text-ink-500 flex-shrink-0 mt-0.5"/>
          <p className="text-2xs text-ink-600 leading-relaxed">
            <strong>Cost finalization:</strong> Reconcile the quoted amount against the actual carrier invoice before paying.
            "Overbilling after goods are on the boat is one of the biggest scams in freight." — Scott
          </p>
        </div>
      </Card>

      {/* Invoice queue */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-ink-900">Invoice queue</h2>
            <p className="text-xs text-ink-500 mt-0.5">PDF → customer accounting address. Credit card customers see pay-now link in portal.</p>
          </div>
          <Button variant="primary" size="md" icon="receipt_long">Generate all pending</Button>
        </div>
        <div className="divide-y divide-ink-100">
          {FIN_INVOICES.filter(i=>i.status!=='paid').map(inv => (
            <div key={inv.id} className="px-5 py-3 flex items-center gap-4 hover:bg-ink-25 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-xs font-semibold text-ink-800">{inv.id}</span>
                  <span className="text-2xs text-ink-400">·</span>
                  <span className="text-xs text-ink-600">{inv.customer}</span>
                  {inv.status === 'overdue' && <Badge tone="neg" size="xs">Overdue</Badge>}
                </div>
                <div className="text-2xs text-ink-500">Due {inv.due} · {inv.currency} · {inv.method}</div>
              </div>
              <div className="text-sm font-bold text-ink-900 tabular">${inv.amount.toLocaleString()}</div>
              <div className="flex gap-1.5">
                {inv.method === 'credit' && <Button size="sm" variant="secondary" icon="credit_card">CC link</Button>}
                <Button size="sm" variant="ghost" icon="picture_as_pdf">PDF</Button>
                <Button size="sm" variant="ghost" icon="send">Send</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FinancePage() {
  return (
    <TwoVariantPage
      classicDesc="Standard invoices table with manual cost entry, CSV export. Familiar to any accountant."
      modernDesc="Real-time ledger per shipment with auto-margins, Recost engine to re-run pricing at current market rates, anti-overbilling reconciliation, and CC pay-now links."
      modernLabel="Scott's vision"
      ClassicView={FinanceClassic}
      ModernView={FinanceModern}
    />
  );
}

Object.assign(window, { FinancePage });
