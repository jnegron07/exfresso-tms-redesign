// Transport Flow — Variant C: Dispatch Console
// Left: unassigned loads. Right: available carriers. Center: matching canvas.

const DC_LOADS = [
  { id:'LD-4421', customer:'Fresh Market SA',  mode:'road',  from:'Barcelona', to:'Madrid',     pickup:'Tomorrow 08:00', weight:'12t',   type:'Reefer',   urgency:'standard', aiScore:null },
  { id:'LD-4438', customer:'Gulf Imports',     mode:'air',   from:'Frankfurt', to:'Dubai',      pickup:'Today 18:00',    weight:'2.4t',  type:'General',  urgency:'urgent',   aiScore:null, flagged:'high-value' },
  { id:'LD-4452', customer:'Atlantic Traders', mode:'road',  from:'Rotterdam', to:'Berlin',     pickup:'Apr 23 06:00',   weight:'8t',    type:'Dry',      urgency:'standard', aiScore:null },
  { id:'LD-4460', customer:'British Fresh',    mode:'road',  from:'Felixstowe',to:'London',     pickup:'Tomorrow 14:00', weight:'22t',   type:'Reefer',   urgency:'standard', aiScore:null },
  { id:'LD-4472', customer:'Iberia Gourmet',   mode:'road',  from:'Lisbon',    to:'Porto',      pickup:'Apr 24 10:00',   weight:'6t',    type:'Dry',      urgency:'flex',     aiScore:null },
];

const DC_CARRIERS = [
  { id:'C-01', name:'DB Schenker',     mode:'road',  rating:4.8, reliability:97, capacity:3, rate:'$2,100-2,400', lanes:['EU-ES','EU-DE'], active:true,  badge:'preferred' },
  { id:'C-02', name:'DHL Freight',     mode:'road',  rating:4.6, reliability:94, capacity:5, rate:'$1,900-2,200', lanes:['EU-wide'],       active:true,  badge:'preferred' },
  { id:'C-03', name:'FastDrop LLC',    mode:'road',  rating:4.2, reliability:88, capacity:2, rate:'$1,700-2,000', lanes:['UK','EU-NL'],    active:true,  badge:null },
  { id:'C-04', name:'Emirates SkyCargo',mode:'air',  rating:4.9, reliability:98, capacity:1, rate:'$8,400-9,200', lanes:['ME','APAC'],     active:true,  badge:'preferred' },
  { id:'C-05', name:'Lufthansa Cargo', mode:'air',   rating:4.7, reliability:95, capacity:2, rate:'$7,800-8,600', lanes:['EU-ME','EU-APAC'], active:true, badge:null },
  { id:'C-06', name:'Ruben Transport', mode:'road',  rating:3.9, reliability:82, capacity:1, rate:'$1,500-1,800', lanes:['IB'],            active:false, badge:'new' },
];

// Computed: suggested matches per load — for visualizing "AI assist"
const DC_MATCHES = {
  'LD-4421': [{ id:'C-01', score:94 }, { id:'C-02', score:86 }, { id:'C-06', score:71 }],
  'LD-4438': [{ id:'C-04', score:96 }, { id:'C-05', score:91 }],
  'LD-4452': [{ id:'C-02', score:92 }, { id:'C-01', score:88 }, { id:'C-03', score:74 }],
  'LD-4460': [{ id:'C-03', score:90 }, { id:'C-02', score:84 }],
  'LD-4472': [{ id:'C-01', score:82 }, { id:'C-06', score:80 }, { id:'C-02', score:77 }],
};

function DispatchLoadCard({ load, selected, onSelect, assigned }) {
  const m = FLOW_MODE_META[load.mode];
  const urgencyMap = {
    urgent:   { text:'text-neg', bg:'bg-neg/10', label:'Urgent' },
    standard: { text:'text-ink-500', bg:'bg-ink-100', label:'Std' },
    flex:     { text:'text-pos', bg:'bg-pos/10', label:'Flex' },
  };
  const u = urgencyMap[load.urgency];
  return (
    <button
      onClick={onSelect}
      className={cx(
        'w-full text-left bg-white rounded-lg border p-3 transition-all relative',
        selected ? 'border-teal ring-2 ring-teal/20 shadow-pop' :
        assigned ? 'border-pos/40 bg-pos/5 opacity-75' :
        'border-ink-100 hover:border-ink-300 hover:shadow-sm'
      )}
    >
      {assigned && (
        <div className="absolute top-2 right-2 bg-pos text-white rounded-full w-5 h-5 flex items-center justify-center">
          <Icon name="check" size={12}/>
        </div>
      )}
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="font-mono text-xs font-bold text-ink-900">{load.id}</span>
            <FlowModeChip mode={load.mode} size="xs"/>
          </div>
          <div className="text-2xs text-ink-500 truncate">{load.customer}</div>
        </div>
        <span className={cx('text-2xs font-semibold px-1.5 py-0.5 rounded', u.text, u.bg)}>
          {u.label}
        </span>
      </div>
      <div className="flex items-center gap-1 text-xs text-ink-700 font-medium mb-1.5">
        <span className="truncate">{load.from}</span>
        <Icon name="arrow_forward" size={10} className="text-ink-300"/>
        <span className="truncate">{load.to}</span>
      </div>
      <div className="flex items-center justify-between text-2xs text-ink-500">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-0.5"><Icon name="schedule" size={10}/>{load.pickup}</span>
          <span>·</span>
          <span>{load.weight}</span>
          <span>·</span>
          <span>{load.type}</span>
        </div>
      </div>
      {load.flagged && (
        <div className="mt-1.5 flex items-center gap-1 text-2xs text-warn font-semibold">
          <Icon name="local_offer" size={10}/>
          High-value — insurance required
        </div>
      )}
    </button>
  );
}

function DispatchCarrierCard({ carrier, onAssign, matchScore, selectedLoad }) {
  const m = FLOW_MODE_META[carrier.mode];
  const modeMatches = !selectedLoad || selectedLoad.mode === carrier.mode;
  const scoreColor = !matchScore ? '' :
    matchScore >= 90 ? 'text-pos bg-pos/10 ring-pos/30' :
    matchScore >= 80 ? 'text-teal bg-teal-50 ring-teal/30' :
    'text-warn bg-warn/10 ring-warn/30';

  return (
    <div className={cx(
      'bg-white rounded-lg border p-3 transition-all',
      !modeMatches && selectedLoad ? 'opacity-40' : '',
      matchScore ? 'border-teal/40 shadow-sm' : 'border-ink-100 hover:border-ink-200',
      !carrier.active && 'bg-ink-25 opacity-60'
    )}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-xs font-bold text-ink-900 truncate">{carrier.name}</span>
            {carrier.badge === 'preferred' && (
              <span className="text-2xs font-semibold text-teal bg-teal-50 px-1 rounded ring-1 ring-teal/30">★</span>
            )}
            {carrier.badge === 'new' && (
              <span className="text-2xs font-semibold text-blue-700 bg-blue-50 px-1 rounded">NEW</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-2xs text-ink-500">
            <FlowModeChip mode={carrier.mode} size="xs"/>
            <span className="flex items-center gap-0.5">
              <Icon name="star" size={10} className="text-amber-500"/>
              {carrier.rating}
            </span>
            <span>{carrier.reliability}% on-time</span>
          </div>
        </div>
        {matchScore && (
          <span className={cx('text-2xs font-bold px-1.5 py-0.5 rounded ring-1 tabular', scoreColor)}>
            {matchScore}% match
          </span>
        )}
      </div>

      <div className="space-y-1 text-2xs mb-2.5">
        <div className="flex justify-between">
          <span className="text-ink-500">Capacity today</span>
          <span className="flex items-center gap-0.5 font-medium text-ink-800">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={cx('w-1.5 h-3 rounded-sm', i < carrier.capacity ? 'bg-teal' : 'bg-ink-100')} />
            ))}
            <span className="ml-1 tabular">{carrier.capacity}/5</span>
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-ink-500">Rate range</span>
          <span className="font-medium text-ink-800 tabular">{carrier.rate}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-ink-500">Lanes</span>
          <span className="font-medium text-ink-800 truncate">{carrier.lanes.join(', ')}</span>
        </div>
      </div>

      {selectedLoad && modeMatches ? (
        <Button variant="primary" size="sm" className="w-full" icon="link" onClick={onAssign}>
          Assign to {selectedLoad.id}
        </Button>
      ) : (
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="sm" icon="mail" className="flex-1">RFQ</Button>
          <IconButton icon="visibility" size="sm"/>
        </div>
      )}
    </div>
  );
}

function VariantC_Dispatch() {
  const [selectedLoadId, setSelectedLoadId] = useState('LD-4421');
  const [assignments, setAssignments] = useState({});  // loadId -> carrierId
  const [modeFilter, setModeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('ai');
  const [aiAssist, setAiAssist] = useState(true);

  const selectedLoad = DC_LOADS.find(l => l.id === selectedLoadId);
  const matches = selectedLoad ? DC_MATCHES[selectedLoad.id] || [] : [];
  const matchMap = matches.reduce((a, m) => (a[m.id] = m.score, a), {});

  const filteredCarriers = DC_CARRIERS.filter(c =>
    modeFilter === 'all' ? true : c.mode === modeFilter
  );
  const sortedCarriers = [...filteredCarriers].sort((a, b) => {
    if (sortBy === 'ai' && selectedLoad && aiAssist) {
      return (matchMap[b.id] || 0) - (matchMap[a.id] || 0);
    }
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'reliability') return b.reliability - a.reliability;
    return 0;
  });

  const visibleLoads = DC_LOADS;

  function assign(carrierId) {
    setAssignments(a => ({ ...a, [selectedLoadId]: carrierId }));
    // advance to next unassigned load
    const nextIdx = visibleLoads.findIndex(l => l.id === selectedLoadId) + 1;
    for (let i = nextIdx; i < visibleLoads.length + nextIdx; i++) {
      const wrap = i % visibleLoads.length;
      const l = visibleLoads[wrap];
      if (!assignments[l.id] && l.id !== selectedLoadId) {
        setSelectedLoadId(l.id);
        break;
      }
    }
  }

  const assignedCount = Object.keys(assignments).length;
  const totalRevenue = Object.entries(assignments).reduce((a, [loadId, cId]) => {
    const l = DC_LOADS.find(x => x.id === loadId);
    return a + (l ? (l.weight.includes('t') ? parseInt(l.weight) * 200 : 2000) : 0);
  }, 0);

  return (
    <div className="bg-white rounded-xl border border-ink-100 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-3 border-b border-ink-100 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-ink-900">Dispatch Console</h2>
              <Badge tone="teal" size="xs">Matcher</Badge>
            </div>
            <p className="text-xs text-ink-500">Click a load, then assign a carrier · {visibleLoads.length - assignedCount} pending / {assignedCount} assigned</p>
          </div>
          {/* AI assist toggle */}
          <label className="flex items-center gap-2 px-3 h-9 rounded-lg bg-teal-50 border border-teal/30 cursor-pointer">
            <Icon name="auto_awesome" size={14} className="text-teal"/>
            <span className="text-xs font-semibold text-teal">AI assist</span>
            <div className={cx('w-8 h-4 rounded-full transition-colors relative', aiAssist ? 'bg-teal' : 'bg-ink-200')}
              onClick={(e) => { e.preventDefault(); setAiAssist(!aiAssist); }}>
              <div className={cx('absolute top-0.5 w-3 h-3 rounded-full bg-white shadow transition-all', aiAssist ? 'left-4' : 'left-0.5')}/>
            </div>
          </label>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="text-xs text-ink-500">Est. revenue: <span className="font-bold text-pos tabular">${totalRevenue.toLocaleString()}</span></div>
          <div className="h-4 w-px bg-ink-200"/>
          {/* Round-robin indicator */}
          <div className="flex items-center gap-1.5 text-xs text-ink-600 bg-ink-50 border border-ink-200 rounded-lg px-2.5 py-1.5">
            <Icon name="autorenew" size={14} className="text-teal"/>
            <span>Round-robin: <span className="font-semibold text-ink-800">M. Chen</span></span>
            <span className="text-ink-400">→ next</span>
            <span className="font-semibold text-ink-800">L. García</span>
          </div>
          <Button variant="ghost" size="sm" icon="filter_list">Filters</Button>
          <Button variant="primary" size="sm" icon="bolt" disabled={assignedCount === 0}>Dispatch {assignedCount}</Button>
        </div>
      </div>

      {/* 3 columns */}
      <div className="flex-1 min-h-0 grid grid-cols-[320px_1fr_340px] divide-x divide-ink-100">
        {/* LEFT — loads */}
        <div className="flex flex-col min-h-0 bg-ink-25/40">
          <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between flex-shrink-0">
            <div>
              <div className="text-xs uppercase font-semibold text-ink-500 tracking-wider">Unassigned loads</div>
              <div className="text-2xs text-ink-400 mt-0.5">{visibleLoads.filter(l=>!assignments[l.id]).length} waiting</div>
            </div>
            <IconButton icon="add" size="sm"/>
          </div>
          <div className="flex-1 overflow-y-auto scroll-thin p-3 space-y-2">
            {visibleLoads.map(l => (
              <DispatchLoadCard
                key={l.id}
                load={l}
                selected={l.id === selectedLoadId}
                onSelect={() => setSelectedLoadId(l.id)}
                assigned={!!assignments[l.id]}
              />
            ))}
          </div>
        </div>

        {/* CENTER — match canvas */}
        <div className="flex flex-col min-h-0">
          {selectedLoad ? (
            <>
              <div className="px-5 py-4 border-b border-ink-100 bg-gradient-to-r from-teal-50/50 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xs font-semibold uppercase tracking-wider text-ink-500">Selected load</span>
                  <span className="font-mono text-sm font-bold text-ink-900">{selectedLoad.id}</span>
                  <FlowModeChip mode={selectedLoad.mode}/>
                  {assignments[selectedLoad.id] && (
                    <Badge tone="pos" size="xs">
                      <Icon name="check_circle" size={10}/>
                      Assigned to {DC_CARRIERS.find(c => c.id === assignments[selectedLoad.id])?.name}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex-1">
                    <div className="text-2xs text-ink-500">Origin</div>
                    <div className="font-semibold text-ink-900">{selectedLoad.from}</div>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <svg viewBox="0 0 200 40" className="w-full max-w-[220px] h-10">
                      <circle cx="15" cy="20" r="4" fill="#0D9488"/>
                      <circle cx="185" cy="20" r="4" fill="#FFB454"/>
                      <path d="M15 20 Q100 5 185 20" fill="none" stroke="#0D9488" strokeWidth="1.5" strokeDasharray="3 3"/>
                      <g transform="translate(100, 12)">
                        <rect x="-18" y="-1" width="36" height="6" rx="2" fill="white" stroke="#CBD5E1"/>
                        <text x="0" y="3.5" fontSize="5" textAnchor="middle" fill="#475569" fontWeight="600">ROUTE</text>
                      </g>
                    </svg>
                  </div>
                  <div className="flex-1 text-right">
                    <div className="text-2xs text-ink-500">Destination</div>
                    <div className="font-semibold text-ink-900">{selectedLoad.to}</div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-5 gap-3 text-xs pt-3 border-t border-ink-100">
                  <div>
                    <div className="text-2xs text-ink-500">Pickup</div>
                    <div className="font-semibold text-ink-800">{selectedLoad.pickup}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-ink-500">Weight</div>
                    <div className="font-semibold text-ink-800 tabular">{selectedLoad.weight}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-ink-500">Type</div>
                    <div className="font-semibold text-ink-800">{selectedLoad.type}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-ink-500">Customer</div>
                    <div className="font-semibold text-ink-800 truncate">{selectedLoad.customer}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-ink-500">Priority</div>
                    <div className="font-semibold text-ink-800 capitalize">{selectedLoad.urgency}</div>
                  </div>
                </div>
              </div>

              {/* AI Top suggestions */}
              {aiAssist && matches.length > 0 && (
                <div className="px-5 pt-4 pb-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon name="auto_awesome" size={14} className="text-teal"/>
                    <span className="text-xs uppercase font-semibold text-teal tracking-wider">Top suggestions</span>
                  </div>
                  <div className="bg-gradient-to-br from-teal-50 via-white to-white border border-teal/30 rounded-lg p-3">
                    <div className="text-2xs text-ink-600 mb-2">Ranked by lane history, on-time %, capacity and rate fit.</div>
                    <div className="space-y-2">
                      {matches.slice(0, 3).map(match => {
                        const c = DC_CARRIERS.find(x => x.id === match.id);
                        return (
                          <div key={match.id} className="flex items-center gap-3 bg-white p-2 rounded-md border border-ink-100">
                            <div className="w-8 h-8 rounded-full bg-ink-100 flex items-center justify-center flex-shrink-0">
                              <Icon name={FLOW_MODE_META[c.mode].icon} size={14} className="text-ink-600"/>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-ink-900">{c.name}</span>
                                <span className={cx(
                                  'text-2xs font-bold px-1.5 rounded tabular',
                                  match.score >= 90 ? 'bg-pos/15 text-pos' :
                                  match.score >= 80 ? 'bg-teal/15 text-teal' : 'bg-warn/15 text-warn'
                                )}>{match.score}%</span>
                              </div>
                              <div className="text-2xs text-ink-500">
                                {c.reliability}% on-time · {c.rate} · {c.capacity}/5 capacity
                              </div>
                            </div>
                            <Button size="sm" variant={match.score >= 90 ? 'primary' : 'ghost'} icon="bolt" onClick={() => assign(c.id)}>
                              Assign
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Why this match — inline reasoning */}
              {aiAssist && matches.length > 0 && (
                <div className="px-5 pb-4">
                  <details className="group">
                    <summary className="cursor-pointer text-2xs text-ink-500 font-semibold flex items-center gap-1 hover:text-ink-800">
                      <Icon name="expand_more" size={14} className="group-open:rotate-180 transition-transform"/>
                      Why these carriers?
                    </summary>
                    <div className="mt-2 p-3 bg-ink-25 rounded-lg text-2xs text-ink-700 space-y-1">
                      <div className="flex items-start gap-1.5"><Icon name="check" size={11} className="text-pos mt-0.5"/><span><b>{DC_CARRIERS.find(c => c.id === matches[0].id).name}</b> ran this lane 14 times in Q1 with 98% on-time.</span></div>
                      <div className="flex items-start gap-1.5"><Icon name="check" size={11} className="text-pos mt-0.5"/><span>Rate falls inside your target band ({selectedLoad.urgency === 'urgent' ? '+12% premium accepted' : 'baseline'}).</span></div>
                      <div className="flex items-start gap-1.5"><Icon name="check" size={11} className="text-pos mt-0.5"/><span>Reefer capacity confirmed for pickup window.</span></div>
                      <div className="flex items-start gap-1.5"><Icon name="info" size={11} className="text-ink-400 mt-0.5"/><span>Current fuel surcharge: +3.2% (factored in).</span></div>
                    </div>
                  </details>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center p-8">
              <div>
                <Icon name="swipe" size={48} className="mx-auto text-ink-300 mb-3"/>
                <div className="text-sm font-semibold text-ink-700">Select a load to begin matching</div>
                <div className="text-xs text-ink-500 mt-1">Pick a card from the left column.</div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — carriers */}
        <div className="flex flex-col min-h-0 bg-ink-25/40">
          <div className="px-4 py-3 border-b border-ink-100 flex-shrink-0">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs uppercase font-semibold text-ink-500 tracking-wider">Carriers</div>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="h-6 text-2xs border border-ink-200 bg-white rounded px-1.5 text-ink-700">
                <option value="ai">AI rank</option>
                <option value="rating">By rating</option>
                <option value="reliability">By reliability</option>
              </select>
            </div>
            <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-md">
              {[['all','All','public'],['ocean','Ocean','directions_boat'],['air','Air','flight'],['road','Road','local_shipping']].map(([v,l,ic]) => (
                <button key={v} onClick={() => setModeFilter(v)}
                  className={cx(
                    'flex-1 h-6 rounded text-2xs font-medium inline-flex items-center justify-center gap-0.5 transition-colors',
                    modeFilter===v ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500'
                  )}>
                  <Icon name={ic} size={10}/>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto scroll-thin p-3 space-y-2">
            {sortedCarriers.map(c => (
              <DispatchCarrierCard
                key={c.id}
                carrier={c}
                matchScore={matchMap[c.id]}
                selectedLoad={selectedLoad}
                onAssign={() => assign(c.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { VariantC_Dispatch });
