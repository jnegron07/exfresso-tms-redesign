// Quotes page — 2 variants. Customer trend / funnel focus.
const QUOTES_DATA = [
  { id:'QT-4821', customer:'Fresh Market SA',  origin:'Shanghai', dest:'Rotterdam',  mode:'ocean', date:'Apr 22', amount:14800, status:'converted', shipment:'SHP-100488' },
  { id:'QT-4818', customer:'Atlantic Traders', origin:'Hamburg',  dest:'New York',   mode:'ocean', date:'Apr 22', amount:12200, status:'pending',   shipment:null },
  { id:'QT-4809', customer:'Asia Tech Ltd',    origin:'Singapore',dest:'Los Angeles',mode:'air',   date:'Apr 21', amount:9400,  status:'converted', shipment:'SHP-100402' },
  { id:'QT-4801', customer:'Bistro Paris',     origin:'Mexico City',dest:'Paris',    mode:'air',   date:'Apr 20', amount:7200,  status:'expired',   shipment:null },
  { id:'QT-4795', customer:'Gulf Imports',     origin:'Mumbai',   dest:'Dubai',      mode:'air',   date:'Apr 20', amount:5800,  status:'pending',   shipment:null },
  { id:'QT-4788', customer:'EuroCold Chain',   origin:'Rotterdam',dest:'Berlin',     mode:'road',  date:'Apr 19', amount:3200,  status:'converted', shipment:'SHP-100312' },
  { id:'QT-4780', customer:'Fresh Market SA',  origin:'Ningbo',   dest:'Rotterdam',  mode:'ocean', date:'Apr 19', amount:13600, status:'converted', shipment:'SHP-100288' },
  { id:'QT-4771', customer:'Iberia Gourmet',   origin:'Haifa',    dest:'Valencia',   mode:'ocean', date:'Apr 18', amount:8900,  status:'pending',   shipment:null },
];

function QuotesClassic() {
  const statusMap = { converted:'bg-pos-50 text-pos ring-pos/20', pending:'bg-warn-50 text-warn ring-warn/20', expired:'bg-ink-100 text-ink-600 ring-ink-200' };
  return (
    <Card padded={false}>
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <h2 className="text-sm font-bold text-ink-900">Quotes</h2>
        <Button variant="primary" size="md" icon="add">New quote</Button>
      </div>
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-ink-25 border-b border-ink-100">
            {['Quote #','Customer','Route','Mode','Date','Amount','Status','Shipment',''].map(h => (
              <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {QUOTES_DATA.map(q => (
            <tr key={q.id} className="hover:bg-ink-25/50 cursor-pointer">
              <td className="px-4 py-3 font-mono font-semibold text-ink-800">{q.id}</td>
              <td className="px-4 py-3 text-ink-700">{q.customer}</td>
              <td className="px-4 py-3 text-ink-600">{q.origin} → {q.dest}</td>
              <td className="px-4 py-3 capitalize text-ink-600">{q.mode}</td>
              <td className="px-4 py-3 tabular text-ink-600">{q.date}</td>
              <td className="px-4 py-3 tabular font-semibold text-ink-900">${q.amount.toLocaleString()}</td>
              <td className="px-4 py-3"><span className={cx('text-2xs font-semibold px-2 py-0.5 rounded-md ring-1 ring-inset capitalize', statusMap[q.status])}>{q.status}</span></td>
              <td className="px-4 py-3 font-mono text-ink-600">{q.shipment || '—'}</td>
              <td className="px-4 py-3">{q.status==='pending' && <Button size="sm" variant="primary" icon="bookmark_added">Convert</Button>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function QuotesModern() {
  const converted = QUOTES_DATA.filter(q=>q.status==='converted').length;
  const pending   = QUOTES_DATA.filter(q=>q.status==='pending').length;
  const convRate  = ((converted/QUOTES_DATA.length)*100).toFixed(0);
  return (
    <div className="space-y-5">
      <div className="p-4 rounded-xl bg-gradient-to-r from-teal-50 to-white border border-teal/30 flex items-start gap-3">
        <Icon name="stars" size={18} className="text-teal flex-shrink-0 mt-0.5"/>
        <p className="text-xs text-ink-700 leading-relaxed">
          <strong>"Run a price"</strong> is the entry point for every shipment. The system captures every quote a customer runs — giving you a sales funnel no other TMS provides.
          Pending quotes are warm leads; expired quotes show where you're losing business.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label:'Total quotes',     value:QUOTES_DATA.length, icon:'request_quote', tone:'ink' },
          { label:'Converted',        value:converted,          icon:'bookmark_added',tone:'pos' },
          { label:'Pending',          value:pending,            icon:'pending',       tone:'warn' },
          { label:'Conversion rate',  value:convRate+'%',       icon:'trending_up',   tone:'teal' },
        ].map(k => (
          <Card key={k.label} className="!p-4">
            <div className={cx('w-8 h-8 rounded-lg flex items-center justify-center mb-2',
              k.tone==='pos'?'bg-pos-50 text-pos': k.tone==='warn'?'bg-warn-50 text-warn': k.tone==='teal'?'bg-teal-50 text-teal':'bg-ink-100 text-ink-600')}>
              <Icon name={k.icon} size={18}/>
            </div>
            <div className="text-xl font-bold text-ink-900 tabular">{k.value}</div>
            <div className="text-xs text-ink-500 mt-0.5">{k.label}</div>
          </Card>
        ))}
      </div>

      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100">
          <h2 className="text-sm font-bold text-ink-900">Quote pipeline</h2>
          <p className="text-xs text-ink-500">Newest first · Pending quotes are warm leads</p>
        </div>
        <div className="divide-y divide-ink-100">
          {QUOTES_DATA.map(q => {
            const modeColor = {ocean:'#0D9488',air:'#2563EB',road:'#7C3AED'}[q.mode];
            const modeIcon  = {ocean:'directions_boat',air:'flight',road:'local_shipping'}[q.mode];
            return (
              <div key={q.id} className={cx('px-5 py-3 flex items-center gap-4 hover:bg-ink-25 transition-colors cursor-pointer group', q.status==='pending' && 'bg-warn/5')}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{background:modeColor+'14',color:modeColor}}>
                  <Icon name={modeIcon} size={16}/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-mono text-xs font-semibold text-ink-700">{q.id}</span>
                    <span className="text-xs font-semibold text-ink-900">{q.customer}</span>
                    <span className="text-2xs text-ink-400">{q.date}</span>
                  </div>
                  <div className="text-xs text-ink-600">{q.origin} → {q.dest}</div>
                </div>
                <div className="text-sm font-semibold text-ink-900 tabular">${q.amount.toLocaleString()}</div>
                <div className="flex items-center gap-2">
                  {q.status==='converted' && (
                    <div className="flex items-center gap-1.5 text-xs text-pos font-semibold">
                      <Icon name="check_circle" size={14}/>
                      <span className="font-mono">{q.shipment}</span>
                    </div>
                  )}
                  {q.status==='pending' && <Button size="sm" variant="primary" icon="bookmark_added">Convert to booking</Button>}
                  {q.status==='expired' && <Badge tone="ink" size="xs">Expired</Badge>}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

function QuotesPage() {
  return <TwoVariantPage classicDesc="Standard quotes table with status and convert-to-booking action." modernDesc="Quote funnel: every 'Run a price' captured, conversion rates, pending = warm leads. The sales pipeline no other TMS can show." ClassicView={QuotesClassic} ModernView={QuotesModern}/>;
}

// ── Documents page ─────────────────────────────────────────────
const DOCS_LIST = [
  { id:'DOC-1021', name:'Bill of Lading',         shipment:'SHP-100042', customer:'Atlantic Traders', generated:'Apr 21', type:'BL',      status:'signed',  method:'auto' },
  { id:'DOC-1020', name:'Commercial Invoice',      shipment:'SHP-100042', customer:'Atlantic Traders', generated:null,     type:'CI',      status:'missing', method:'customer' },
  { id:'DOC-1019', name:'Packing List',            shipment:'SHP-100502', customer:'Atlantic Traders', generated:'Apr 20', type:'PL',      status:'ready',   method:'auto' },
  { id:'DOC-1018', name:'Certificate of Origin',   shipment:'SHP-100012', customer:'EuroCold Chain',   generated:'Apr 19', type:'COO',     status:'signed',  method:'auto' },
  { id:'DOC-1017', name:'Airway Bill',             shipment:'SHP-100008', customer:'Bistro Paris',     generated:'Apr 18', type:'AWB',     status:'ready',   method:'auto' },
  { id:'DOC-1016', name:'AES Export Declaration',  shipment:'SHP-099982', customer:'Iberia Gourmet',   generated:'Apr 14', type:'AES',     status:'filed',   method:'ace'  },
  { id:'DOC-1015', name:'Insurance Certificate',   shipment:'SHP-099968', customer:'Asia Tech Ltd',    generated:'Apr 10', type:'INS',     status:'ready',   method:'auto' },
  { id:'DOC-1014', name:'Customs Declaration',     shipment:'SHP-099941', customer:'Fresh Market SA',  generated:'Apr 08', type:'CD',      status:'pending', method:'manual' },
];

const DOC_STATUS = { signed:'bg-pos-50 text-pos ring-pos/20', ready:'bg-teal-50 text-teal ring-teal/20', missing:'bg-neg-50 text-neg ring-neg/20', pending:'bg-warn-50 text-warn ring-warn/20', filed:'bg-blue-50 text-blue-700 ring-blue-200' };

function DocumentsClassic() {
  return (
    <Card padded={false}>
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <h2 className="text-sm font-bold text-ink-900">Documents</h2>
        <Button variant="primary" size="md" icon="upload">Upload</Button>
      </div>
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-ink-25 border-b border-ink-100">
            {['#','Document','Shipment','Customer','Type','Generated','Source','Status',''].map(h => (
              <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {DOCS_LIST.map(d => (
            <tr key={d.id} className="hover:bg-ink-25/50 cursor-pointer">
              <td className="px-4 py-3 font-mono text-ink-500">{d.id}</td>
              <td className="px-4 py-3 font-medium text-ink-800">{d.name}</td>
              <td className="px-4 py-3 font-mono text-ink-600">{d.shipment}</td>
              <td className="px-4 py-3 text-ink-600">{d.customer}</td>
              <td className="px-4 py-3"><span className="font-mono text-2xs bg-ink-100 text-ink-600 px-1.5 py-0.5 rounded">{d.type}</span></td>
              <td className="px-4 py-3 tabular text-ink-600">{d.generated||'—'}</td>
              <td className="px-4 py-3 capitalize text-ink-500">{d.method}</td>
              <td className="px-4 py-3"><span className={cx('text-2xs font-semibold px-2 py-0.5 rounded-md ring-1 ring-inset capitalize', DOC_STATUS[d.status])}>{d.status}</span></td>
              <td className="px-4 py-3 flex gap-1">
                {d.status==='missing' && <Button size="sm" variant="primary" icon="upload_file">Upload</Button>}
                {d.status!=='missing' && <IconButton icon="download" size="sm"/>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function DocumentsModern() {
  const missing = DOCS_LIST.filter(d=>d.status==='missing').length;
  return (
    <div className="space-y-5">
      {missing > 0 && (
        <div className="p-4 rounded-xl bg-neg/5 border border-neg/20 flex items-center gap-3">
          <Icon name="priority_high" size={18} className="text-neg flex-shrink-0"/>
          <div className="flex-1 text-xs text-ink-700">
            <strong>{missing} document{missing>1?'s':''} missing</strong> — required for customs clearance. Customers can upload directly from their portal.
          </div>
          <Button size="sm" variant="primary" icon="mail">Send upload request</Button>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        {/* Auto-generated queue */}
        <Card padded={false}>
          <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Icon name="auto_awesome" size={16} className="text-teal"/>
              <h3 className="text-sm font-semibold text-ink-900">Auto-generated</h3>
            </div>
            <Button size="sm" variant="primary" icon="picture_as_pdf">Generate all</Button>
          </div>
          <div className="divide-y divide-ink-100">
            {DOCS_LIST.filter(d=>d.method==='auto'||d.method==='ace').map(d => (
              <div key={d.id} className="px-4 py-2.5 flex items-center gap-3">
                <div className={cx('w-7 h-7 rounded flex items-center justify-center flex-shrink-0',
                  d.status==='signed'?'bg-pos-50 text-pos': d.status==='filed'?'bg-blue-50 text-blue-700':'bg-teal-50 text-teal')}>
                  <Icon name={d.status==='signed'?'verified':'description'} size={14}/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-ink-800">{d.name}</div>
                  <div className="text-2xs text-ink-500">{d.shipment} · {d.type}</div>
                </div>
                <span className={cx('text-2xs font-semibold px-1.5 py-0.5 rounded-md ring-1 ring-inset capitalize', DOC_STATUS[d.status])}>{d.status}</span>
                <div className="flex gap-1">
                  <IconButton icon="download" size="sm"/>
                  <IconButton icon="send" size="sm"/>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Customer-required queue */}
        <Card padded={false}>
          <div className="px-4 py-3 border-b border-ink-100 flex items-center gap-2">
            <Icon name="upload_file" size={16} className="text-warn"/>
            <h3 className="text-sm font-semibold text-ink-900">Required from customers</h3>
          </div>
          <div className="divide-y divide-ink-100">
            {DOCS_LIST.filter(d=>d.method==='customer'||d.method==='manual').map(d => (
              <div key={d.id} className={cx('px-4 py-2.5 flex items-center gap-3', d.status==='missing'&&'bg-neg/5')}>
                <div className={cx('w-7 h-7 rounded flex items-center justify-center flex-shrink-0',
                  d.status==='missing'?'bg-neg-50 text-neg':'bg-warn-50 text-warn')}>
                  <Icon name={d.status==='missing'?'error':'pending'} size={14}/>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-ink-800">{d.name}</div>
                  <div className="text-2xs text-ink-500">{d.shipment} · {d.customer}</div>
                </div>
                <span className={cx('text-2xs font-semibold px-1.5 py-0.5 rounded-md ring-1 ring-inset capitalize', DOC_STATUS[d.status])}>{d.status}</span>
                {d.status==='missing' && <Button size="sm" variant="primary" icon="mail">Request</Button>}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function DocumentsPage() {
  return <TwoVariantPage classicDesc="Document library with filter by type and shipment." modernDesc="Auto-generation queue + customer-required upload tracking. Customers can upload from portal; ops gets notified immediately." ClassicView={DocumentsClassic} ModernView={DocumentsModern}/>;
}

// ── Live Tracking page ─────────────────────────────────────────
function TrackingClassic() {
  return (
    <Card padded={false}>
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <h2 className="text-sm font-bold text-ink-900">Live tracking</h2>
        <div className="flex items-center gap-2 text-xs text-pos font-semibold">
          <span className="w-2 h-2 rounded-full bg-pos animate-pulse"/>
          5 active · updated 12s ago
        </div>
      </div>
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-ink-25 border-b border-ink-100">
            {['Shipment','Carrier','Mode','Route','Last position','ETD','ETA','Status',''].map(h => (
              <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {window.TMS_DATA.SHIPMENTS.filter(s=>s.status!=='Delivered').slice(0,8).map(s => (
            <tr key={s.id} className="hover:bg-ink-25/50 cursor-pointer">
              <td className="px-4 py-3 font-mono font-semibold text-ink-800">{s.id}</td>
              <td className="px-4 py-3 text-ink-700">{s.shipper}</td>
              <td className="px-4 py-3"><ModeChip mode={s.mode}/></td>
              <td className="px-4 py-3 text-ink-600">{s.origin.city} → {s.destination.city}</td>
              <td className="px-4 py-3 text-ink-600">{s.origin.city} (in transit)</td>
              <td className="px-4 py-3 tabular text-ink-600">{new Date(s.etd).toLocaleDateString('en',{month:'short',day:'numeric'})}</td>
              <td className="px-4 py-3 tabular text-ink-700">{new Date(s.eta).toLocaleDateString('en',{month:'short',day:'numeric'})}</td>
              <td className="px-4 py-3"><StatusPill status={s.status} size="xs"/></td>
              <td className="px-4 py-3"><Button size="sm" variant="ghost" icon="visibility">Track</Button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function TrackingModern() {
  // Reuse dashboard globe + arrivals
  const [focusId, setFocusId] = useState(null);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4" style={{height:520}}>
        <div className="col-span-2">
          <DashboardMap focusId={focusId} setFocusId={setFocusId}/>
        </div>
        <div>
          <ArrivalsSchedule focusId={focusId} setFocusId={setFocusId}/>
        </div>
      </div>
    </div>
  );
}

function TrackingPage() {
  return <TwoVariantPage classicDesc="Table of active shipments with last-known position and manual refresh." modernDesc="Live globe map with route arcs, filter by mode, click any shipment to zoom and see position details." ClassicView={TrackingClassic} ModernView={TrackingModern}/>;
}

Object.assign(window, { QuotesPage, DocumentsPage, TrackingPage });
