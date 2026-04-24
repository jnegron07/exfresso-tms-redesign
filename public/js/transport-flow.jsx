// Transport Flow — 3 variants exploring end-to-end shipment lifecycle.
// Ocean / Air / Road mix. Artboards rendered inside a DesignCanvas.

// =========================================================================
// Shared flow model
// =========================================================================
const FLOW_STAGES = [
  { id:'quote',     label:'Quote',       icon:'request_quote',  desc:'Customer request → priced options' },
  { id:'book',      label:'Booked',      icon:'bookmark_added', desc:'Carrier confirmed, space held' },
  { id:'pickup',    label:'Pickup',      icon:'inventory_2',    desc:'At origin — picking up cargo' },
  { id:'transit',   label:'In Transit',  icon:'local_shipping', desc:'Moving to destination' },
  { id:'customs',   label:'Customs',     icon:'gavel',          desc:'Clearance at port of entry' },
  { id:'delivery',  label:'Delivery',    icon:'check_circle',   desc:'POD captured' },
  { id:'invoice',   label:'Invoiced',    icon:'receipt_long',   desc:'Billed and closed' },
];

// Mock shipments distributed across stages + modes. Used by all 3 variants.
const FLOW_SHIPMENTS = [
  // Quote stage
  { id:'SHP-100214', customer:'Fresh Market SA',   mode:'ocean', stage:'quote',    origin:'Shanghai',  destination:'Rotterdam',   value:18400, age:'2h',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'—',            eta:'May 18' },
  { id:'SHP-100220', customer:'Bistro Paris',      mode:'air',   stage:'quote',    origin:'Mexico City',destination:'Paris',      value:7200,  age:'5h',  owner:'L. García',  risk:null,      sla:'on-track',  carrier:'—',            eta:'Apr 28' },
  { id:'SHP-100232', customer:'Andes Exports',     mode:'road',  stage:'quote',    origin:'Santiago',  destination:'Buenos Aires',value:3100,  age:'1d',  owner:'J. Doe',     risk:'pricing', sla:'on-track',  carrier:'—',            eta:'Apr 30' },
  // Booked
  { id:'SHP-100198', customer:'Iberia Gourmet',    mode:'road',  stage:'book',     origin:'Barcelona', destination:'Madrid',      value:2400,  age:'3h',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'DB Schenker',  eta:'Apr 24' },
  { id:'SHP-100176', customer:'British Fresh',     mode:'ocean', stage:'book',     origin:'Shanghai',  destination:'Felixstowe',  value:24800, age:'6h',  owner:'L. García',  risk:null,      sla:'on-track',  carrier:'Hapag-Lloyd',  eta:'May 22' },
  // Pickup
  { id:'SHP-100145', customer:'Gulf Imports',      mode:'air',   stage:'pickup',   origin:'Mumbai',    destination:'Dubai',       value:9800,  age:'4h',  owner:'M. Chen',    risk:'docs',    sla:'at-risk',   carrier:'Emirates SkyCargo', eta:'Apr 22' },
  { id:'SHP-100132', customer:'EuroCold Chain',    mode:'road',  stage:'pickup',   origin:'Rotterdam', destination:'Berlin',      value:5200,  age:'2h',  owner:'J. Doe',     risk:null,      sla:'on-track',  carrier:'DHL Freight',  eta:'Apr 23' },
  // In Transit
  { id:'SHP-100098', customer:'Atlantic Traders',  mode:'ocean', stage:'transit',  origin:'Hamburg',   destination:'New York',    value:32600, age:'9d',  owner:'L. García',  risk:'delay',   sla:'at-risk',   carrier:'MSC',          eta:'Apr 22' },
  { id:'SHP-100087', customer:'Asia Tech Ltd',     mode:'air',   stage:'transit',  origin:'Frankfurt', destination:'Hong Kong',   value:14200, age:'8h',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'Cathay Cargo', eta:'Apr 22' },
  { id:'SHP-100081', customer:'Fresh Market SA',   mode:'ocean', stage:'transit',  origin:'Ningbo',    destination:'Rotterdam',   value:28900, age:'14d', owner:'L. García',  risk:null,      sla:'on-track',  carrier:'ONE Line',     eta:'Apr 29' },
  { id:'SHP-100066', customer:'Northwind Traders', mode:'air',   stage:'transit',  origin:'Singapore', destination:'Los Angeles', value:21400, age:'16h', owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'Singapore Cargo', eta:'Apr 21' },
  // Customs
  { id:'SHP-100042', customer:'Atlantic Traders',  mode:'ocean', stage:'customs',  origin:'Antwerp',   destination:'New York',    value:18200, age:'3h',  owner:'J. Doe',     risk:'customs', sla:'blocked',   carrier:'MSC',          eta:'Apr 23' },
  { id:'SHP-100038', customer:'Gulf Imports',      mode:'air',   stage:'customs',  origin:'Mumbai',    destination:'Dubai',       value:9600,  age:'5h',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'Emirates SkyCargo', eta:'Apr 21' },
  // Delivery
  { id:'SHP-100012', customer:'EuroCold Chain',    mode:'road',  stage:'delivery', origin:'Rotterdam', destination:'Berlin',      value:4800,  age:'1h',  owner:'J. Doe',     risk:null,      sla:'on-track',  carrier:'DHL Freight',  eta:'today' },
  { id:'SHP-100008', customer:'Bistro Paris',      mode:'air',   stage:'delivery', origin:'Mexico City',destination:'Paris',      value:6900,  age:'2h',  owner:'L. García',  risk:'pod',     sla:'at-risk',   carrier:'Air France Cargo', eta:'today' },
  // Invoiced
  { id:'SHP-099982', customer:'Iberia Gourmet',    mode:'road',  stage:'invoice',  origin:'Barcelona', destination:'Madrid',      value:2200,  age:'2d',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'DB Schenker',  eta:'—' },
  { id:'SHP-099968', customer:'Asia Tech Ltd',     mode:'air',   stage:'invoice',  origin:'Hong Kong', destination:'Frankfurt',   value:12800, age:'4d',  owner:'L. García',  risk:null,      sla:'on-track',  carrier:'Cathay Cargo', eta:'—' },
];

const FLOW_MODE_META = {
  ocean: { color:'#0D9488', bg:'bg-teal-50',  text:'text-teal',  icon:'directions_boat', label:'Ocean' },
  air:   { color:'#2563EB', bg:'bg-blue-50',  text:'text-blue-700', icon:'flight',       label:'Air' },
  road:  { color:'#7C3AED', bg:'bg-purple-50',text:'text-purple-700', icon:'local_shipping', label:'Road' },
};

const SLA_META = {
  'on-track': { color:'#059669', label:'On track', dot:'bg-pos', text:'text-pos' },
  'at-risk':  { color:'#B45309', label:'At risk',  dot:'bg-warn', text:'text-warn' },
  'blocked':  { color:'#DC2626', label:'Blocked',  dot:'bg-neg',  text:'text-neg' },
};

// =========================================================================
// Shared small bits
// =========================================================================
function FlowModeChip({ mode, size='sm' }) {
  const m = FLOW_MODE_META[mode];
  return (
    <span className={cx('inline-flex items-center gap-1 rounded font-semibold', m.bg, m.text, size==='xs' ? 'text-2xs px-1 py-0.5' : 'text-2xs px-1.5 py-0.5')}>
      <Icon name={m.icon} size={size==='xs' ? 10 : 12} />
      {m.label}
    </span>
  );
}

function SLADot({ sla }) {
  const s = SLA_META[sla];
  return (
    <span className={cx('inline-flex items-center gap-1 text-2xs font-semibold', s.text)}>
      <span className={cx('w-1.5 h-1.5 rounded-full', s.dot)} />
      {s.label}
    </span>
  );
}

// =========================================================================
// VARIANT A — Pipeline Board (Kanban by flow stage)
// =========================================================================
function ShipmentMiniCard({ s, onClick, claimed, onClaim }) {
  return (
    <div className={cx(
      'w-full text-left bg-white rounded-lg border p-2.5 transition-all group relative',
      s.risk && s.sla==='blocked' ? 'border-l-2 border-l-neg border-t-ink-100 border-r-ink-100 border-b-ink-100' :
      s.risk ? 'border-l-2 border-l-warn border-t-ink-100 border-r-ink-100 border-b-ink-100' : 'border-ink-100',
      claimed ? 'ring-2 ring-teal/30 bg-teal-50/30' : 'hover:border-ink-200 hover:shadow-sm'
    )}>
      {claimed && (
        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-teal text-white rounded-full flex items-center justify-center shadow-sm z-10">
          <Icon name="person" size={11}/>
        </div>
      )}
      <button onClick={onClick} className="w-full text-left">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="font-mono text-2xs font-bold text-ink-800 truncate">{s.id}</span>
              {s.risk && <Icon name={s.sla==='blocked' ? 'priority_high' : 'warning_amber'} size={12} className={s.sla==='blocked' ? 'text-neg' : 'text-warn'} />}
            </div>
            <div className="text-2xs text-ink-500 truncate">{s.customer}</div>
          </div>
          <FlowModeChip mode={s.mode} size="xs" />
          <span className="truncate">{s.origin}</span>
          <Icon name="arrow_forward" size={10} className="text-ink-300 flex-shrink-0" />
          <span className="truncate">{s.destination}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xs text-ink-500 tabular">${(s.value/1000).toFixed(1)}k</span>
          <span className="text-2xs text-ink-400">ETA {s.eta}</span>
        </div>
      </button>
      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
        <button onClick={e => { e.stopPropagation(); onClaim(); }}
          className={cx('text-2xs font-semibold px-1.5 py-0.5 rounded flex items-center gap-0.5 transition-colors',
            claimed ? 'bg-teal/10 text-teal hover:bg-teal/20' : 'bg-ink-100 text-ink-600 hover:bg-ink-200')}>
          <Icon name={claimed ? 'person_off' : 'person_add'} size={11}/>
          {claimed ? 'Release' : 'Claim'}
        </button>
      </div>
    </div>
  );
}

function PipelineColumn({ stage, shipments, onOpenCard, claims, onClaim }) {
  const count = shipments.length;
  const atRisk = shipments.filter(s => s.sla !== 'on-track').length;
  const totalValue = shipments.reduce((a, s) => a + s.value, 0);
  return (
    <div className="flex-shrink-0 w-[260px] flex flex-col bg-ink-25 rounded-xl">
      <div className="px-3 pt-3 pb-2 border-b border-ink-100">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <Icon name={stage.icon} size={14} className="text-ink-500" />
            <span className="text-xs font-bold text-ink-800">{stage.label}</span>
            <span className="text-2xs bg-white rounded px-1.5 py-0.5 font-semibold text-ink-600 tabular">{count}</span>
          </div>
          <button className="text-ink-400 hover:text-ink-700 p-0.5 rounded hover:bg-white">
            <Icon name="add" size={14} />
          </button>
        </div>
        <div className="flex items-center justify-between text-2xs">
          <span className="text-ink-500">${(totalValue/1000).toFixed(0)}k total</span>
          {atRisk > 0 && (
            <span className="text-warn font-semibold flex items-center gap-0.5">
              <Icon name="warning_amber" size={11} />
              {atRisk} at risk
            </span>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scroll-thin px-2 py-2 space-y-2">
        {shipments.map(s => <ShipmentMiniCard key={s.id} s={s} onClick={() => onOpenCard(s)} claimed={claims?.has(s.id)} onClaim={() => onClaim(s.id)} />)}
        {count === 0 && (
          <div className="p-6 text-center">
            <div className="text-2xs text-ink-400">No shipments</div>
          </div>
        )}
      </div>
    </div>
  );
}

function VariantA_Pipeline() {
  const [modeFilter, setModeFilter] = useState('all');
  const [ownerFilter, setOwnerFilter] = useState('all');
  const [queueFilter, setQueueFilter] = useState('all'); // 'all' | 'mine' | 'unclaimed' | 'at-risk'
  const [selected, setSelected] = useState(null);
  const [claims, setClaims]   = useState(new Set(['SHP-100087','SHP-100066'])); // pre-claimed by current user

  const toggleClaim = (id) => {
    setClaims(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const shipments = FLOW_SHIPMENTS.filter(s =>
    (modeFilter === 'all' || s.mode === modeFilter) &&
    (ownerFilter === 'all' || s.owner === ownerFilter) &&
    (queueFilter === 'all' ||
     (queueFilter === 'mine'      && claims.has(s.id)) ||
     (queueFilter === 'unclaimed' && !claims.has(s.id)) ||
     (queueFilter === 'at-risk'   && s.sla !== 'on-track'))
  );
  const byStage = FLOW_STAGES.reduce((acc, st) => {
    acc[st.id] = shipments.filter(s => s.stage === st.id);
    return acc;
  }, {});

  const owners = [...new Set(FLOW_SHIPMENTS.map(s => s.owner))];

  return (
    <div className="bg-white rounded-xl border border-ink-100 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between flex-shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <h2 className="text-base font-semibold text-ink-900">Pipeline Board</h2>
            <Badge tone="teal" size="xs">Kanban</Badge>
          </div>
          <p className="text-xs text-ink-500">Drag shipments across stages · {shipments.length} visible of {FLOW_SHIPMENTS.length}</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Work queue tabs */}
          <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-lg">
            {[
              ['all','All queues','view_kanban'],
              ['mine','Mine','person'],
              ['unclaimed','Unclaimed','person_add'],
              ['at-risk','At risk','warning_amber'],
            ].map(([v,l,ic]) => (
              <button key={v} onClick={() => setQueueFilter(v)}
                className={cx('px-2 h-7 rounded-md text-2xs font-semibold transition-colors inline-flex items-center gap-1',
                  queueFilter===v ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                <Icon name={ic} size={12}/>{l}
                {v==='mine' && claims.size > 0 && <span className="bg-teal text-white rounded-full text-2xs w-4 h-4 flex items-center justify-center font-bold">{claims.size}</span>}
                {v==='at-risk' && <span className="bg-warn text-white rounded-full text-2xs w-4 h-4 flex items-center justify-center font-bold">{FLOW_SHIPMENTS.filter(s=>s.sla!=='on-track').length}</span>}
              </button>
            ))}
          </div>
          <div className="h-5 w-px bg-ink-200"/>
          {/* Mode filter */}
          <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-lg">
            {[
              ['all','All','public'],
              ['ocean','Ocean','directions_boat'],
              ['air','Air','flight'],
              ['road','Road','local_shipping'],
            ].map(([v,l,ic]) => (
              <button key={v} onClick={() => setModeFilter(v)}
                className={cx('px-2 h-7 rounded-md text-2xs font-medium transition-colors inline-flex items-center gap-1',
                  modeFilter===v ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                <Icon name={ic} size={12}/>{l}
              </button>
            ))}
          </div>
          <select value={ownerFilter} onChange={e => setOwnerFilter(e.target.value)}
            className="h-7 bg-white border border-ink-200 rounded-md text-2xs px-2 text-ink-700">
            <option value="all">All owners</option>
            {owners.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <Button variant="primary" size="sm" icon="add">New shipment</Button>
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 min-h-0 overflow-x-auto bg-gradient-to-br from-ink-25 to-ink-50 p-3">
        <div className="flex gap-3 h-full min-w-min">
          {FLOW_STAGES.map(st => (
            <PipelineColumn key={st.id} stage={st} shipments={byStage[st.id]} onOpenCard={setSelected} claims={claims} onClaim={toggleClaim} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-ink-100 text-2xs text-ink-500 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <span>Pipeline value: <span className="font-semibold text-ink-800 tabular">${(shipments.reduce((a,s)=>a+s.value,0)/1000).toFixed(0)}k</span></span>
          <span>At risk: <span className="font-semibold text-warn tabular">{shipments.filter(s=>s.sla!=='on-track').length}</span></span>
        </div>
        <span className="text-ink-400">Tip: press <kbd className="bg-ink-100 border border-ink-200 rounded px-1 font-mono text-2xs">N</kbd> to create · hover a card for quick actions</span>
      </div>

      {selected && <ShipmentQuickPeek s={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function ShipmentQuickPeek({ s, onClose }) {
  return (
    <div className="fixed right-4 bottom-4 w-[340px] bg-white rounded-xl shadow-pop ring-1 ring-ink-100 z-50 animate-in slide-in-from-bottom-2">
      <div className="p-4 border-b border-ink-100 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="font-mono text-sm font-bold text-ink-900">{s.id}</span>
            <FlowModeChip mode={s.mode} size="xs" />
          </div>
          <div className="text-xs text-ink-600">{s.customer}</div>
        </div>
        <button onClick={onClose} className="text-ink-400 hover:text-ink-700 p-0.5 -mt-0.5 -mr-0.5">
          <Icon name="close" size={18} />
        </button>
      </div>
      <div className="p-4 space-y-3 text-xs">
        <div className="flex items-center gap-2 text-ink-700">
          <span className="truncate font-medium">{s.origin}</span>
          <Icon name="arrow_forward" size={14} className="text-ink-400" />
          <span className="truncate font-medium">{s.destination}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-2xs uppercase text-ink-400 font-semibold">Carrier</div>
            <div className="text-ink-800 font-medium">{s.carrier}</div>
          </div>
          <div>
            <div className="text-2xs uppercase text-ink-400 font-semibold">ETA</div>
            <div className="text-ink-800 font-medium">{s.eta}</div>
          </div>
          <div>
            <div className="text-2xs uppercase text-ink-400 font-semibold">Value</div>
            <div className="text-ink-800 font-medium tabular">${s.value.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-2xs uppercase text-ink-400 font-semibold">SLA</div>
            <div><SLADot sla={s.sla} /></div>
          </div>
        </div>
      </div>
      <div className="p-3 border-t border-ink-100 flex items-center gap-1.5">
        <Button variant="primary" size="sm" icon="open_in_full" className="flex-1">Open war room</Button>
        <IconButton icon="chat" size="sm" />
        <IconButton icon="more_horiz" size="sm" />
      </div>
    </div>
  );
}

Object.assign(window, { VariantA_Pipeline, FlowModeChip, SLADot, FLOW_STAGES, FLOW_MODE_META, FLOW_SHIPMENTS });
