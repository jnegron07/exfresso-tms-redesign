// Scope Map — full requirements from both Scott's doc + walkthrough transcript
// Updated after Apr 23 session with DaCodes

const SCOPE_MODULES = [
  {
    id: 'core',
    label: 'Core Business Logic',
    icon: 'account_tree',
    color: { bg:'bg-blue-50', text:'text-blue-700', accent:'#1D4ED8' },
    items: [
      { id:'c1', label:'Digital-only origination (all shipments start from customer quote)',  screen:'D · Portal',    status:'partial', note:'Customer portal "Run a price" CTA shown; full quote-to-booking flow not yet wired.' },
      { id:'c2', label:'Postcode-to-postcode routing with multi-leg decomposition',           screen:'B · War Room',  status:'partial', note:'5-leg model shown; full postcode routing engine not yet designed.' },
      { id:'c3', label:'Date propagation across all legs when actual date is entered',        screen:'B · War Room',  status:'partial', note:'"Propagate dates" action shown on leg header; auto-cascade logic not yet wired.' },
      { id:'c4', label:'Leg-level state machine: planning → scheduled → en route → delivered',screen:'B · War Room', status:'designed', note:'Each leg has own status chip, carrier, docs, ETD/ETA and exception subcategories.' },
      { id:'c5', label:'Booking-time schedule projection from carrier transit times',         screen:'B · War Room',  status:'partial', note:'ETD/ETA shown per leg; auto-projection at booking time not yet designed.' },
      { id:'c6', label:'Spot market auto-fill: vessel, sailing, departure/arrival dates',    screen:null,            status:'not-yet',  note:'No other TMS has this — Scott considers it a key differentiator.' },
      { id:'c7', label:'Redispatch: resend booking instruction to carrier on demand',        screen:'B · War Room',  status:'designed', note:'Redispatch button on each leg in expanded view.' },
    ],
  },
  {
    id: 'ops',
    label: 'Operational Interface',
    icon: 'manage_accounts',
    color: { bg:'bg-teal-50', text:'text-teal', accent:'#0D9488' },
    items: [
      { id:'o1', label:'Shipment list — work queues by any dimension (mode, port, tracking step)',  screen:'A · Pipeline', status:'partial', note:'Mode + owner + queue filters. Port / tracking-step dimension needs adding.' },
      { id:'o2', label:'Default sort: newest + biggest problems first (no manual column sort)',     screen:'A · Pipeline', status:'partial', note:'This is opinionated by design — Scott deliberately removed sort columns. Our table currently has sort columns; needs revisiting.' },
      { id:'o3', label:'Claim/assignment to prevent duplicate handling',                           screen:'A · Pipeline', status:'designed', note:'Claim / Release on hover. My-queue filter. Pre-claimed state shown.' },
      { id:'o4', label:'Round-robin auto-assignment rules',                                        screen:'C · Dispatch', status:'partial', note:'Round-robin indicator shown; rule config UI not yet designed.' },
      { id:'o5', label:'Single long-scroll detail screen (print-ready, no tabs)',                  screen:'B · War Room', status:'designed', note:'All sections on one scroll — overview, legs, ledger, activity, parties.' },
      { id:'o6', label:'Agentic issue list: auto-detected problems + snooze 24h',                 screen:'B · War Room', status:'designed', note:'Issue banner at top with "Address now" + "Snooze 24h" CTA.' },
      { id:'o7', label:'Notes: public/private model + publish individual note to customer portal', screen:'B · War Room', status:'designed', note:'"Publish to portal" toggle on each note; optional email trigger shown.' },
      { id:'o8', label:'Carrier local office lookup by delivery address',                         screen:'B · War Room', status:'designed', note:'Parties section surfaces carrier local contact based on delivery postcode.' },
    ],
  },
  {
    id: 'finance',
    label: 'Financial & Commercial',
    icon: 'account_balance',
    color: { bg:'bg-amber-50', text:'text-amber-700', accent:'#B45309' },
    items: [
      { id:'f1', label:'Real-time ledger: supplier cost + customer charge + auto margin',       screen:'B · War Room', status:'designed', note:'Inline table with per-line margin %. Margins auto-applied, not manually entered.' },
      { id:'f2', label:'Recost engine: re-run pricing at current market rates',                screen:'B · War Room', status:'designed', note:'"Run Recost" button shows +4.2% delta with per-line variance.' },
      { id:'f3', label:'Cost finalization: reconcile quoted vs. actual carrier invoice',       screen:'B · War Room', status:'partial', note:'Ledger shows variance column; reconciliation approval step not yet designed.' },
      { id:'f4', label:'"Show quotes": all carriers who quoted + their price',                 screen:'B · War Room', status:'designed', note:'Expandable "Show quotes" panel in ledger section.' },
      { id:'f5', label:'Invoice generation → PDF to accounting address',                      screen:null,           status:'not-yet',  note:'Not yet designed. Most forwarders use the generate-invoices button directly.' },
      { id:'f6', label:'Credit card payment — pay-now link for CC customers',                 screen:'D · Portal',   status:'designed', note:'Invoice with "Pay now" button shown in customer portal.' },
      { id:'f7', label:'Multi-currency with weekly FX updates',                               screen:null,           status:'not-yet',  note:'Currency selector and FX toggle not yet designed.' },
      { id:'f8', label:'Margin config by lane / direction (beyond product type)',             screen:null,           status:'not-yet',  note:'Scott sees this as a key build-out area for the new product.' },
      { id:'f9', label:'Accounting export to Oracle Financials, Microsoft Dynamics',         screen:null,           status:'not-yet',  note:'Export button in Shipments; format config not yet designed.' },
    ],
  },
  {
    id: 'portal',
    label: 'Customer Portal',
    icon: 'open_in_browser',
    color: { bg:'bg-purple-50', text:'text-purple-700', accent:'#7C3AED' },
    items: [
      { id:'p1', label:'"Run a price" as primary CTA',                                        screen:'D · Portal',   status:'designed', note:'Hero CTA at top of portal home. Leads quote flow.' },
      { id:'p2', label:'Home: shipments needing attention + delivering today + recent',       screen:'D · Portal',   status:'designed', note:'Three-zone home screen with urgency-first ordering.' },
      { id:'p3', label:'UPS-style milestone tracking (bottom-up visibility)',                 screen:'D · Portal',   status:'designed', note:'Simplified timeline with customer-friendly milestone labels.' },
      { id:'p4', label:'Customer doc upload from shipment CTA',                              screen:'D · Portal',   status:'designed', note:'"Upload required docs" CTA on shipment reduces ops chasing.' },
      { id:'p5', label:'Shareable tracking link (no login required)',                        screen:'D · Portal',   status:'partial',  note:'Shown as option; security caveat for high-risk regions flagged.' },
      { id:'p6', label:'Notes: only public notes visible to customer',                       screen:'D · Portal',   status:'designed', note:'Private ops notes filtered out; public notes shown in portal view.' },
      { id:'p7', label:'Ledger: customer-facing (charges only, costs hidden)',               screen:'D · Portal',   status:'designed', note:'Margined ledger shown without supplier cost column.' },
      { id:'p8', label:'Terms of service versioning + customer agreement before booking',    screen:null,           status:'not-yet',  note:'Not yet designed.' },
      { id:'p9', label:'White-label branding (logo swap per customer)',                      screen:null,           status:'not-yet',  note:'Full color theming not supported; logo only.' },
    ],
  },
  {
    id: 'integrations',
    label: 'Integrations & Data',
    icon: 'hub',
    color: { bg:'bg-ink-100', text:'text-ink-700', accent:'#475675' },
    items: [
      { id:'i1', label:'Global carrier directory maintained by Exfresso',                    screen:'C · Dispatch', status:'partial',  note:'Carrier cards shown; directory management UI not yet designed.' },
      { id:'i2', label:'Custom carrier addition by forwarder (local agents w/o IATA)',       screen:null,           status:'not-yet',  note:'Not yet designed.' },
      { id:'i3', label:'AWB stock management — auto-assign from carrier-issued stock',       screen:null,           status:'not-yet',  note:'Air shipments only; auto-numbering at booking not yet shown.' },
      { id:'i4', label:'AES customs filing via ACE (US export, forwarder credentials)',      screen:null,           status:'not-yet',  note:'US only. No open API specs — Scott flagged docs are often wrong.' },
      { id:'i5', label:'Location groups: profit centers / franchise offices',               screen:null,           status:'not-yet',  note:'Org structure config not yet designed.' },
      { id:'i6', label:'Customer config cascade: units, currency, salesperson, margins',    screen:null,           status:'not-yet',  note:'Not yet designed.' },
      { id:'i7', label:'CO₂ reporting toggle per customer',                                  screen:null,           status:'not-yet',  note:'Route Search shows CO₂ per route but customer config toggle not designed.' },
    ],
  },
  {
    id: 'reporting',
    label: 'Reporting & Funnel Visibility',
    icon: 'bar_chart',
    color: { bg:'bg-pos-50', text:'text-pos', accent:'#059669' },
    items: [
      { id:'r1', label:'Customer trend report: every quote run through portal (funnel)',     screen:null,           status:'not-yet',  note:'Scott sees this as unique — no other TMS has full quote-to-booking funnel.' },
      { id:'r2', label:'Standard ops reports: delivery times, profit, revenue + CSV export', screen:null,           status:'not-yet',  note:'Reports section in sidebar is disabled in current prototype.' },
      { id:'r3', label:'Advanced BI / SQL access for large forwarders',                     screen:null,           status:'not-yet',  note:'Scott acknowledges gap; out of current scope but needed for CargoWise market.' },
    ],
  },
  {
    id: 'gaps',
    label: 'Known Gaps (to build)',
    icon: 'construction',
    color: { bg:'bg-neg-50', text:'text-neg', accent:'#DC2626' },
    items: [
      { id:'g1', label:'Items: structured parts list with HS codes + product numbers',       screen:null,           status:'not-yet',  note:'Currently free-text. Scott cited CargoWise as having nailed this despite poor UX.' },
      { id:'g2', label:'Document template customization per customer',                       screen:null,           status:'not-yet',  note:'Frequently requested. System generates docs but templates are fixed.' },
      { id:'g3', label:'Non-US customs integrations',                                        screen:null,           status:'not-yet',  note:'CargoWise\'s single biggest competitive advantage. Massive ongoing labor to maintain.' },
    ],
  },
];

const STATUS_META_SM = {
  'designed': { label:'Designed',  tone:'pos',  icon:'check_circle',  desc:'Fully addressed in prototype' },
  'partial':  { label:'Partial',   tone:'warn', icon:'pending',       desc:'Partially addressed — some aspects missing' },
  'not-yet':  { label:'Not yet',   tone:'ink',  icon:'radio_button_unchecked', desc:'Not yet designed' },
};

function StatusChip({ status, size='sm' }) {
  const m = STATUS_META_SM[status];
  const tones = {
    pos:  'bg-pos-50 text-pos ring-pos/20',
    warn: 'bg-warn-50 text-warn ring-warn/20',
    ink:  'bg-ink-100 text-ink-600 ring-ink-200',
  };
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-md font-semibold ring-1 ring-inset',
      size === 'xs' ? 'text-2xs px-1.5 py-0.5' : 'text-xs px-2 py-0.5',
      tones[m.tone])}>
      <Icon name={m.icon} size={size === 'xs' ? 11 : 13}/>
      {m.label}
    </span>
  );
}

function ScopeModule({ mod, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen || false);
  const counts = mod.items.reduce((a, item) => { a[item.status] = (a[item.status] || 0) + 1; return a; }, {});
  const total    = mod.items.length;
  const designed = counts['designed'] || 0;
  const partial  = counts['partial']  || 0;
  const notYet   = counts['not-yet']  || 0;

  return (
    <div className="bg-white rounded-xl border border-ink-100 shadow-card overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full p-5 flex items-start gap-4 hover:bg-ink-25 transition-colors text-left">
        <div className={cx('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', mod.color.bg)}>
          <Icon name={mod.icon} size={20} className={mod.color.text}/>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-sm font-bold text-ink-900">{mod.label}</h3>
            <span className="text-2xs text-ink-500">{total} requirements</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-ink-100 rounded-full overflow-hidden flex">
              <div className="h-full bg-pos rounded-l-full transition-all" style={{width:`${(designed/total)*100}%`}}/>
              <div className="h-full bg-warn transition-all"              style={{width:`${(partial/total)*100}%`}}/>
            </div>
            <div className="flex items-center gap-3 text-2xs whitespace-nowrap">
              {designed > 0 && <span className="text-pos font-semibold">{designed} designed</span>}
              {partial  > 0 && <span className="text-warn font-semibold">{partial} partial</span>}
              {notYet   > 0 && <span className="text-ink-500">{notYet} not yet</span>}
            </div>
          </div>
        </div>
        <Icon name={open ? 'expand_less' : 'expand_more'} size={20} className="text-ink-400 mt-1 flex-shrink-0"/>
      </button>
      {open && (
        <div className="border-t border-ink-100 divide-y divide-ink-100">
          {mod.items.map(item => (
            <div key={item.id} className="px-5 py-3 flex items-start gap-4 hover:bg-ink-25/60 transition-colors">
              <Icon name={STATUS_META_SM[item.status].icon} size={18} className={cx('flex-shrink-0 mt-0.5',
                item.status==='designed' ? 'text-pos' : item.status==='partial' ? 'text-warn' : 'text-ink-300')}/>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-ink-800 font-medium mb-0.5">{item.label}</div>
                <div className="text-xs text-ink-500 leading-relaxed">{item.note}</div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {item.screen && (
                  <span className="text-2xs bg-ink-100 text-ink-600 px-2 py-0.5 rounded font-mono font-medium">{item.screen}</span>
                )}
                <StatusChip status={item.status} size="xs"/>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ScopeMap() {
  const allItems  = SCOPE_MODULES.flatMap(m => m.items);
  const total     = allItems.length;
  const designed  = allItems.filter(i => i.status === 'designed').length;
  const partial   = allItems.filter(i => i.status === 'partial').length;
  const notYet    = allItems.filter(i => i.status === 'not-yet').length;
  const coverage  = Math.round(((designed + partial * 0.5) / total) * 100);

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="bg-gradient-to-br from-navy to-navy-700 text-white rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-teal/10 rounded-full blur-3xl -mr-10 -mt-10"/>
        <div className="relative">
          <div className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-wider text-teal-300 mb-2">
            <Icon name="checklist" size={14}/> Requirements Coverage · Updated Apr 23 after Scott walkthrough
          </div>
          <h2 className="text-xl font-bold tracking-tight mb-3">Exfresso TMS — Prototype coverage</h2>
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden flex">
                <div className="h-full bg-pos rounded-l-full" style={{width:`${(designed/total)*100}%`}}/>
                <div className="h-full bg-warn"               style={{width:`${(partial/total)*100}%`}}/>
              </div>
              <div className="flex items-center gap-5 mt-2 text-xs text-white/70">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-pos"/> {designed} fully designed</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-warn"/> {partial} partial</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-white/20 rounded-sm"/> {notYet} not yet</span>
                <span className="text-white/40">of {total} total</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-5xl font-black tabular tracking-tight">{coverage}%</div>
              <div className="text-xs text-white/60 mt-1">weighted coverage</div>
            </div>
          </div>
        </div>
      </div>

      {/* Screen legend */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100">
          <h3 className="text-sm font-semibold text-ink-900">Screens in this prototype</h3>
        </div>
        <div className="grid grid-cols-5 divide-x divide-ink-100">
          {[
            { label:'A · Pipeline',    icon:'view_kanban',     color:'bg-teal-50 text-teal',          desc:'Kanban + claim + work queues' },
            { label:'B · War Room',    icon:'monitor',         color:'bg-blue-50 text-blue-700',      desc:'Single-scroll · legs · ledger · notes' },
            { label:'C · Dispatch',    icon:'bolt',            color:'bg-purple-50 text-purple-700',  desc:'Carrier matching + round-robin' },
            { label:'D · Portal',      icon:'open_in_browser', color:'bg-amber-50 text-amber-700',    desc:'Customer-facing: quote + track + pay' },
            { label:'Route Search',    icon:'alt_route',       color:'bg-ink-100 text-ink-700',       desc:'Multimodal route comparison' },
          ].map(s => (
            <div key={s.label} className="p-4 text-center">
              <div className={cx('w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2', s.color)}>
                <Icon name={s.icon} size={18}/>
              </div>
              <div className="text-xs font-bold text-ink-900 mb-0.5">{s.label}</div>
              <div className="text-2xs text-ink-500 leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Priority callout — for April 29 */}
      <Card className="!p-4 bg-gradient-to-r from-teal-50/80 to-white border-teal/30">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-teal text-white flex items-center justify-center flex-shrink-0">
            <Icon name="event" size={20}/>
          </div>
          <div className="flex-1">
            <div className="text-sm font-bold text-ink-900 mb-0.5">April 29 review call — recommended focus areas</div>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {[
                { icon:'account_tree', label:'Leg state machine', sub:'Date propagation + redispatch — Scott\'s core IP', priority:'1' },
                { icon:'currency_exchange', label:'Recost + Show quotes', sub:'Financial differentiators vs. any TMS on market', priority:'2' },
                { icon:'open_in_browser', label:'Customer portal', sub:'Digital origination model — the "original sin" of the system', priority:'3' },
              ].map(s => (
                <div key={s.label} className="flex items-start gap-2.5 p-3 bg-white rounded-lg border border-ink-100">
                  <div className="w-6 h-6 rounded-full bg-teal text-white flex items-center justify-center flex-shrink-0 text-2xs font-black">{s.priority}</div>
                  <div>
                    <div className="text-xs font-semibold text-ink-900">{s.label}</div>
                    <div className="text-2xs text-ink-500 mt-0.5 leading-relaxed">{s.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Modules */}
      <div className="space-y-3">
        {SCOPE_MODULES.map((mod, i) => <ScopeModule key={mod.id} mod={mod} defaultOpen={i < 2}/>)}
      </div>

      {/* Design note: sort columns */}
      <Card className="!p-4 border-warn/30 bg-warn/5">
        <div className="flex items-start gap-3">
          <Icon name="warning_amber" size={18} className="text-warn flex-shrink-0 mt-0.5"/>
          <div>
            <div className="text-sm font-semibold text-ink-900 mb-0.5">Design divergence: sort columns in Shipments table</div>
            <p className="text-xs text-ink-700 leading-relaxed">
              Scott deliberately removed manual sort columns from the shipment list. The default order is <strong>newest + biggest problems first</strong> — an opinionated algorithm, not user-controlled. Our current Shipments table prototype has sort columns on every header. This should be revisited to match Scott's design philosophy.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

Object.assign(window, { ScopeMap });
