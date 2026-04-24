// Shipments — dense table with filters, sort, bulk, saved views.

const SAVED_VIEWS = [
  { id:'all',      label:'All shipments',  icon:'view_list', filter:()=>true },
  { id:'atrisk',   label:'At risk',        icon:'warning_amber', filter:(s)=>s.risk !== 'none' || ['Customs Hold','Missing Docs','ETA Delayed'].includes(s.status), tone:'neg' },
  { id:'today',    label:'Arriving ≤7d',   icon:'schedule', filter:(s)=>{
      const d = (new Date(s.eta) - new Date('2026-04-17'))/86400000;
      return d >= 0 && d <= 7 && s.status !== 'Delivered';
    }},
  { id:'pending',  label:'Pending docs',   icon:'description', filter:(s)=>s.docs.pending > 0 },
  { id:'mine',     label:'Mine',           icon:'person', filter:(s)=>['SHP-092318','SHP-092402','SHP-092541'].includes(s.id) },
  { id:'delivered',label:'Delivered (30d)',icon:'check_circle', filter:(s)=>s.status==='Delivered' },
];

const COLUMNS = [
  { key:'id',        label:'ID',          w:'w-[120px]' },
  { key:'status',    label:'Status',      w:'w-[140px]' },
  { key:'route',     label:'Route',       w:'min-w-[260px]' },
  { key:'mode',      label:'Mode',        w:'w-[100px]' },
  { key:'customer',  label:'Customer',    w:'w-[160px]' },
  { key:'carrier',   label:'Carrier',     w:'w-[140px]' },
  { key:'etd',       label:'ETD',         w:'w-[92px]' },
  { key:'eta',       label:'ETA',         w:'w-[92px]' },
  { key:'progress',  label:'Progress',    w:'w-[140px]' },
  { key:'docs',      label:'Docs',        w:'w-[88px]' },
  { key:'value',     label:'Value',       w:'w-[110px]', align:'right' },
];

function ShipmentRow({ s, selected, onSelect, onOpen, highlight }) {
  const isLate = s.status === 'ETA Delayed';
  const hasPendingDocs = s.docs.pending > 0;
  const today = new Date('2026-04-17');
  const etaDate = new Date(s.eta);
  const daysToEta = Math.round((etaDate - today) / 86400000);

  return (
    <tr
      className={cx(
        'group cursor-pointer transition-colors',
        selected ? 'bg-teal-50/60 hover:bg-teal-50' : 'hover:bg-ink-25',
        highlight && !selected && 'bg-warn-50/40'
      )}
      onClick={() => onOpen(s.id)}
    >
      <td className="px-3 py-2.5 w-[40px]" onClick={e => e.stopPropagation()}>
        <Checkbox checked={selected} onChange={() => onSelect(s.id)} />
      </td>
      <td className="px-3 py-2.5">
        <div className="flex flex-col">
          <span className="font-mono text-sm font-semibold text-ink-900">{s.id}</span>
          <span className="font-mono text-2xs text-ink-400">{s.ref}</span>
        </div>
      </td>
      <td className="px-3 py-2.5"><StatusPill status={s.status} /></td>
      <td className="px-3 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex flex-col text-xs min-w-0">
            <div className="flex items-center gap-1 font-medium text-ink-900 truncate">
              {s.origin.city}
              <span className="font-mono text-2xs text-ink-400 ml-1">{s.origin.code}</span>
            </div>
            <div className="text-2xs text-ink-500 flex items-center gap-1">
              <Icon name="arrow_downward" size={10} className="text-ink-300" />
              {s.destination.city}
              <span className="font-mono text-2xs text-ink-400 ml-1">{s.destination.code}</span>
            </div>
          </div>
        </div>
      </td>
      <td className="px-3 py-2.5"><ModeChip mode={s.mode} /></td>
      <td className="px-3 py-2.5">
        <span className="text-sm text-ink-800 truncate block max-w-[150px]" title={s.customer}>{s.customer}</span>
      </td>
      <td className="px-3 py-2.5">
        <span className="text-sm text-ink-700 truncate block max-w-[130px]" title={s.shipper}>{s.shipper}</span>
      </td>
      <td className="px-3 py-2.5 text-sm text-ink-600 tabular whitespace-nowrap">
        {new Date(s.etd).toLocaleDateString('en',{month:'short',day:'numeric'})}
      </td>
      <td className="px-3 py-2.5 whitespace-nowrap">
        <div className="flex flex-col">
          <span className={cx('text-sm tabular font-medium', isLate ? 'text-warn' : 'text-ink-800')}>
            {new Date(s.eta).toLocaleDateString('en',{month:'short',day:'numeric'})}
          </span>
          {s.status !== 'Delivered' && (
            <span className={cx('text-2xs tabular', daysToEta < 0 ? 'text-neg' : daysToEta <= 2 ? 'text-warn' : 'text-ink-400')}>
              {daysToEta < 0 ? `${Math.abs(daysToEta)}d late` : daysToEta === 0 ? 'today' : `in ${daysToEta}d`}
            </span>
          )}
        </div>
      </td>
      <td className="px-3 py-2.5">
        <div className="w-full">
          <Progress value={s.progress} tone={isLate?'warn':'teal'} />
          <div className="text-2xs text-ink-500 tabular mt-1">{Math.round(s.progress*100)}%</div>
        </div>
      </td>
      <td className="px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          {hasPendingDocs
            ? <Badge tone="warn" size="xs"><Icon name="description" size={12} /> {s.docs.pending} pending</Badge>
            : <Badge tone="pos" size="xs"><Icon name="check" size={12} /> {s.docs.ok}</Badge>
          }
        </div>
      </td>
      <td className="px-3 py-2.5 text-right">
        <span className="text-sm font-semibold text-ink-900 tabular">${s.value.toLocaleString()}</span>
      </td>
      <td className="px-3 py-2.5 w-[40px] text-right" onClick={e => e.stopPropagation()}>
        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
          <IconButton icon="more_vert" size="sm" />
        </div>
      </td>
    </tr>
  );
}

function ShipmentsPage({ onNavigate }) {
  const [view, setView]         = useState('all');
  const [search, setSearch]     = useState('');
  const [modeFilter, setModeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [layout, setLayout]     = useState('table'); // table | card
  const [selected, setSelected] = useState(new Set());
  const [sort, setSort]         = useState({ key:'eta', dir:'asc' });
  const [density, setDensity]   = useState('compact'); // compact | comfortable
  const [drawerId, setDrawerId] = useState(null);

  const activeView = SAVED_VIEWS.find(v => v.id === view);

  const filtered = useMemo(() => {
    let rows = window.TMS_DATA.SHIPMENTS.filter(activeView.filter);
    if (search) {
      const q = search.toLowerCase();
      rows = rows.filter(s =>
        s.id.toLowerCase().includes(q) ||
        s.ref.toLowerCase().includes(q) ||
        s.customer.toLowerCase().includes(q) ||
        s.shipper.toLowerCase().includes(q) ||
        s.origin.city.toLowerCase().includes(q) ||
        s.destination.city.toLowerCase().includes(q)
      );
    }
    if (modeFilter !== 'all') rows = rows.filter(s => s.mode === modeFilter);
    if (statusFilter !== 'all') rows = rows.filter(s => s.status === statusFilter);
    // sort
    rows = [...rows].sort((a,b) => {
      let va, vb;
      switch(sort.key) {
        case 'eta': va = new Date(a.eta); vb = new Date(b.eta); break;
        case 'etd': va = new Date(a.etd); vb = new Date(b.etd); break;
        case 'value': va = a.value; vb = b.value; break;
        case 'id': va = a.id; vb = b.id; break;
        case 'customer': va = a.customer; vb = b.customer; break;
        default: va = a[sort.key]; vb = b[sort.key];
      }
      const c = va < vb ? -1 : va > vb ? 1 : 0;
      return sort.dir === 'asc' ? c : -c;
    });
    return rows;
  }, [view, search, modeFilter, statusFilter, sort, activeView]);

  const toggleSelect = (id) => {
    const n = new Set(selected);
    n.has(id) ? n.delete(id) : n.add(id);
    setSelected(n);
  };
  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map(s => s.id)));
  };
  const allSelected = filtered.length > 0 && selected.size === filtered.length;
  const someSelected = selected.size > 0 && selected.size < filtered.length;

  const onSort = (key) => {
    setSort(prev => prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir:'asc' });
  };

  const counts = useMemo(() => {
    const out = {};
    SAVED_VIEWS.forEach(v => { out[v.id] = window.TMS_DATA.SHIPMENTS.filter(v.filter).length; });
    return out;
  }, []);

  const statusOptions = [
    { value:'all', label:'All statuses' },
    ...Object.keys(window.TMS_DATA.STATUS_META).map(s => ({ value:s, label:s })),
  ];
  const modeOptions = [
    { value:'all', label:'All modes' },
    { value:'Ocean', label:'Ocean' },
    { value:'Air', label:'Air' },
    { value:'Road', label:'Road' },
  ];

  return (
    <div className="space-y-4">
      {/* Saved views */}
      <div className="flex items-center gap-1 border-b border-ink-100 overflow-x-auto scroll-thin">
        {SAVED_VIEWS.map(v => {
          const active = v.id === view;
          return (
            <button
              key={v.id}
              onClick={() => { setView(v.id); setSelected(new Set()); }}
              className={cx('relative px-3 h-10 text-sm font-medium transition-colors inline-flex items-center gap-2 whitespace-nowrap',
                active ? 'text-teal' : 'text-ink-500 hover:text-ink-800')}
            >
              <Icon name={v.icon} size={16} className={v.tone==='neg' && !active ? 'text-neg' : ''} />
              {v.label}
              <span className={cx('text-2xs px-1.5 py-0.5 rounded-md font-semibold',
                active ? 'bg-teal/10 text-teal' : 'bg-ink-100 text-ink-500')}>{counts[v.id]}</span>
              {active && <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-teal rounded-full" />}
            </button>
          );
        })}
        <button className="px-3 h-10 text-xs text-ink-400 hover:text-ink-600 inline-flex items-center gap-1">
          <Icon name="add" size={16} /> Save view
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-2 flex-wrap">
        <Input
          icon="search"
          placeholder="Search ID, customer, carrier, city..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-[320px]"
        />
        <Select value={modeFilter}   onChange={setModeFilter}   options={modeOptions}   className="w-[140px]" />
        <Select value={statusFilter} onChange={setStatusFilter} options={statusOptions} className="w-[170px]" />
        <Button variant="secondary" size="md" icon="tune">More filters</Button>
        <Button variant="ghost" size="md" icon="bookmark_add">Save as view</Button>

        <div className="ml-auto flex items-center gap-2">
          <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-lg">
            <Tip label="Compact density">
              <button onClick={() => setDensity('compact')}
                className={cx('h-7 w-7 rounded-md flex items-center justify-center transition-colors',
                  density==='compact' ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                <Icon name="density_small" size={16} />
              </button>
            </Tip>
            <Tip label="Comfortable density">
              <button onClick={() => setDensity('comfortable')}
                className={cx('h-7 w-7 rounded-md flex items-center justify-center transition-colors',
                  density==='comfortable' ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                <Icon name="density_medium" size={16} />
              </button>
            </Tip>
          </div>
          <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-lg">
            <Tip label="Table">
              <button onClick={() => setLayout('table')}
                className={cx('h-7 w-7 rounded-md flex items-center justify-center transition-colors',
                  layout==='table' ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                <Icon name="view_list" size={16} />
              </button>
            </Tip>
            <Tip label="Cards">
              <button onClick={() => setLayout('card')}
                className={cx('h-7 w-7 rounded-md flex items-center justify-center transition-colors',
                  layout==='card' ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                <Icon name="grid_view" size={16} />
              </button>
            </Tip>
          </div>
          <IconButton icon="view_column" />
          <IconButton icon="download" />
        </div>
      </div>

      {/* Bulk actions bar */}
      {selected.size > 0 && (
        <div className="bg-navy text-white rounded-xl px-4 py-2.5 flex items-center gap-3 shadow-pop animate-in">
          <span className="text-sm font-semibold">{selected.size} selected</span>
          <div className="h-4 w-px bg-white/20" />
          <button className="text-sm text-white/80 hover:text-white flex items-center gap-1.5"><Icon name="person_add" size={16} /> Assign</button>
          <button className="text-sm text-white/80 hover:text-white flex items-center gap-1.5"><Icon name="mail" size={16} /> Email update</button>
          <button className="text-sm text-white/80 hover:text-white flex items-center gap-1.5"><Icon name="download" size={16} /> Export</button>
          <button className="text-sm text-white/80 hover:text-white flex items-center gap-1.5"><Icon name="label" size={16} /> Tag</button>
          <button className="ml-auto text-sm text-white/80 hover:text-white flex items-center gap-1.5" onClick={() => setSelected(new Set())}><Icon name="close" size={16} /> Clear</button>
        </div>
      )}

      {/* Results */}
      {layout === 'table' ? (
        <Card padded={false} className="overflow-hidden">
          <div className="overflow-x-auto scroll-thin">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-ink-25 border-b border-ink-100">
                  <th className="px-3 py-2.5 w-[40px]">
                    <Checkbox checked={allSelected} indeterminate={someSelected} onChange={toggleAll} />
                  </th>
                  {COLUMNS.map(col => (
                    <th key={col.key} className={cx('px-3 py-2.5 text-left text-2xs font-semibold uppercase tracking-wider text-ink-500', col.w, col.align==='right' && 'text-right')}>
                      <button onClick={() => onSort(col.key)} className="inline-flex items-center gap-1 hover:text-ink-900 transition-colors">
                        {col.label}
                        {sort.key === col.key && <Icon name={sort.dir==='asc'?'arrow_upward':'arrow_downward'} size={12} className="text-teal" />}
                      </button>
                    </th>
                  ))}
                  <th className="w-[40px]"></th>
                </tr>
              </thead>
              <tbody className={cx('divide-y divide-ink-100', density==='comfortable' && '[&_td]:py-4')}>
                {filtered.map(s => (
                  <ShipmentRow
                    key={s.id}
                    s={s}
                    selected={selected.has(s.id)}
                    onSelect={toggleSelect}
                    onOpen={(id) => setDrawerId(id)}
                  />
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="p-16 text-center">
                <Icon name="inventory_2" size={40} className="text-ink-300 mx-auto mb-3" />
                <div className="text-sm font-semibold text-ink-800">No shipments match your filters</div>
                <div className="text-xs text-ink-500 mt-1">Try clearing search or switching view.</div>
                <Button variant="secondary" size="sm" className="mt-4" onClick={() => { setSearch(''); setModeFilter('all'); setStatusFilter('all'); setView('all'); }}>Clear filters</Button>
              </div>
            )}
          </div>
          {/* Footer / pagination */}
          <div className="border-t border-ink-100 px-4 py-2.5 flex items-center justify-between text-xs text-ink-500">
            <div>
              Showing <span className="font-semibold text-ink-800 tabular">1–{filtered.length}</span> of <span className="font-semibold text-ink-800 tabular">{filtered.length}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Select value="25" onChange={()=>{}} options={[{value:'25',label:'25 per page'},{value:'50',label:'50 per page'},{value:'100',label:'100 per page'}]} size="sm" className="w-[130px]" />
              <IconButton icon="chevron_left"  size="sm" disabled />
              <IconButton icon="chevron_right" size="sm" disabled />
            </div>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-3 gap-3">
          {filtered.map(s => (
            <Card key={s.id} className="!p-4 hover:shadow-pop transition-shadow cursor-pointer" >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="font-mono text-sm font-semibold text-ink-900">{s.id}</div>
                  <div className="text-2xs text-ink-400 font-mono">{s.ref}</div>
                </div>
                <StatusPill status={s.status} size="xs" />
              </div>
              <div className="flex items-center gap-2 text-sm text-ink-800 mb-3">
                <span className="truncate">{s.origin.city}</span>
                <Icon name="arrow_forward" size={14} className="text-ink-400" />
                <span className="truncate">{s.destination.city}</span>
              </div>
              <Progress value={s.progress} tone={s.status==='ETA Delayed'?'warn':'teal'} />
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-ink-100 text-2xs">
                <ModeChip mode={s.mode} />
                <span className="text-ink-500">ETA {new Date(s.eta).toLocaleDateString('en',{month:'short',day:'numeric'})}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Detail drawer */}
      {drawerId && <ShipmentDrawer shipmentId={drawerId} onClose={() => setDrawerId(null)} />}
    </div>
  );
}

function ShipmentDrawer({ shipmentId, onClose }) {
  const s = window.TMS_DATA.SHIPMENTS.find(x => x.id === shipmentId);
  if (!s) return null;

  const TIMELINE = [
    { step:'Booking confirmed', when:'Apr 01', done:true },
    { step:'Picked up at origin', when:'Apr 02', done:true },
    { step:'Departed port', when:'Apr 04', done:s.progress > 0.1 },
    { step:'In transit', when:'Apr 10', done:s.progress > 0.3, current: s.progress > 0.1 && s.progress < 0.9 },
    { step:'Arrived at destination', when:s.eta, done:s.progress >= 1 },
    { step:'Delivered', when:'—', done:s.status === 'Delivered' },
  ];

  return (
    <div className="fixed inset-0 z-40" onClick={onClose}>
      <div className="absolute inset-0 bg-ink-900/30 backdrop-blur-sm" />
      <div
        className="absolute top-0 right-0 bottom-0 w-[620px] bg-white shadow-pop overflow-y-auto scroll-thin animate-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-ink-100 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-base font-semibold text-ink-900">{s.id}</span>
              <StatusPill status={s.status} />
            </div>
            <div className="text-2xs text-ink-500 font-mono">{s.ref}</div>
          </div>
          <div className="flex items-center gap-1">
            <Button size="sm" variant="secondary" icon="open_in_new">Full view</Button>
            <IconButton icon="close" onClick={onClose} />
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Route summary */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500 mb-1">Origin</div>
              <div className="font-semibold text-ink-900">{s.origin.city}</div>
              <div className="text-2xs font-mono text-ink-500">{s.origin.code}</div>
            </div>
            <div>
              <div className="text-2xs uppercase font-semibold tracking-wider text-ink-500 mb-1">Destination</div>
              <div className="font-semibold text-ink-900">{s.destination.city}</div>
              <div className="text-2xs font-mono text-ink-500">{s.destination.code}</div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 text-sm">
            <div><div className="text-2xs uppercase text-ink-500 font-semibold mb-0.5">Mode</div><ModeChip mode={s.mode} /></div>
            <div><div className="text-2xs uppercase text-ink-500 font-semibold mb-0.5">Type</div><div>{s.type}</div></div>
            <div><div className="text-2xs uppercase text-ink-500 font-semibold mb-0.5">ETD</div><div className="tabular">{new Date(s.etd).toLocaleDateString('en',{month:'short',day:'numeric'})}</div></div>
            <div><div className="text-2xs uppercase text-ink-500 font-semibold mb-0.5">ETA</div><div className="tabular">{new Date(s.eta).toLocaleDateString('en',{month:'short',day:'numeric'})}</div></div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-semibold text-ink-700">Progress</span>
              <span className="text-xs tabular text-ink-500">{Math.round(s.progress*100)}%</span>
            </div>
            <Progress value={s.progress} tone={s.status==='ETA Delayed'?'warn':'teal'} />
          </div>

          {/* Timeline */}
          <Card padded={false}>
            <div className="px-4 py-3 border-b border-ink-100">
              <div className="text-sm font-semibold text-ink-900">Timeline</div>
            </div>
            <div className="p-4 space-y-3">
              {TIMELINE.map((t,i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={cx('w-5 h-5 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center',
                    t.done ? 'bg-teal text-white' : t.current ? 'bg-white ring-2 ring-teal' : 'bg-ink-100')}>
                    {t.done && <Icon name="check" size={12} />}
                    {t.current && <span className="w-2 h-2 rounded-full bg-teal animate-pulse" />}
                  </div>
                  <div className="flex-1">
                    <div className={cx('text-sm font-medium', t.done || t.current ? 'text-ink-900' : 'text-ink-500')}>{t.step}</div>
                    <div className="text-2xs text-ink-500">{t.when}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Parties + finance */}
          <div className="grid grid-cols-2 gap-3">
            <Card padded={false}>
              <div className="px-4 py-3 border-b border-ink-100 text-sm font-semibold text-ink-900">Parties</div>
              <div className="p-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-ink-500">Customer</span><span className="font-medium text-ink-800">{s.customer}</span></div>
                <div className="flex justify-between"><span className="text-ink-500">Carrier</span><span className="font-medium text-ink-800">{s.shipper}</span></div>
                <div className="flex justify-between"><span className="text-ink-500">Owner</span><span className="font-medium text-ink-800">J. Doe</span></div>
              </div>
            </Card>
            <Card padded={false}>
              <div className="px-4 py-3 border-b border-ink-100 text-sm font-semibold text-ink-900">Financials</div>
              <div className="p-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-ink-500">Cargo value</span><span className="tabular font-medium text-ink-800">${s.value.toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-ink-500">Freight cost</span><span className="tabular font-medium text-ink-800">${Math.round(s.value*0.08).toLocaleString()}</span></div>
                <div className="flex justify-between"><span className="text-ink-500">CO₂</span><span className="tabular font-medium text-ink-800">{s.co2.toLocaleString()} kg</span></div>
              </div>
            </Card>
          </div>

          {/* Docs */}
          <Card padded={false}>
            <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between">
              <div className="text-sm font-semibold text-ink-900">Documents</div>
              <Button size="sm" variant="secondary" icon="upload">Upload</Button>
            </div>
            <div className="divide-y divide-ink-100">
              {['Bill of Lading','Commercial Invoice','Packing List','Certificate of Origin','Insurance'].map((d, i) => {
                const ok = i < s.docs.ok;
                const pending = !ok && i < s.docs.ok + s.docs.pending;
                return (
                  <div key={d} className="px-4 py-2.5 flex items-center gap-3">
                    <Icon name="description" size={18} className={ok ? 'text-pos' : pending ? 'text-warn' : 'text-ink-300'} />
                    <span className={cx('text-sm flex-1', ok || pending ? 'text-ink-800' : 'text-ink-400')}>{d}</span>
                    {ok && <Badge tone="pos" size="xs">Verified</Badge>}
                    {pending && <Badge tone="warn" size="xs">Pending</Badge>}
                    {!ok && !pending && <Badge tone="ink" size="xs">Not required</Badge>}
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Footer actions */}
          <div className="flex gap-2">
            <Button variant="primary" icon="mail">Email customer</Button>
            <Button variant="secondary" icon="edit">Edit</Button>
            <Button variant="ghost" icon="chat">Add note</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShipmentsModern({ onNavigate }) {
  return <ShipmentsPage onNavigate={onNavigate} />;
}

function ShipmentsClassic() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState({ key:'eta', dir:'asc' });
  const [status, setStatus] = useState('all');
  const [mode, setMode]     = useState('all');

  const onSort = (key) => setSort(prev => prev.key===key ? {key, dir:prev.dir==='asc'?'desc':'asc'} : {key, dir:'asc'});

  const filtered = useMemo(() => {
    let rows = window.TMS_DATA.SHIPMENTS.filter(s =>
      (!search || s.id.toLowerCase().includes(search.toLowerCase()) || s.customer.toLowerCase().includes(search.toLowerCase())) &&
      (status==='all' || s.status===status) &&
      (mode==='all'   || s.mode===mode)
    );
    return [...rows].sort((a,b) => {
      const va = sort.key==='eta'||sort.key==='etd' ? new Date(a[sort.key]) : sort.key==='value' ? a.value : a[sort.key];
      const vb = sort.key==='eta'||sort.key==='etd' ? new Date(b[sort.key]) : sort.key==='value' ? b.value : b[sort.key];
      const c = va < vb ? -1 : va > vb ? 1 : 0;
      return sort.dir==='asc' ? c : -c;
    });
  }, [search, sort, status, mode]);

  const SortIcon = ({k}) => sort.key===k
    ? <Icon name={sort.dir==='asc'?'arrow_upward':'arrow_downward'} size={12} className="text-teal ml-0.5"/>
    : <Icon name="unfold_more" size={12} className="text-ink-300 ml-0.5"/>;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 flex-wrap">
        <Input icon="search" placeholder="Search ID or customer…" value={search} onChange={e=>setSearch(e.target.value)} className="w-72"/>
        <Select value={status} onChange={setStatus} options={[
          {value:'all',label:'All statuses'},
          ...Object.keys(window.TMS_DATA.STATUS_META).map(s=>({value:s,label:s}))
        ]} className="w-48"/>
        <Select value={mode} onChange={setMode} options={[
          {value:'all',label:'All modes'},{value:'Ocean',label:'Ocean'},{value:'Air',label:'Air'},{value:'Road',label:'Road'}
        ]} className="w-36"/>
        <div className="ml-auto flex gap-2">
          <Button variant="secondary" size="md" icon="download">Export CSV</Button>
          <Button variant="primary"   size="md" icon="add">New shipment</Button>
        </div>
      </div>
      <Card padded={false}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-ink-25 border-b border-ink-100">
                {[
                  {key:'id',label:'Shipment ID'},{key:'customer',label:'Customer'},{key:'mode',label:'Mode'},
                  {key:'origin',label:'Origin'},{key:'destination',label:'Destination'},
                  {key:'etd',label:'ETD'},{key:'eta',label:'ETA'},{key:'status',label:'Status'},{key:'value',label:'Value'},{key:'',label:''}
                ].map(col => (
                  <th key={col.key} className="px-3 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">
                    {col.key ? (
                      <button onClick={()=>onSort(col.key)} className="inline-flex items-center hover:text-ink-800 transition-colors">
                        {col.label}<SortIcon k={col.key}/>
                      </button>
                    ) : col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {filtered.map(s => (
                <tr key={s.id} className="hover:bg-ink-25/50 cursor-pointer">
                  <td className="px-3 py-2.5 font-mono font-semibold text-ink-800">{s.id}</td>
                  <td className="px-3 py-2.5 text-ink-700">{s.customer}</td>
                  <td className="px-3 py-2.5"><ModeChip mode={s.mode}/></td>
                  <td className="px-3 py-2.5 text-ink-600">{s.origin.city}</td>
                  <td className="px-3 py-2.5 text-ink-600">{s.destination.city}</td>
                  <td className="px-3 py-2.5 tabular text-ink-600">{new Date(s.etd).toLocaleDateString('en',{month:'short',day:'numeric'})}</td>
                  <td className="px-3 py-2.5 tabular text-ink-700">{new Date(s.eta).toLocaleDateString('en',{month:'short',day:'numeric'})}</td>
                  <td className="px-3 py-2.5"><StatusPill status={s.status} size="xs"/></td>
                  <td className="px-3 py-2.5 tabular font-semibold text-ink-900">${s.value.toLocaleString()}</td>
                  <td className="px-3 py-2.5"><IconButton icon="open_in_new" size="sm"/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2.5 border-t border-ink-100 text-2xs text-ink-500 flex items-center justify-between">
          <span>{filtered.length} shipments</span>
          <Button variant="ghost" size="sm">Next page &rsaquo;</Button>
        </div>
      </Card>
    </div>
  );
}

function ShipmentsPageWrapped({ onNavigate }) {
  return (
    <TwoVariantPage
      classicDesc="Standard table with sortable columns on every header, status and mode filters, CSV export."
      modernDesc="Work queues — filter by any dimension, claim shipments to prevent duplicate handling. Default: newest + biggest problems first (no manual sort). The system tells you what matters."
      ClassicView={ShipmentsClassic}
      ModernView={() => <ShipmentsModern onNavigate={onNavigate}/>}
    />
  );
}

Object.assign(window, { ShipmentsPage: ShipmentsPageWrapped, ShipmentDrawer });
