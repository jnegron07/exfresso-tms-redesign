// Findings / audit summary landing page.

const FINDINGS = [
  {
    area:'Copy & tone',
    severity:'high',
    title:'"Tactical ops" language unfit for daily operations',
    before:['"Create Intelligence Node" → create shipment', '"Deep Intelligence" → view details', '"Syncing Global Fleet…" → loader', '"Strategic Failure: Data Feed Interrupted" → error'],
    after:['"New shipment"', '"View details"', '"Loading shipments…"', '"Couldn\'t load shipments · Retry"'],
    impact:'A dispatcher closing 200 shipments loses reading speed and trust in the UI.',
  },
  {
    area:'Density in Shipments',
    severity:'high',
    title:'3 large cards per row → ~6 shipments visible',
    before:['rounded-3xl, p-7, gap-10 between cards', 'No column sorting', 'No bulk actions', 'No pagination nor virtualization', 'Filters: search + mode only'],
    after:['Dense table by default (30+ rows visible)', 'Sort, saved filters, views (All / At risk / Today / Mine)', 'Bulk: assign, export, email', 'Card view as secondary option'],
    impact:'At 500–5,000 shipments/day, the list is the most used screen; it must prioritize scanning, not decoration.',
  },
  {
    area:'Dashboard — Hierarchy',
    severity:'high',
    title:'The most valuable block (Action Required) lives at the bottom',
    before:['Generic KPIs on top', '60vh map without useful filters', 'Action list and activity feed pushed to the bottom (480px)'],
    after:['Action Inbox TOP-LEFT, actionable inline', 'Compact KPIs with sparklines and drill-down', 'Map as secondary, filterable by mode / risk / customer'],
    impact:'The dashboard should answer "what do I need to handle now", not tell a story.',
  },
  {
    area:'Visual noise',
    severity:'medium',
    title:'Cinematic effects in operational software',
    before:['blur-[150px] orbs on every page', 'Floating HUD showing "Exfresso TMS v4.0.0-build.82"', 'hover:scale-110 rotate-6 on cards', 'Pulse on dots always active'],
    after:['Consistent, neutral backgrounds', 'Animations only when real state changes', 'Pulse reserved for active alerts'],
    impact:'By normalizing the pulse, real alerts recover their signal.',
  },
  {
    area:'Route Search',
    severity:'high',
    title:'7s theatrical loading and no post-result filters',
    before:['LOADING_DURATION = 7000ms hardcoded', 'Sort by 3 keys only', 'No CO₂, reliability, transshipments', 'Routes cannot be compared side-by-side'],
    after:['Immediate skeleton + result stream (<1s)', 'Filters: mode, transshipments, carriers, CO₂, reliability', 'Compare up to 3 routes', 'Contextual Cheapest/Fastest/Greenest badges'],
    impact:'Direct savings of minutes per quote × quotes/day.',
  },
  {
    area:'Accessibility',
    severity:'medium',
    title:'Contrast below WCAG AA',
    before:['text-on-surface-variant/40 over surface-container-low/40', 'Lots of decorative text at 40% opacity', 'Inconsistency: light topbar + dark rest of the app'],
    after:['Tokens with verified AA contrast', 'Metadata at 0.65 opacity minimum', 'Single coherent theme (light by default for ops)'],
    impact:'Sustained legibility during long shifts.',
  },
  {
    area:'Sidebar',
    severity:'low',
    title:'9 flat items without grouping',
    before:['Dashboard · Shipments · Route Search · Rate Cards · Network · Documents · Finance · Contacts · Settings'],
    after:['Operations / Commercial / Back office', 'Numeric badges (pending tasks)', 'Role visible in user footer'],
    impact:'The IA scales as the module grows without reorganizing.',
  },
  {
    area:'Shipment detail',
    severity:'medium',
    title:'Isolated timeline without map, docs or notes',
    before:['3.4KB timeline', 'No shipment map', 'No visible attached documents', 'No internal notes nor history'],
    after:['3-column layout: timeline · docs+notes · map+financials', 'Inline financial ledger', 'Comments with mentions', 'Document versioning'],
    impact:'The detail is the shipment\'s "war room"; today it\'s unarmed.',
  },
];

function SeverityDot({ sev }) {
  const map = { high:'bg-neg', medium:'bg-warn', low:'bg-ink-400' };
  return <span className={cx('w-2 h-2 rounded-full', map[sev])} />;
}

function FindingCard({ f }) {
  const [open, setOpen] = useState(false);
  return (
    <Card padded={false} className="overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full p-5 flex items-start gap-4 hover:bg-ink-25 transition-colors text-left">
        <div className="mt-1"><SeverityDot sev={f.severity} /></div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xs font-semibold uppercase tracking-wider text-ink-500">{f.area}</span>
            <Badge tone={f.severity==='high'?'neg':f.severity==='medium'?'warn':'ink'} size="xs">{f.severity.toUpperCase()}</Badge>
          </div>
          <h3 className="text-base font-semibold text-ink-900">{f.title}</h3>
          <p className="text-sm text-ink-500 mt-1">{f.impact}</p>
        </div>
        <Icon name={open ? 'expand_less' : 'expand_more'} size={20} className="text-ink-400 mt-1" />
      </button>
      {open && (
        <div className="border-t border-ink-100 grid grid-cols-2 divide-x divide-ink-100">
          <div className="p-5">
            <div className="text-2xs font-semibold uppercase tracking-wider text-neg mb-2 flex items-center gap-1.5">
              <Icon name="close" size={14} /> Today
            </div>
            <ul className="space-y-1.5">
              {f.before.map((b,i) => <li key={i} className="text-sm text-ink-700 flex gap-2"><span className="text-ink-300 mt-0.5">•</span><span>{b}</span></li>)}
            </ul>
          </div>
          <div className="p-5 bg-teal-50/30">
            <div className="text-2xs font-semibold uppercase tracking-wider text-teal mb-2 flex items-center gap-1.5">
              <Icon name="check" size={14} /> Proposal
            </div>
            <ul className="space-y-1.5">
              {f.after.map((b,i) => <li key={i} className="text-sm text-ink-800 flex gap-2"><span className="text-teal mt-0.5">•</span><span>{b}</span></li>)}
            </ul>
          </div>
        </div>
      )}
    </Card>
  );
}

function FindingsPage({ onNavigate }) {
  const high   = FINDINGS.filter(f => f.severity==='high').length;
  const medium = FINDINGS.filter(f => f.severity==='medium').length;
  const low    = FINDINGS.filter(f => f.severity==='low').length;
  const [activeTab, setActiveTab] = useState('findings');

  return (
    <div className="space-y-5">
      {/* Page tabs */}
      <div className="flex items-center gap-1 border-b border-ink-100 -mb-1">
        {[
          { id:'findings', label:'UX Findings', icon:'rule', count: high + medium + low },
          { id:'scope',    label:'Requirements Coverage', icon:'checklist', count: null },
        ].map(t => {
          const active = activeTab === t.id;
          return (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={cx('relative px-4 h-11 text-sm font-medium transition-colors inline-flex items-center gap-2',
                active ? 'text-teal' : 'text-ink-500 hover:text-ink-800')}>
              <Icon name={t.icon} size={16}/>
              {t.label}
              {t.count !== null && (
                <span className={cx('text-2xs px-1.5 py-0.5 rounded-md font-semibold',
                  active ? 'bg-teal/10 text-teal' : 'bg-ink-100 text-ink-500')}>{t.count}</span>
              )}
              {active && <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-teal rounded-full"/>}
            </button>
          );
        })}
      </div>

      {activeTab === 'scope' && <ScopeMap />}
      {activeTab === 'findings' && <div className="space-y-6">
      {/* Intro */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-gradient-to-br from-navy to-navy-700 text-white rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-teal/10 rounded-full blur-3xl -mr-20 -mt-20" />
          <div className="relative">
            <div className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-wider text-teal-300 mb-2">
              <Icon name="rule" size={14} /> UX audit · exfresso-tms @ master
            </div>
            <h1 className="text-2xl font-bold mb-2 tracking-tight">Improvement areas detected in the TMS</h1>
            <p className="text-sm text-white/75 max-w-2xl mb-5 leading-relaxed">
              The product has a solid technical foundation (Next.js 16, shadcn/ui, Tailwind v4, Mapbox, React Query) and well-thought-out tokens, but the tone and density are optimized for a video demo, not for a dispatcher handling 500–5,000 shipments/day. I kept navy + teal and reorganized what slows down operators.
            </p>
            <div className="flex gap-2">
              <Button variant="primary" icon="visibility" onClick={() => onNavigate('dashboard')}>View proposal</Button>
              <Button variant="secondary" icon="open_in_new" onClick={() => window.open('https://github.com/jnegron07/exfresso-tms','_blank')} className="!bg-white/10 !text-white !ring-white/20 hover:!bg-white/15">Repo on GitHub</Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <Card className="flex items-center justify-between">
            <div>
              <div className="text-2xs uppercase tracking-wider text-ink-500 font-semibold">Critical</div>
              <div className="text-3xl font-bold text-ink-900 tabular mt-0.5">{high}</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-neg-50 text-neg flex items-center justify-center">
              <Icon name="priority_high" size={24} />
            </div>
          </Card>
          <Card className="flex items-center justify-between">
            <div>
              <div className="text-2xs uppercase tracking-wider text-ink-500 font-semibold">Important</div>
              <div className="text-3xl font-bold text-ink-900 tabular mt-0.5">{medium}</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-warn-50 text-warn flex items-center justify-center">
              <Icon name="warning_amber" size={24} />
            </div>
          </Card>
        </div>
      </div>

      {/* Prototype index */}
      <Card padded={false}>
        <div className="p-5 border-b border-ink-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-ink-900">Redesigned screens in this prototype</h2>
            <p className="text-sm text-ink-500 mt-0.5">Interactive — navigate, filter, select and compare.</p>
          </div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-ink-100">
          {[
            { id:'dashboard', icon:'space_dashboard', title:'Dashboard', desc:'Priority Action Inbox + KPIs with sparklines + operational map with filters.' },
            { id:'shipments', icon:'local_shipping',  title:'Shipments', desc:'Dense table by default, saved filters, bulk actions, role-based views.' },
            { id:'routes',    icon:'alt_route',       title:'Route Search', desc:'Fast response, post-result filters, compare up to 3 routes.' },
          ].map(p => (
            <button key={p.id} onClick={() => onNavigate(p.id)} className="p-5 text-left hover:bg-ink-25 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal flex items-center justify-center mb-3 group-hover:bg-teal group-hover:text-white transition-colors">
                <Icon name={p.icon} size={22} />
              </div>
              <div className="text-sm font-semibold text-ink-900 mb-1 flex items-center gap-1.5">{p.title} <Icon name="arrow_forward" size={14} className="text-ink-400 group-hover:text-teal group-hover:translate-x-0.5 transition-all" /></div>
              <p className="text-xs text-ink-500 leading-relaxed">{p.desc}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Findings */}
      <div>
        <SectionHeader
          title="Findings"
          subtitle={`${FINDINGS.length} areas — click to see before / after`}
          right={
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-ink-600"><SeverityDot sev="high" /> Critical</span>
              <span className="flex items-center gap-1.5 text-ink-600"><SeverityDot sev="medium" /> Important</span>
              <span className="flex items-center gap-1.5 text-ink-600"><SeverityDot sev="low" /> Minor</span>
            </div>
          }
        />
        <div className="space-y-3">
          {FINDINGS.map((f, i) => <FindingCard key={i} f={f} />)}
        </div>
      </div>
      </div>} {/* end findings tab */}
    </div>
  );
}

Object.assign(window, { FindingsPage });
