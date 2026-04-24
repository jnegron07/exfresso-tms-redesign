// Transport Flow — Variant B: Shipment War Room (redesigned)
// Single long-scroll screen (no tabs) — print-ready.
// Multi-leg state machine + real-time ledger + recost engine.
// Requirement: "Pantalla de Detalle Única — sin pestañas, apta para impresión"

const WR_LEGS = [
  { id:'leg-1', seq:1, label:'Origin Pickup',       mode:'road',  from:'Rotterdam Warehouse', to:'Rotterdam Port (RTM)',    carrier:'DHL Freight',        vehicle:'Truck MX-441',    etd:'Apr 05 07:00', eta:'Apr 05 09:30', actualEta:null,         status:'done',       docs:['CMR','Packing List'],  cost:420  },
  { id:'leg-2', seq:2, label:'Ocean Antwerp → NYC', mode:'ocean', from:'Rotterdam Port (RTM)', to:'Port of New York (NYC)', carrier:'MSC',                 vehicle:'Ever Given',      etd:'Apr 05 18:00', eta:'Apr 20 06:00', actualEta:'Apr 20 03:10', status:'done',      docs:['BL','Manifest'],       cost:11200 },
  { id:'leg-3', seq:3, label:'US Customs Clearance', mode:null,   from:'JFK Entry Point',     to:'JFK Customs Zone',       carrier:'Expeditors US',      vehicle:'—',               etd:'Apr 20 08:00', eta:'Apr 21 12:00', actualEta:null,         status:'blocked',    docs:['ISF','Commercial Invoice'], cost:850 },
  { id:'leg-4', seq:4, label:'Drayage JFK → Warehouse', mode:'road', from:'JFK Port',         to:'Atlantic Traders WH, NJ', carrier:'FastDrop LLC',       vehicle:'TBD',             etd:'Apr 21 14:00', eta:'Apr 22 09:00', actualEta:null,         status:'planned',    docs:['Delivery Order'],      cost:680  },
  { id:'leg-5', seq:5, label:'Final Mile',          mode:'road',  from:'Atlantic Traders WH', to:'End Customer, Newark',   carrier:'To be assigned',     vehicle:'—',               etd:'Apr 22 10:00', eta:'Apr 22 14:00', actualEta:null,         status:'planned',    docs:['POD'],                 cost:200  },
];

const WR_LEG_STATUS = {
  done:    { label:'Completed',    color:'#059669', bg:'bg-pos-50',  text:'text-pos',  icon:'check_circle' },
  active:  { label:'In Progress',  color:'#0D9488', bg:'bg-teal-50', text:'text-teal', icon:'radio_button_checked' },
  blocked: { label:'Blocked',      color:'#DC2626', bg:'bg-neg-50',  text:'text-neg',  icon:'cancel' },
  planned: { label:'Planned',      color:'#94A3B8', bg:'bg-ink-100', text:'text-ink-500', icon:'radio_button_unchecked' },
};

const WR_COST_ROWS = [
  { label:'Ocean freight (RTM → NYC)',  supplier:11200, billed:14200, category:'Freight' },
  { label:'Origin trucking',           supplier:420,   billed:580,   category:'Trucking' },
  { label:'US customs brokerage',      supplier:850,   billed:1100,  category:'Customs' },
  { label:'Drayage JFK → NJ',          supplier:680,   billed:880,   category:'Trucking' },
  { label:'Final mile delivery',       supplier:200,   billed:260,   category:'Trucking' },
  { label:'Documentation / misc',      supplier:180,   billed:240,   category:'Admin' },
];

function LegStatusChip({ status }) {
  const m = WR_LEG_STATUS[status];
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-md text-2xs font-semibold px-2 py-0.5', m.bg, m.text)}>
      <Icon name={m.icon} size={11}/>
      {m.label}
    </span>
  );
}

function LegCard({ leg, isLast }) {
  const [open, setOpen] = useState(leg.status === 'blocked' || leg.status === 'active');
  const st = WR_LEG_STATUS[leg.status];
  const modeIcon = leg.mode ? (FLOW_MODE_META[leg.mode]?.icon || 'local_shipping') : 'gavel';
  const modeColor = leg.mode ? (FLOW_MODE_META[leg.mode]?.color || '#6B7A99') : '#6B7A99';
  const isLate = leg.actualEta && new Date(leg.actualEta) > new Date(leg.eta);

  return (
    <div className="relative">
      {/* Connector line */}
      {!isLast && (
        <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-ink-200 z-0"/>
      )}
      <div className={cx(
        'relative z-10 rounded-xl border overflow-hidden transition-all',
        leg.status === 'blocked' ? 'border-neg/40 shadow-sm' :
        leg.status === 'done'    ? 'border-ink-100 bg-ink-25/50' :
        'border-ink-200 bg-white shadow-sm'
      )}>
        {/* Leg header */}
        <button onClick={() => setOpen(!open)} className="w-full p-4 flex items-start gap-3 text-left hover:bg-ink-25/60 transition-colors">
          {/* Mode icon */}
          <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ring-4 ring-white shadow-sm"
            style={{background: st.color}}>
            <Icon name={leg.status === 'blocked' ? 'priority_high' : modeIcon} size={18} className="text-white"/>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-2xs font-black text-ink-400 uppercase tracking-wider">Leg {leg.seq}</span>
              <span className="text-sm font-bold text-ink-900">{leg.label}</span>
              <LegStatusChip status={leg.status}/>
              {leg.status === 'blocked' && (
                <span className="text-2xs font-semibold text-neg bg-neg/10 px-2 py-0.5 rounded-full ring-1 ring-neg/20">
                  Action required
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-xs text-ink-600">
              <span className="font-medium truncate">{leg.from}</span>
              <Icon name="arrow_forward" size={13} className="text-ink-300 flex-shrink-0"/>
              <span className="font-medium truncate">{leg.to}</span>
            </div>
            <div className="flex items-center gap-4 mt-1 text-2xs text-ink-500">
              <span className="flex items-center gap-1"><Icon name="directions_boat" size={11}/>{leg.carrier}</span>
              <span className="flex items-center gap-1"><Icon name="directions_car" size={11}/>{leg.vehicle}</span>
              <span className="flex items-center gap-1">
                <Icon name="event" size={11}/>ETD {leg.etd}
              </span>
              <span className={cx('flex items-center gap-1', isLate ? 'text-neg font-semibold' : '')}>
                <Icon name="schedule" size={11}/>ETA {leg.eta}
                {isLate && <span className="text-neg">(+1d delay)</span>}
              </span>
            </div>
          </div>
          <Icon name={open ? 'expand_less' : 'expand_more'} size={18} className="text-ink-400 flex-shrink-0 mt-1"/>
        </button>

        {/* Expanded body */}
        {open && (
          <div className="border-t border-ink-100">
            {leg.status === 'blocked' && (
              <div className="mx-4 mt-4 p-3 rounded-lg bg-neg/5 border border-neg/20">
                <div className="flex items-start gap-2.5">
                  <Icon name="priority_high" size={18} className="text-neg flex-shrink-0 mt-0.5"/>
                  <div>
                    <div className="text-sm font-bold text-neg mb-1">Customs hold — Missing commercial invoice</div>
                    <p className="text-xs text-ink-700 mb-3">US Customs requires a commercial invoice within <strong>48 hours</strong> or the container moves to bonded warehouse at $180/day.</p>
                    <div className="flex gap-2 flex-wrap">
                      <Button size="sm" variant="primary" icon="upload_file">Upload invoice</Button>
                      <Button size="sm" variant="secondary" icon="mail">Email customer</Button>
                      <Button size="sm" variant="ghost" icon="support_agent">Call broker</Button>
                      <Button size="sm" variant="ghost" icon="schedule">Update ETA</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-4 p-4">
              {/* Carrier + vehicle */}
              <div>
                <div className="text-2xs uppercase font-semibold text-ink-500 tracking-wider mb-2">Carrier</div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-ink-500">Company</span><span className="font-medium text-ink-800">{leg.carrier}</span></div>
                  <div className="flex justify-between"><span className="text-ink-500">Vehicle / vessel</span><span className="font-medium text-ink-800">{leg.vehicle}</span></div>
                  <div className="flex justify-between"><span className="text-ink-500">Carrier cost</span><span className="font-semibold text-ink-800 tabular">${leg.cost.toLocaleString()}</span></div>
                </div>
              </div>

              {/* Timeline */}
              <div>
                <div className="text-2xs uppercase font-semibold text-ink-500 tracking-wider mb-2">Schedule</div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-ink-500">ETD</span><span className="font-medium text-ink-800 tabular">{leg.etd}</span></div>
                  <div className="flex justify-between"><span className="text-ink-500">ETA</span><span className={cx('font-medium tabular', isLate ? 'text-neg' : 'text-ink-800')}>{leg.eta}</span></div>
                  {leg.actualEta && <div className="flex justify-between"><span className="text-ink-500">Actual arrival</span><span className="font-medium text-ink-800 tabular">{leg.actualEta}</span></div>}
                  <div className="flex justify-between pt-1 mt-1 border-t border-ink-100">
                    <span className="text-ink-500">Date propagation</span>
                    <button className="text-teal text-2xs font-semibold hover:underline flex items-center gap-0.5">
                      <Icon name="sync" size={11}/>Re-calculate
                    </button>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div>
                <div className="text-2xs uppercase font-semibold text-ink-500 tracking-wider mb-2">Documents</div>
                <div className="space-y-1">
                  {leg.docs.map((doc, i) => {
                    const isMissing = doc === 'Commercial Invoice';
                    return (
                      <div key={i} className={cx('flex items-center gap-1.5 text-xs py-0.5', isMissing ? 'text-neg font-semibold' : 'text-ink-700')}>
                        <Icon name={isMissing ? 'error' : 'check_circle'} size={13}
                          className={isMissing ? 'text-neg' : 'text-pos'}/>
                        {doc}
                        {isMissing && <button className="ml-auto text-2xs text-neg font-bold hover:underline">Upload</button>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WarRoomLedger() {
  const [recosting, setRecosting] = useState(false);
  const [recosted, setRecosted]   = useState(false);
  const [variance, setVariance]   = useState(null);

  const runRecost = () => {
    setRecosting(true);
    setTimeout(() => {
      setRecosting(false);
      setRecosted(true);
      setVariance({ label:'Current market rates are +4.2% above quoted cost', delta: +480 });
    }, 1400);
  };

  const totalSupplier = WR_COST_ROWS.reduce((a, r) => a + r.supplier, 0);
  const totalBilled   = WR_COST_ROWS.reduce((a, r) => a + r.billed, 0);
  const margin        = totalBilled - totalSupplier;
  const marginPct     = ((margin / totalBilled) * 100).toFixed(1);

  return (
    <div className="rounded-xl border border-ink-100 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="account_balance" size={18} className="text-ink-500"/>
          <h3 className="text-sm font-bold text-ink-900">Financial Ledger</h3>
          <Badge tone="teal" size="xs">Real-time</Badge>
        </div>
        <div className="flex items-center gap-2">
          {recosted && variance && (
            <div className="flex items-center gap-1.5 text-xs text-warn font-semibold bg-warn/10 px-2.5 py-1 rounded-lg">
              <Icon name="trending_up" size={14}/>
              +${variance.delta} vs quoted ({variance.label.split('are ')[1]?.split(' above')[0]})
            </div>
          )}
          <Button
            size="sm"
            variant={recosted ? 'secondary' : 'ghost'}
            icon={recosting ? 'sync' : 'currency_exchange'}
            onClick={runRecost}
            disabled={recosting}
          >
            {recosting ? 'Running…' : recosted ? 'Recost again' : 'Run Recost'}
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-ink-25 border-b border-ink-100">
              <th className="px-4 py-2.5 text-left font-semibold text-ink-500 uppercase text-2xs tracking-wider">Line item</th>
              <th className="px-4 py-2.5 text-left font-semibold text-ink-500 uppercase text-2xs tracking-wider">Category</th>
              <th className="px-4 py-2.5 text-right font-semibold text-ink-500 uppercase text-2xs tracking-wider">Supplier cost</th>
              <th className="px-4 py-2.5 text-right font-semibold text-ink-500 uppercase text-2xs tracking-wider">Customer billed</th>
              <th className="px-4 py-2.5 text-right font-semibold text-ink-500 uppercase text-2xs tracking-wider">Margin</th>
              {recosted && <th className="px-4 py-2.5 text-right font-semibold text-warn uppercase text-2xs tracking-wider">Market rate</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {WR_COST_ROWS.map((row, i) => {
              const rowMargin = row.billed - row.supplier;
              const rowMarginPct = ((rowMargin / row.billed) * 100).toFixed(0);
              const marketRate = recosted ? Math.round(row.supplier * 1.042) : null;
              const isAbove = marketRate && marketRate > row.supplier;
              return (
                <tr key={i} className="hover:bg-ink-25/50">
                  <td className="px-4 py-2.5 text-ink-800">{row.label}</td>
                  <td className="px-4 py-2.5">
                    <span className="text-2xs bg-ink-100 text-ink-600 px-2 py-0.5 rounded font-medium">{row.category}</span>
                  </td>
                  <td className="px-4 py-2.5 text-right tabular text-ink-800">${row.supplier.toLocaleString()}</td>
                  <td className="px-4 py-2.5 text-right tabular font-semibold text-ink-900">${row.billed.toLocaleString()}</td>
                  <td className="px-4 py-2.5 text-right tabular text-pos font-semibold">
                    +{rowMarginPct}%
                  </td>
                  {recosted && (
                    <td className={cx('px-4 py-2.5 text-right tabular font-semibold', isAbove ? 'text-warn' : 'text-pos')}>
                      ${marketRate?.toLocaleString()}
                      {isAbove && <Icon name="arrow_upward" size={11} className="text-warn ml-0.5"/>}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-ink-25 border-t-2 border-ink-200">
              <td className="px-4 py-3 font-bold text-ink-900" colSpan={2}>Total</td>
              <td className="px-4 py-3 text-right tabular font-bold text-ink-900">${totalSupplier.toLocaleString()}</td>
              <td className="px-4 py-3 text-right tabular font-bold text-ink-900">${totalBilled.toLocaleString()}</td>
              <td className="px-4 py-3 text-right tabular font-bold text-pos">${margin.toLocaleString()} · {marginPct}%</td>
              {recosted && (
                <td className="px-4 py-3 text-right tabular font-bold text-warn">
                  ${(totalSupplier * 1.042).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
                </td>
              )}
            </tr>
          </tfoot>
        </table>
      </div>
      {recosted && (
        <div className="px-5 py-3 border-t border-ink-100 bg-warn/5 flex items-center justify-between">
          <div className="flex items-start gap-2 text-xs text-ink-700">
            <Icon name="info" size={16} className="text-warn flex-shrink-0 mt-0.5"/>
            <span>Market rates are <strong>4.2% above</strong> your quoted cost. Consider adjusting supplier contract or margin target for next renewal.</span>
          </div>
          <Button size="sm" variant="ghost" icon="edit_note">Add note</Button>
        </div>
      )}
    </div>
  );
}

function VariantB_WarRoom() {
  const s = {
    id:'SHP-100042', customer:'Atlantic Traders', mode:'ocean',
    origin:'Antwerp, BE', destination:'New York, US',
    value:18200, carrier:'MSC', vessel:'Ever Given', blNumber:'MSC-BL-2024-7821',
    etaOriginal:'Apr 22', eta:'Apr 23', weight:'28,400 kg', volume:'38 m³',
    incoterm:'CIF', owner:'J. Doe', status:'customs',
  };

  return (
    <div className="bg-white rounded-xl border border-ink-100 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Sticky header */}
      <div className="px-5 py-3 border-b border-ink-100 flex items-center justify-between flex-shrink-0 bg-white">
        <div className="flex items-center gap-3 min-w-0">
          <button className="text-ink-400 hover:text-ink-800">
            <Icon name="arrow_back" size={18}/>
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <h2 className="font-mono text-base font-bold text-ink-900">{s.id}</h2>
              <FlowModeChip mode={s.mode}/>
              <Badge tone="neg" size="xs">
                <Icon name="priority_high" size={10}/> Customs hold — Leg 3
              </Badge>
              <Badge tone="teal" size="xs">
                <Icon name="print" size={10}/> Print-ready
              </Badge>
            </div>
            <div className="text-xs text-ink-500">
              {s.customer} · BL {s.blNumber} · {s.origin} → {s.destination} · Owner: {s.owner}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Button size="sm" variant="ghost" icon="share">Share</Button>
          <Button size="sm" variant="ghost" icon="print">Print</Button>
          <Button size="sm" variant="secondary" icon="mail">Email customer</Button>
          <Button size="sm" variant="primary" icon="upload_file">Upload doc</Button>
        </div>
      </div>

      {/* Single scroll content */}
      <div className="flex-1 overflow-y-auto scroll-thin">
        <div className="max-w-[1100px] mx-auto px-6 py-6 space-y-8">

          {/* ── Agentic Issue Banner ── */}
          <div className="rounded-xl border-2 border-neg/30 bg-neg/5 p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-9 h-9 rounded-full bg-neg text-white flex items-center justify-center flex-shrink-0">
                  <Icon name="priority_high" size={20}/>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-neg">Action required: Customs hold — Leg 3</span>
                    <Badge tone="neg" size="xs">Blocking delivery</Badge>
                  </div>
                  <p className="text-xs text-ink-700 mb-2">
                    US Customs flagged missing <strong>Commercial Invoice</strong> at JFK. Broker holding clearance slot until <strong>18:00 ET today</strong>. After that: bonded warehouse at $180/day.
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Button size="sm" variant="primary" icon="upload_file">Upload invoice</Button>
                    <Button size="sm" variant="secondary" icon="mail">Email customer</Button>
                    <Button size="sm" variant="ghost" icon="support_agent">Call broker</Button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 flex-shrink-0">
                <button className="text-2xs text-ink-500 hover:text-ink-800 flex items-center gap-1 px-2 py-1 rounded border border-ink-200 bg-white hover:bg-ink-50 transition-colors font-medium">
                  <Icon name="snooze" size={13}/> Snooze 24h
                </button>
                <button className="text-2xs text-ink-400 hover:text-ink-600 flex items-center gap-1 px-2 py-1 rounded hover:bg-ink-50 transition-colors">
                  <Icon name="close" size={13}/> Dismiss
                </button>
              </div>
            </div>
          </div>

          {/* ── Section 1: Key info + live position ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="info" size={14}/> Overview
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[
                { label:'Cargo value', value:`$${s.value.toLocaleString()}`, icon:'payments', sub:'CIF' },
                { label:'Weight / Volume', value:s.weight, icon:'scale', sub:s.volume },
                { label:'ETA (updated)', value:s.eta, icon:'schedule', sub:`Original: ${s.etaOriginal} (+1d)`, warn:true },
                { label:'Progress', value:'62%', icon:'timeline', sub:'Leg 2 of 5 done' },
              ].map((k, i) => (
                <div key={i} className={cx('p-4 rounded-xl border', k.warn ? 'bg-warn/5 border-warn/30' : 'bg-white border-ink-100')}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon name={k.icon} size={16} className={k.warn ? 'text-warn' : 'text-ink-500'}/>
                    <span className="text-2xs text-ink-500 font-semibold uppercase tracking-wider">{k.label}</span>
                  </div>
                  <div className={cx('text-xl font-bold tabular', k.warn ? 'text-warn' : 'text-ink-900')}>{k.value}</div>
                  <div className="text-2xs text-ink-500 mt-0.5">{k.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Section 2: Leg-by-leg state machine ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon name="account_tree" size={14}/> Multi-leg lifecycle · {WR_LEGS.length} legs
              </div>
              <button className="flex items-center gap-1 text-teal text-2xs font-semibold hover:text-teal/80">
                <Icon name="sync" size={12}/> Propagate dates
              </button>
            </div>
            <div className="space-y-3">
              {WR_LEGS.map((leg, i) => (
                <LegCard key={leg.id} leg={leg} isLast={i === WR_LEGS.length - 1}/>
              ))}
            </div>
          </div>

          {/* ── Section 3: Financial ledger ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="account_balance" size={14}/> Financial ledger
            </div>
            <WarRoomLedger/>
          </div>

          {/* ── Show Quotes (expanded from ledger) ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="format_list_bulleted" size={14}/> Show quotes — carriers who quoted this route
            </div>
            <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-ink-25 border-b border-ink-100">
                    <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Carrier</th>
                    <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Mode</th>
                    <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Quoted</th>
                    <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Transit</th>
                    <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {[
                    { carrier:'MSC', mode:'ocean', price:11200, days:22, status:'booked', badge:'booked' },
                    { carrier:'CMA CGM', mode:'ocean', price:10800, days:24, status:'available', badge:null },
                    { carrier:'Hapag-Lloyd', mode:'ocean', price:12100, days:21, status:'available', badge:'fastest' },
                    { carrier:'ONE Line', mode:'ocean', price:10200, days:26, status:'available', badge:'cheapest' },
                    { carrier:'SQ Cargo (via air)', mode:'air', price:24500, days:2, status:'available', badge:'fastest-overall' },
                  ].map((q, i) => (
                    <tr key={i} className={cx('hover:bg-ink-25/50', q.status==='booked' && 'bg-teal-50/30')}>
                      <td className="px-4 py-2.5 font-semibold text-ink-800">{q.carrier}</td>
                      <td className="px-4 py-2.5">
                        <span className="text-2xs bg-ink-100 text-ink-600 px-1.5 py-0.5 rounded capitalize">{q.mode}</span>
                      </td>
                      <td className="px-4 py-2.5 text-right tabular font-semibold text-ink-900">${q.price.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-right tabular text-ink-700">{q.days}d</td>
                      <td className="px-4 py-2.5 text-right">
                        {q.badge === 'booked' ? <Badge tone="teal" size="xs">Booked</Badge> :
                         q.badge === 'fastest' ? <Badge tone="info" size="xs">Fastest sea</Badge> :
                         q.badge === 'cheapest' ? <Badge tone="pos" size="xs">Cheapest</Badge> :
                         q.badge === 'fastest-overall' ? <Badge tone="info" size="xs">Fastest overall</Badge> :
                         <span className="text-2xs text-ink-500">Available</span>}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        {q.status !== 'booked' && (
                          <Button size="sm" variant="ghost" icon="swap_horiz">Rebook</Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Section 4: Activity + notes inline ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="history" size={14}/> Activity & notes
            </div>
            <div className="bg-white rounded-xl border border-ink-100 divide-y divide-ink-100">
              {[
                { icon:'priority_high', bg:'bg-neg/10', text:'text-neg', who:'System',  when:'3h ago',       msg:'Customs hold triggered at JFK. Missing: Commercial Invoice.',                          pub:false, system:true },
                { icon:'chat',         bg:'bg-ink-100', text:'text-ink-600', who:'M. Chen', when:'2h ago',  msg:'US broker confirmed they can hold clearance slot until 18:00 ET today.',            pub:false, system:false },
                { icon:'public',       bg:'bg-teal-50', text:'text-teal',    who:'J. Doe',  when:'2h ago',  msg:'Update for Atlantic Traders: Customs hold in progress. Invoice being prepared.',   pub:true,  system:false },
                { icon:'mail',         bg:'bg-blue-50', text:'text-blue-700',who:'J. Doe',  when:'2h ago',  msg:'Emailed Atlantic Traders AP. Invoice expected by 16:00.',                          pub:false, system:false },
                { icon:'description',  bg:'bg-teal-50', text:'text-teal',    who:'J. Doe',  when:'yesterday',msg:'Uploaded Packing List v2 to Leg 3 documents.',                                   pub:false, system:false },
                { icon:'flag',         bg:'bg-pos-50',  text:'text-pos',     who:'System',  when:'Apr 20',  msg:'Leg 2 complete — Ever Given arrived JFK. Starting Leg 3.',                        pub:false, system:true },
                { icon:'schedule',     bg:'bg-warn/10', text:'text-warn',    who:'System',  when:'Apr 15',  msg:'ETA updated: Apr 22 → Apr 23 (+1 day). Weather delay Atlantic crossing.',         pub:false, system:true },
              ].map((a, i) => (
                <div key={i} className={cx('px-5 py-3 flex items-start gap-3 hover:bg-ink-25/40 transition-colors group', a.pub && 'bg-teal-50/20')}>
                  <div className={cx('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5', a.bg)}>
                    <Icon name={a.icon} size={14} className={a.text}/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-ink-800 flex items-start gap-2 flex-wrap">
                      <span><span className="font-semibold">{a.who}</span> {a.msg}</span>
                      {a.pub && <span className="inline-flex items-center gap-0.5 text-2xs text-teal font-semibold bg-teal-50 px-1.5 py-0.5 rounded ring-1 ring-teal/20 flex-shrink-0"><Icon name="public" size={10}/>Visible to customer</span>}
                    </div>
                    <div className="text-2xs text-ink-400 mt-0.5">{a.when}</div>
                  </div>
                  {!a.system && (
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-2xs text-ink-500 hover:text-teal font-medium px-2 py-0.5 rounded hover:bg-teal-50 flex items-center gap-0.5 flex-shrink-0">
                      <Icon name={a.pub ? 'lock' : 'public'} size={11}/>
                      {a.pub ? 'Make private' : 'Publish'}
                    </button>
                  )}
                </div>
              ))}
              {/* Note composer with public/private */}
              <div className="px-5 py-3 bg-ink-25/40 space-y-2">
                <textarea placeholder="Add a note or @mention someone…"
                  className="w-full px-3 py-2 text-xs border border-ink-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal resize-none" rows={2}/>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
                    <div className="w-8 h-4 rounded-full bg-ink-200 relative flex items-center">
                      <div className="w-3 h-3 rounded-full bg-white shadow absolute left-0.5 transition-all"/>
                    </div>
                    <span className="text-ink-500">Visible to customer</span>
                    <Icon name="lock" size={12} className="text-ink-400"/>
                  </label>
                  <div className="flex items-center gap-1.5">
                    <IconButton icon="attach_file" size="sm"/>
                    <Button size="sm" variant="ghost" icon="send">Post note</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Section 5: Parties ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="group" size={14}/> Parties
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[
                { name:'Atlantic Traders', role:'Customer', icon:'group', color:'bg-teal-50 text-teal' },
                { name:'MSC Line',         role:'Ocean carrier', icon:'directions_boat', color:'bg-blue-50 text-blue-700' },
                { name:'Expeditors US',    role:'Customs broker', icon:'gavel', color:'bg-purple-50 text-purple-700' },
                { name:'FastDrop LLC',     role:'Final drayage', icon:'local_shipping', color:'bg-amber-50 text-amber-700' },
              ].map((p, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-ink-100">
                  <div className={cx('w-9 h-9 rounded-lg flex items-center justify-center', p.color)}>
                    <Icon name={p.icon} size={18}/>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-ink-900 truncate">{p.name}</div>
                    <div className="text-2xs text-ink-500">{p.role}</div>
                    {p.role === 'Ocean carrier' && (
                      <div className="text-2xs text-teal font-medium mt-0.5 flex items-center gap-1">
                        <Icon name="location_on" size={10}/> NJ local office: +1 (201) 555-0142
                      </div>
                    )}
                    {p.role === 'Final drayage' && (
                      <div className="text-2xs text-ink-400 mt-0.5 flex items-center gap-1">
                        <Icon name="location_on" size={10}/> Matched to Newark, NJ delivery address
                      </div>
                    )}
                  </div>
                  <div className="flex gap-1">
                    {p.role === 'Ocean carrier' && (
                      <Button size="sm" variant="ghost" icon="replay">Redispatch</Button>
                    )}
                    <IconButton icon="open_in_new" size="sm"/>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

Object.assign(window, { VariantB_WarRoom });
