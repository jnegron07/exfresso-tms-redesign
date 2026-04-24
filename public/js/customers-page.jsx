// Customers page — 2 variants. Config cascade per transcript.
const CUSTS = [
  { id:'C01', name:'Fresh Market SA',  country:'ES', currency:'EUR', incoterm:'CIF', salesperson:'M. Chen',  portal:true,  cc:false, co2:true,  margin:22, bookings:31, revenue:186400 },
  { id:'C02', name:'Atlantic Traders', country:'US', currency:'USD', incoterm:'FOB', salesperson:'J. Doe',   portal:true,  cc:true,  co2:false, margin:21, bookings:28, revenue:142800 },
  { id:'C03', name:'Asia Tech Ltd',    country:'HK', currency:'USD', incoterm:'EXW', salesperson:'L. García',portal:false, cc:false, co2:false, margin:21, bookings:18, revenue:108200 },
  { id:'C04', name:'Bistro Paris',     country:'FR', currency:'EUR', incoterm:'DAP', salesperson:'M. Chen',  portal:true,  cc:true,  co2:true,  margin:20, bookings:11, revenue:48400  },
  { id:'C05', name:'EuroCold Chain',   country:'NL', currency:'EUR', incoterm:'FCA', salesperson:'J. Doe',   portal:true,  cc:false, co2:true,  margin:24, bookings:15, revenue:62800  },
  { id:'C06', name:'Iberia Gourmet',   country:'ES', currency:'EUR', incoterm:'CIF', salesperson:'L. García',portal:false, cc:false, co2:false, margin:26, bookings:9,  revenue:29600  },
  { id:'C07', name:'Gulf Imports',     country:'AE', currency:'USD', incoterm:'DDP', salesperson:'M. Chen',  portal:true,  cc:true,  co2:false, margin:20, bookings:7,  revenue:41200  },
];

function CustomersClassic() {
  return (
    <Card padded={false}>
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <h2 className="text-sm font-bold text-ink-900">Customers</h2>
        <Button variant="primary" size="md" icon="add">New customer</Button>
      </div>
      <table className="w-full text-xs">
        <thead>
          <tr className="bg-ink-25 border-b border-ink-100">
            {['Name','Country','Currency','Incoterm','Salesperson','Portal','CC payments','Bookings','Revenue',''].map(h => (
              <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {CUSTS.map(c => (
            <tr key={c.id} className="hover:bg-ink-25/50 cursor-pointer">
              <td className="px-4 py-3 font-semibold text-ink-800">{c.name}</td>
              <td className="px-4 py-3 text-ink-600">{c.country}</td>
              <td className="px-4 py-3 font-mono text-ink-600">{c.currency}</td>
              <td className="px-4 py-3 text-ink-600">{c.incoterm}</td>
              <td className="px-4 py-3 text-ink-700">{c.salesperson}</td>
              <td className="px-4 py-3">{c.portal ? <Icon name="check_circle" size={16} className="text-pos"/> : <Icon name="remove" size={16} className="text-ink-300"/>}</td>
              <td className="px-4 py-3">{c.cc ? <Icon name="credit_card" size={16} className="text-teal"/> : <Icon name="remove" size={16} className="text-ink-300"/>}</td>
              <td className="px-4 py-3 tabular text-ink-700">{c.bookings}</td>
              <td className="px-4 py-3 tabular font-semibold text-ink-900">${c.revenue.toLocaleString()}</td>
              <td className="px-4 py-3"><IconButton icon="settings" size="sm"/></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function CustomersModern() {
  const [selected, setSelected] = useState(CUSTS[1]);
  return (
    <div className="grid grid-cols-3 gap-4 h-full">
      {/* List */}
      <Card padded={false} className="col-span-1">
        <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink-900">Customers</h2>
          <Button variant="primary" size="sm" icon="add">New</Button>
        </div>
        <div className="divide-y divide-ink-100">
          {CUSTS.map(c => (
            <button key={c.id} onClick={()=>setSelected(c)} className={cx('w-full px-4 py-3 text-left hover:bg-ink-25 transition-colors', selected?.id===c.id && 'bg-teal-50/50 border-l-2 border-teal')}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm font-semibold text-ink-900">{c.name}</div>
                  <div className="text-2xs text-ink-500 mt-0.5">{c.salesperson} · {c.currency}</div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs font-semibold text-ink-800 tabular">${(c.revenue/1000).toFixed(0)}k</span>
                  <span className="text-2xs text-ink-500">{c.bookings} bkgs</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Config detail — transcript: "customer config cascades from customer → location" */}
      {selected && (
        <Card padded={false} className="col-span-2">
          <div className="px-5 py-4 border-b border-ink-100">
            <h2 className="text-base font-bold text-ink-900">{selected.name}</h2>
            <p className="text-xs text-ink-500 mt-0.5">Config cascades: customer settings override location defaults.</p>
          </div>
          <div className="p-5 grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs uppercase font-semibold text-ink-500 tracking-wider mb-3">Booking config</h3>
              <div className="space-y-3">
                {[
                  { label:'Currency',    value:selected.currency },
                  { label:'Incoterm',    value:selected.incoterm },
                  { label:'Salesperson', value:selected.salesperson },
                  { label:'Units',       value:'Metric' },
                ].map(r => (
                  <div key={r.label} className="flex items-center justify-between text-sm">
                    <span className="text-ink-500">{r.label}</span>
                    <span className="font-semibold text-ink-800">{r.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs uppercase font-semibold text-ink-500 tracking-wider mb-3">Portal & payments</h3>
              <div className="space-y-2">
                {[
                  { label:'Customer portal', value:selected.portal, kind:'toggle' },
                  { label:'Credit card payments', value:selected.cc, kind:'toggle' },
                  { label:'CO₂ reporting', value:selected.co2, kind:'toggle' },
                  { label:'White-label logo', value:false, kind:'toggle' },
                ].map(r => (
                  <div key={r.label} className="flex items-center justify-between p-2 rounded-lg hover:bg-ink-25 transition-colors">
                    <span className="text-sm text-ink-700">{r.label}</span>
                    <div className={cx('w-9 h-5 rounded-full relative cursor-pointer', r.value ? 'bg-teal' : 'bg-ink-200')}>
                      <div className={cx('absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all', r.value ? 'left-4' : 'left-0.5')}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-2">
              <h3 className="text-xs uppercase font-semibold text-ink-500 tracking-wider mb-3">Margin profile</h3>
              <div className="p-3 bg-ink-25 rounded-lg border border-ink-100 text-xs text-ink-700 flex items-center gap-3">
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-ink-500">Default margin:</span>
                  <span className="font-bold text-ink-900">{selected.margin}%</span>
                </div>
                <span className="text-ink-400">|</span>
                <span className="text-ink-500 text-2xs">Lane-based margin config: Sprint 2 (roadmap)</span>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}

function CustomersPage() {
  return <TwoVariantPage classicDesc="Standard customer list table with contact and settings." modernDesc="Customer config cascade: currency, incoterm, margin, portal toggle, CC payments, CO₂ toggle — all configurable per customer." ClassicView={CustomersClassic} ModernView={CustomersModern}/>;
}
Object.assign(window, { CustomersPage });
