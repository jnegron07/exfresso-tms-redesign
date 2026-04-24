// Route Search — fast results, post-result filters, compare up to 3.

function LegChip({ leg }) {
  const meta = window.TMS_DATA.MODE_META[leg.mode] || { icon:'local_shipping', color:'#6B7A99' };
  return (
    <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-ink-50 border border-ink-100">
      <Icon name={meta.icon} size={14} style={{color: meta.color}} />
      <span className="text-2xs font-medium text-ink-700">{leg.days < 1 ? (leg.days*24).toFixed(0)+'h' : leg.days+'d'}</span>
    </div>
  );
}

function RouteCard({ r, selected, onToggle, onExpand, expanded, compareDisabled }) {
  const transitStr = r.transitDays < 2
    ? (r.transitDays*24).toFixed(0)+'h'
    : r.transitDays+' days';

  const badgeTone = { 'Cheapest':'pos', 'Fastest':'info', 'Lowest CO₂':'teal', 'Low CO₂':'teal', 'Most Direct':'ink', 'Balanced':'ink' };

  const dominantMode = r.legs.filter(l => l.mode !== 'Road').map(l => l.mode)[0] || r.legs[0].mode;
  const modeMeta = window.TMS_DATA.MODE_META[dominantMode];

  return (
    <Card padded={false} className={cx('overflow-hidden transition-all', selected && 'ring-2 ring-teal')}>
      <div className="p-4 flex items-start gap-4">
        {/* Select checkbox */}
        <div className="pt-1">
          <Checkbox checked={selected} onChange={onToggle} />
        </div>

        {/* Left: mode icon + legs */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2 flex-wrap">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background: modeMeta.color+'14', color: modeMeta.color}}>
              <Icon name={modeMeta.icon} size={18} />
            </div>
            <div>
              <div className="text-sm font-semibold text-ink-900">{r.carriers.join(' · ')}</div>
              <div className="text-2xs text-ink-500">
                {r.legs.filter(l => l.mode === 'Ocean').map(l => l.vessel).filter(Boolean).join(', ') || `${r.legCount} leg${r.legCount>1?'s':''} · ${r.transshipments} transshipment${r.transshipments===1?'':'s'}`}
              </div>
            </div>
            <div className="ml-auto flex flex-wrap gap-1">
              {r.badges.map(b => <Badge key={b} tone={badgeTone[b]||'ink'} size="xs">{b}</Badge>)}
            </div>
          </div>

          {/* Visual route: chained legs */}
          <div className="flex items-center gap-1 mt-3 overflow-x-auto scroll-thin">
            {r.legs.map((leg, i) => (
              <React.Fragment key={i}>
                <LegChip leg={leg} />
                {i < r.legs.length - 1 && <Icon name="east" size={14} className="text-ink-300 flex-shrink-0" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Center: key metrics grid */}
        <div className="grid grid-cols-4 gap-x-6 gap-y-2 text-right min-w-[400px]">
          <div>
            <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500">Transit</div>
            <div className="text-lg font-bold text-ink-900 tabular">{transitStr}</div>
          </div>
          <div>
            <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500">Price</div>
            <div className="text-lg font-bold text-ink-900 tabular">${r.price.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500">Reliability</div>
            <div className="text-lg font-bold tabular flex items-center justify-end gap-1">
              <span className={r.reliability >= 92 ? 'text-pos' : r.reliability >= 85 ? 'text-warn' : 'text-neg'}>{r.reliability}</span>
              <span className="text-sm text-ink-400">%</span>
            </div>
          </div>
          <div>
            <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500">CO₂</div>
            <div className="text-lg font-bold text-ink-900 tabular">{(r.co2/1000).toFixed(1)}t</div>
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex flex-col gap-1.5 ml-2">
          <Button size="sm" variant="primary">Book</Button>
          <Button size="sm" variant="secondary">Quote</Button>
          <button onClick={onExpand} className="text-2xs text-ink-500 hover:text-ink-800 font-medium flex items-center justify-center gap-1">
            {expanded ? 'Less' : 'Details'} <Icon name={expanded?'expand_less':'expand_more'} size={14} />
          </button>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="border-t border-ink-100 bg-ink-25 p-5 grid grid-cols-3 gap-6">
          <div>
            <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500 mb-2">Price breakdown</div>
            <div className="space-y-1.5">
              {r.breakdown.map((b,i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-ink-600">{b.label}</span>
                  <span className="tabular text-ink-900 font-medium">${b.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="flex justify-between text-sm pt-2 border-t border-ink-100 font-semibold">
                <span className="text-ink-900">Total</span>
                <span className="tabular text-ink-900">${r.price.toLocaleString()}</span>
              </div>
            </div>
          </div>
          <div>
            <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500 mb-2">Leg-by-leg</div>
            <div className="space-y-2">
              {r.legs.map((leg,i) => {
                const meta = window.TMS_DATA.MODE_META[leg.mode];
                return (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <div className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0 mt-0.5" style={{background: meta.color+'14', color: meta.color}}>
                      <Icon name={meta.icon} size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-ink-800">{leg.from} → {leg.to}</div>
                      <div className="text-2xs text-ink-500">
                        {leg.mode} · {leg.days < 1 ? (leg.days*24).toFixed(0)+'h' : leg.days+' days'}
                        {leg.carrier && ' · '+leg.carrier}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div>
            <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500 mb-2">Schedule & terms</div>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between"><span className="text-ink-500">Booking cutoff</span><span className="tabular text-ink-800">{new Date(r.cutoff).toLocaleDateString('en',{month:'short',day:'numeric'})}</span></div>
              <div className="flex justify-between"><span className="text-ink-500">Transshipments</span><span className="tabular text-ink-800">{r.transshipments}</span></div>
              <div className="flex justify-between"><span className="text-ink-500">On-time (90d)</span><span className="tabular text-ink-800">{r.reliability}%</span></div>
              <div className="flex justify-between"><span className="text-ink-500">Free days</span><span className="tabular text-ink-800">7</span></div>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}

function ComparePanel({ routes, onClose, onClear }) {
  if (routes.length === 0) return null;
  const rows = [
    { key:'transit',     label:'Transit time', fmt:(r) => r.transitDays < 2 ? (r.transitDays*24).toFixed(0)+'h' : r.transitDays+' days', winner:(all)=>all.reduce((a,b)=>a.transitDays<=b.transitDays?a:b).id },
    { key:'price',       label:'Price',        fmt:(r) => '$'+r.price.toLocaleString(), winner:(all)=>all.reduce((a,b)=>a.price<=b.price?a:b).id },
    { key:'reliability', label:'Reliability',  fmt:(r) => r.reliability+'%', winner:(all)=>all.reduce((a,b)=>a.reliability>=b.reliability?a:b).id },
    { key:'co2',         label:'CO₂ emissions',fmt:(r) => (r.co2/1000).toFixed(1)+'t', winner:(all)=>all.reduce((a,b)=>a.co2<=b.co2?a:b).id },
    { key:'transship',   label:'Transshipments', fmt:(r) => r.transshipments, winner:(all)=>all.reduce((a,b)=>a.transshipments<=b.transshipments?a:b).id },
    { key:'legs',        label:'Legs', fmt:(r) => r.legCount },
    { key:'carriers',    label:'Carriers', fmt:(r) => r.carriers.join(', ') },
    { key:'cutoff',      label:'Booking cutoff', fmt:(r) => new Date(r.cutoff).toLocaleDateString('en',{month:'short',day:'numeric'}) },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t-2 border-teal shadow-pop animate-in">
      <div className="max-w-[1600px] mx-auto">
        <div className="px-6 py-3 border-b border-ink-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="compare_arrows" size={18} className="text-teal" />
            <h3 className="text-sm font-semibold text-ink-900">Comparing {routes.length} route{routes.length>1?'s':''}</h3>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost" icon="close_small" onClick={onClear}>Clear all</Button>
            <Button size="sm" variant="primary" icon="send">Request quotes</Button>
            <IconButton icon="close" size="sm" onClick={onClose} />
          </div>
        </div>
        <div className="p-4 overflow-x-auto scroll-thin">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr>
                <th className="w-[180px]"></th>
                {routes.map((r,i) => (
                  <th key={r.id} className="px-3 py-2 text-left">
                    <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500">Option {String.fromCharCode(65+i)}</div>
                    <div className="text-sm font-semibold text-ink-900">{r.carriers[0]}</div>
                    <div className="flex gap-1 mt-1 flex-wrap">{r.badges.slice(0,1).map(b => <Badge key={b} size="xs" tone="teal">{b}</Badge>)}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {rows.map(row => {
                const winnerId = row.winner ? row.winner(routes) : null;
                return (
                  <tr key={row.key}>
                    <td className="px-3 py-2 text-2xs uppercase font-semibold tracking-wider text-ink-500 whitespace-nowrap">{row.label}</td>
                    {routes.map(r => {
                      const isWinner = r.id === winnerId;
                      return (
                        <td key={r.id} className={cx('px-3 py-2 text-sm tabular', isWinner ? 'font-bold text-teal' : 'text-ink-800')}>
                          {row.fmt(r)}
                          {isWinner && <Icon name="check_circle" size={14} className="inline ml-1.5 text-teal" />}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function RouteSearchPage() {
  const [origin, setOrigin]           = useState('SGSIN');
  const [destination, setDestination] = useState('NLRTM');
  const [date, setDate]               = useState('2026-04-20');
  const [cargoType, setCargoType]     = useState('FCL 40HC');

  const [loading, setLoading]   = useState(false);
  const [hasSearched, setHasSearched] = useState(true);

  // Filters (post-result)
  const [modes, setModes]       = useState({ Ocean:true, Air:true, Road:true, Rail:true });
  const [maxTransship, setMaxTransship] = useState(3);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [minRel, setMinRel]     = useState(80);
  const [sortBy, setSortBy]     = useState('balanced');

  const [compare, setCompare]   = useState(new Set());
  const [expandedId, setExpandedId] = useState(null);
  const [showCompare, setShowCompare] = useState(true);

  const runSearch = () => {
    setLoading(true);
    setHasSearched(true);
    setTimeout(() => { setLoading(false); }, 650);
  };

  // Apply filters + sort
  const results = useMemo(() => {
    let r = window.TMS_DATA.ROUTES.filter(route => {
      const mainMode = route.legs.find(l => l.mode !== 'Road')?.mode || route.legs[0].mode;
      if (!modes[mainMode]) return false;
      if (route.transshipments > maxTransship) return false;
      if (route.price > maxPrice) return false;
      if (route.reliability < minRel) return false;
      return true;
    });
    r = [...r].sort((a,b) => {
      switch(sortBy) {
        case 'cheapest': return a.price - b.price;
        case 'fastest':  return a.transitDays - b.transitDays;
        case 'greenest': return a.co2 - b.co2;
        case 'reliable': return b.reliability - a.reliability;
        default: {
          // balanced score: normalized sum
          const score = (x) => (x.price/10000)*0.3 + (x.transitDays/30)*0.3 + ((100-x.reliability)/20)*0.2 + (x.co2/5000)*0.2;
          return score(a) - score(b);
        }
      }
    });
    return r;
  }, [modes, maxTransship, maxPrice, minRel, sortBy]);

  const toggleCompare = (id) => {
    const n = new Set(compare);
    if (n.has(id)) n.delete(id);
    else if (n.size < 3) n.add(id);
    setCompare(n);
  };

  const compareRoutes = Array.from(compare).map(id => window.TMS_DATA.ROUTES.find(r => r.id === id)).filter(Boolean);
  const portOptions = window.TMS_DATA.PORTS.map(p => ({ value: p.code, label: `${p.code} · ${p.city}` }));

  return (
    <div className="space-y-5" style={{paddingBottom: compareRoutes.length > 0 && showCompare ? 380 : 0}}>
      {/* Search form */}
      <Card className="!p-4">
        <div className="flex items-end gap-3 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <label className="text-2xs font-semibold uppercase tracking-wider text-ink-500 block mb-1">Origin</label>
            <Select value={origin} onChange={setOrigin} options={portOptions} />
          </div>
          <div className="pb-2">
            <IconButton icon="swap_horiz" onClick={() => { const o=origin; setOrigin(destination); setDestination(o); }} />
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="text-2xs font-semibold uppercase tracking-wider text-ink-500 block mb-1">Destination</label>
            <Select value={destination} onChange={setDestination} options={portOptions} />
          </div>
          <div className="w-[160px]">
            <label className="text-2xs font-semibold uppercase tracking-wider text-ink-500 block mb-1">Ready date</label>
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="h-9 w-full bg-white border border-ink-200 rounded-lg px-3 text-sm text-ink-900 focus:border-teal focus:ring-2 focus:ring-teal/20" />
          </div>
          <div className="w-[150px]">
            <label className="text-2xs font-semibold uppercase tracking-wider text-ink-500 block mb-1">Cargo</label>
            <Select value={cargoType} onChange={setCargoType} options={[
              {value:'FCL 40HC', label:'FCL 40HC'},
              {value:'FCL 20DV', label:'FCL 20DV'},
              {value:'LCL',      label:'LCL'},
              {value:'Air',      label:'Air GCR'},
              {value:'FTL',      label:'FTL'},
            ]} />
          </div>
          <Button variant="primary" size="lg" icon="search" onClick={runSearch}>Search routes</Button>
        </div>
      </Card>

      {hasSearched && (
        <div className="grid grid-cols-4 gap-5">
          {/* Filters */}
          <aside className="col-span-1 space-y-4 sticky top-20 self-start">
            <Card padded={false}>
              <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between">
                <div className="text-sm font-semibold text-ink-900">Filters</div>
                <button className="text-2xs text-ink-500 hover:text-ink-800 font-medium" onClick={() => {
                  setModes({Ocean:true,Air:true,Road:true,Rail:true});
                  setMaxTransship(3); setMaxPrice(10000); setMinRel(80);
                }}>Reset</button>
              </div>
              <div className="p-4 space-y-5">
                <div>
                  <div className="text-2xs font-semibold uppercase tracking-wider text-ink-500 mb-2">Transport mode</div>
                  <div className="space-y-1.5">
                    {Object.keys(modes).map(m => {
                      const meta = window.TMS_DATA.MODE_META[m];
                      return (
                        <label key={m} className="flex items-center gap-2 cursor-pointer">
                          <Checkbox checked={modes[m]} onChange={(v)=>setModes({...modes,[m]:v})} />
                          <Icon name={meta.icon} size={16} style={{color: meta.color}} />
                          <span className="text-sm text-ink-800">{m}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xs font-semibold uppercase tracking-wider text-ink-500">Max price</span>
                    <span className="text-xs tabular text-ink-800 font-semibold">${maxPrice.toLocaleString()}</span>
                  </div>
                  <input type="range" min="2000" max="10000" step="100" value={maxPrice} onChange={e=>setMaxPrice(+e.target.value)} className="w-full accent-teal" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xs font-semibold uppercase tracking-wider text-ink-500">Max transshipments</span>
                    <span className="text-xs tabular text-ink-800 font-semibold">{maxTransship}</span>
                  </div>
                  <input type="range" min="0" max="3" step="1" value={maxTransship} onChange={e=>setMaxTransship(+e.target.value)} className="w-full accent-teal" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xs font-semibold uppercase tracking-wider text-ink-500">Min reliability</span>
                    <span className="text-xs tabular text-ink-800 font-semibold">{minRel}%</span>
                  </div>
                  <input type="range" min="70" max="99" step="1" value={minRel} onChange={e=>setMinRel(+e.target.value)} className="w-full accent-teal" />
                </div>
              </div>
            </Card>

            <Card className="!p-4 bg-gradient-to-br from-teal-50 to-white">
              <div className="flex items-start gap-2">
                <Icon name="tips_and_updates" size={18} className="text-teal flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-ink-900 mb-0.5">Tip</div>
                  <p className="text-2xs text-ink-600 leading-relaxed">
                    Select up to 3 routes to compare side-by-side. Best in class for each metric is highlighted automatically.
                  </p>
                </div>
              </div>
            </Card>
          </aside>

          {/* Results */}
          <div className="col-span-3 space-y-3">
            {loading ? (
              <div className="space-y-3">
                {[1,2,3].map(i => (
                  <Card key={i} className="!p-5 animate-pulse">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-ink-100" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-ink-100 rounded w-1/3" />
                        <div className="h-3 bg-ink-100 rounded w-1/2" />
                      </div>
                      <div className="h-8 w-24 bg-ink-100 rounded" />
                    </div>
                  </Card>
                ))}
                <div className="text-center text-xs text-ink-500">Searching {results.length}+ routes…</div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-ink-500">
                    <span className="font-semibold text-ink-900 tabular">{results.length}</span> routes found from <span className="font-mono font-medium text-ink-800">{origin}</span> to <span className="font-mono font-medium text-ink-800">{destination}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xs uppercase font-semibold tracking-wider text-ink-500">Sort by</span>
                    <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-lg">
                      {[
                        { v:'balanced', l:'Balanced', i:'balance' },
                        { v:'cheapest', l:'Cheapest', i:'payments' },
                        { v:'fastest',  l:'Fastest',  i:'bolt' },
                        { v:'greenest', l:'Greenest', i:'eco' },
                        { v:'reliable', l:'Reliable', i:'verified' },
                      ].map(o => (
                        <button key={o.v} onClick={() => setSortBy(o.v)}
                          className={cx('px-2.5 h-7 rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1',
                            sortBy===o.v ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                          <Icon name={o.i} size={14} />
                          {o.l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {results.length === 0 ? (
                  <Card>
                    <div className="p-10 text-center">
                      <Icon name="search_off" size={40} className="text-ink-300 mx-auto mb-3" />
                      <div className="text-sm font-semibold text-ink-800">No routes match your filters</div>
                      <p className="text-xs text-ink-500 mt-1">Try loosening price, transshipments, or reliability thresholds.</p>
                    </div>
                  </Card>
                ) : (
                  results.map(r => (
                    <RouteCard
                      key={r.id}
                      r={r}
                      selected={compare.has(r.id)}
                      onToggle={() => toggleCompare(r.id)}
                      onExpand={() => setExpandedId(expandedId === r.id ? null : r.id)}
                      expanded={expandedId === r.id}
                      compareDisabled={compare.size >= 3 && !compare.has(r.id)}
                    />
                  ))
                )}

                {/* Compare floating action */}
                {compareRoutes.length > 0 && !showCompare && (
                  <button
                    onClick={() => setShowCompare(true)}
                    className="fixed bottom-6 right-6 bg-navy text-white px-4 h-11 rounded-full shadow-pop flex items-center gap-2 hover:bg-navy-700 transition-colors z-30"
                  >
                    <Icon name="compare_arrows" size={18} />
                    <span className="text-sm font-semibold">Compare {compareRoutes.length}</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* Compare panel */}
      {showCompare && compareRoutes.length > 0 && (
        <ComparePanel routes={compareRoutes} onClose={() => setShowCompare(false)} onClear={() => setCompare(new Set())} />
      )}
    </div>
  );
}

function RouteSearchModern() {
  return <RoutesSearchPage />;
}

function RouteSearchClassic() {
  const portOptions = window.TMS_DATA.PORTS.map(p => ({ value: p.code, label: `${p.code} · ${p.city}` }));
  const [origin, setOrigin] = useState('SGSIN');
  const [dest,   setDest]   = useState('NLRTM');
  const [mode,   setMode]   = useState('any');
  const [date,   setDate]   = useState('2026-04-20');
  const [searched, setSearched] = useState(false);

  const CLASSIC_RESULTS = window.TMS_DATA.ROUTES.slice(0, 4);
  const modeIcon = {ocean:'directions_boat',air:'flight',road:'local_shipping',rail:'train'};

  return (
    <div className="space-y-4">
      <Card className="!p-4">
        <div className="grid grid-cols-4 gap-3 mb-3">
          <div><label className="text-2xs font-semibold text-ink-500 uppercase tracking-wider block mb-1">Origin</label>
            <Select value={origin} onChange={setOrigin} options={portOptions}/></div>
          <div><label className="text-2xs font-semibold text-ink-500 uppercase tracking-wider block mb-1">Destination</label>
            <Select value={dest}   onChange={setDest}   options={portOptions}/></div>
          <div><label className="text-2xs font-semibold text-ink-500 uppercase tracking-wider block mb-1">Mode</label>
            <Select value={mode} onChange={setMode} options={[
              {value:'any',label:'Any mode'},{value:'ocean',label:'Ocean'},{value:'air',label:'Air'},{value:'road',label:'Road'}
            ]}/></div>
          <div><label className="text-2xs font-semibold text-ink-500 uppercase tracking-wider block mb-1">Ready date</label>
            <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="h-9 w-full bg-white border border-ink-200 rounded-lg px-3 text-sm text-ink-900 focus:outline-none focus:border-teal"/></div>
        </div>
        <Button variant="primary" size="md" icon="search" onClick={()=>setSearched(true)}>Search routes</Button>
      </Card>

      {searched && (
        <Card padded={false}>
          <div className="px-4 py-3 border-b border-ink-100">
            <h2 className="text-sm font-bold text-ink-900">{CLASSIC_RESULTS.length} routes found</h2>
          </div>
          <table className="w-full text-xs">
            <thead><tr className="bg-ink-25 border-b border-ink-100">
              {['Route','Carrier','Mode','Transit','Price','Reliability',''].map(h => (
                <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr></thead>
            <tbody className="divide-y divide-ink-100">
              {CLASSIC_RESULTS.map(r => {
                const mainLeg = r.legs.find(l=>l.mode!=='Road') || r.legs[0];
                return (
                  <tr key={r.id} className="hover:bg-ink-25/50">
                    <td className="px-4 py-3 text-ink-700">{r.legs.map(l=>l.from+' → '+l.to).join(' | ')}</td>
                    <td className="px-4 py-3 text-ink-700">{r.carriers.join(', ')}</td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 text-2xs bg-ink-100 text-ink-700 px-1.5 py-0.5 rounded">
                        <Icon name={modeIcon[mainLeg.mode.toLowerCase()]||'local_shipping'} size={12}/>{mainLeg.mode}
                      </span>
                    </td>
                    <td className="px-4 py-3 tabular text-ink-800">{r.transitDays}d</td>
                    <td className="px-4 py-3 tabular font-semibold text-ink-900">${r.price.toLocaleString()}</td>
                    <td className="px-4 py-3 tabular text-ink-700">{r.reliability}%</td>
                    <td className="px-4 py-3 flex gap-1">
                      <Button size="sm" variant="primary">Book</Button>
                      <Button size="sm" variant="ghost">Quote</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}

function RouteSearchPage() {
  return (
    <TwoVariantPage
      classicDesc="Standard form with dropdowns, results table, sort by column. Familiar to any freight professional."
      modernDesc="Intelligent search with post-result filters (mode, price, CO₂, reliability), side-by-side route comparison, and contextual Cheapest/Fastest/Greenest badges."
      ClassicView={RouteSearchClassic}
      ModernView={RouteSearchModern}
    />
  );
}

Object.assign(window, { RouteSearchPage });
