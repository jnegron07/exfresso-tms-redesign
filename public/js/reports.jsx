// Reports page — 2 variants.
// Classic: standard date-range reports + CSV export.
// Modern: customer trend funnel (unique to Exfresso) + margin trends.

const RPT_FUNNEL = [
  { customer:'Fresh Market SA',   quotes:48, bookings:31, revenue:186400, conversion:64.6, avgValue:6013, trend:'up'   },
  { customer:'Atlantic Traders',  quotes:36, bookings:28, revenue:142800, conversion:77.8, avgValue:5100, trend:'up'   },
  { customer:'Asia Tech Ltd',     quotes:29, bookings:18, revenue:108200, conversion:62.1, avgValue:6011, trend:'flat' },
  { customer:'Bistro Paris',      quotes:22, bookings:11, revenue:48400,  conversion:50.0, avgValue:4400, trend:'down' },
  { customer:'EuroCold Chain',    quotes:19, bookings:15, revenue:62800,  conversion:78.9, avgValue:4187, trend:'up'   },
  { customer:'Iberia Gourmet',    quotes:17, bookings:9,  revenue:29600,  conversion:52.9, avgValue:3289, trend:'flat' },
  { customer:'Gulf Imports',      quotes:14, bookings:7,  revenue:41200,  conversion:50.0, avgValue:5886, trend:'down' },
  { customer:'British Fresh',     quotes:12, bookings:10, revenue:36800,  conversion:83.3, avgValue:3680, trend:'up'   },
];

const RPT_MONTHLY = [
  { month:'Oct', quotes:98,  bookings:64,  revenue:312400 },
  { month:'Nov', quotes:112, bookings:71,  revenue:348200 },
  { month:'Dec', quotes:89,  bookings:58,  revenue:289600 },
  { month:'Jan', quotes:124, bookings:82,  revenue:401800 },
  { month:'Feb', quotes:138, bookings:91,  revenue:446200 },
  { month:'Mar', quotes:152, bookings:106, revenue:520400 },
  { month:'Apr', quotes:78,  bookings:56,  revenue:281600 },
];

const RPT_OPS = [
  { metric:'On-time delivery',       value:'94.2%', delta:'+1.4pp', trend:'up',   period:'30d' },
  { metric:'Avg. transit time',      value:'9.3d',  delta:'-0.8d',  trend:'up',   period:'30d' },
  { metric:'Customs exception rate', value:'4.1%',  delta:'+0.6pp', trend:'down', period:'30d' },
  { metric:'Claim rate',             value:'0.8%',  delta:'-0.2pp', trend:'up',   period:'30d' },
  { metric:'Avg. shipment margin',   value:'22.4%', delta:'+1.2pp', trend:'up',   period:'30d' },
  { metric:'Revenue per shipment',   value:'$5,840',delta:'+$240',  trend:'up',   period:'30d' },
];

// ── Classic variant ───────────────────────────────────────────────
function ReportsClassic() {
  const [reportType, setReportType] = useState('delivery');
  const [dateRange, setDateRange]   = useState('30d');

  return (
    <div className="space-y-4">
      {/* Controls */}
      <Card className="!p-4">
        <div className="flex items-center gap-3 flex-wrap">
          <div>
            <label className="text-2xs font-semibold text-ink-500 uppercase tracking-wider block mb-1">Report type</label>
            <Select value={reportType} onChange={setReportType} options={[
              {value:'delivery', label:'Delivery performance'},
              {value:'revenue',  label:'Revenue'},
              {value:'profit',   label:'Profit & margins'},
              {value:'customs',  label:'Customs exceptions'},
              {value:'claims',   label:'Claims'},
            ]} className="w-52"/>
          </div>
          <div>
            <label className="text-2xs font-semibold text-ink-500 uppercase tracking-wider block mb-1">Date range</label>
            <Select value={dateRange} onChange={setDateRange} options={[
              {value:'7d',  label:'Last 7 days'},
              {value:'30d', label:'Last 30 days'},
              {value:'90d', label:'Last 90 days'},
              {value:'ytd', label:'Year to date'},
            ]} className="w-48"/>
          </div>
          <div className="mt-5">
            <Button variant="secondary" icon="download">Export CSV</Button>
          </div>
        </div>
      </Card>

      {/* Ops metrics table */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100">
          <h2 className="text-sm font-bold text-ink-900">Operational metrics</h2>
          <p className="text-xs text-ink-500">Last 30 days · All customers · All modes</p>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-ink-25 border-b border-ink-100">
              {['Metric','Value','Change','Period'].map(h => (
                <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {RPT_OPS.map(r => (
              <tr key={r.metric} className="hover:bg-ink-25/50">
                <td className="px-4 py-3 text-ink-800">{r.metric}</td>
                <td className="px-4 py-3 font-semibold text-ink-900 tabular">{r.value}</td>
                <td className="px-4 py-3">
                  <span className={cx('flex items-center gap-1 text-xs font-semibold', r.trend==='up' ? 'text-pos' : 'text-neg')}>
                    <Icon name={r.trend==='up' ? 'arrow_upward' : 'arrow_downward'} size={12}/>{r.delta}
                  </span>
                </td>
                <td className="px-4 py-3 text-ink-500">{r.period}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Simple bar chart */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100">
          <h2 className="text-sm font-bold text-ink-900">Monthly revenue</h2>
        </div>
        <div className="p-5">
          <div className="flex items-end gap-2 h-32">
            {RPT_MONTHLY.map(m => {
              const maxRev = Math.max(...RPT_MONTHLY.map(r => r.revenue));
              const h = Math.round((m.revenue / maxRev) * 100);
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1">
                  <div className="text-2xs text-ink-500 tabular">${(m.revenue/1000).toFixed(0)}k</div>
                  <div className="w-full bg-teal rounded-t-sm" style={{height: h+'%', minHeight:4}}/>
                  <div className="text-2xs text-ink-500">{m.month}</div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}

// ── Modern variant (Scott's vision) ──────────────────────────────
function ReportsModern() {
  const [period, setPeriod] = useState('30d');

  const totalQuotes   = RPT_MONTHLY.slice(-3).reduce((a,r)=>a+r.quotes,0);
  const totalBookings = RPT_MONTHLY.slice(-3).reduce((a,r)=>a+r.bookings,0);
  const totalRevenue  = RPT_MONTHLY.slice(-3).reduce((a,r)=>a+r.revenue,0);
  const convRate = ((totalBookings/totalQuotes)*100).toFixed(1);

  const maxQuotes   = Math.max(...RPT_FUNNEL.map(r => r.quotes));

  return (
    <div className="space-y-5">
      {/* Unique callout */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-teal-50 to-white border border-teal/30 flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-teal text-white flex items-center justify-center flex-shrink-0">
          <Icon name="stars" size={20}/>
        </div>
        <div>
          <div className="text-sm font-bold text-ink-900 mb-0.5">Unique to Exfresso: full quote-to-booking funnel</div>
          <p className="text-xs text-ink-600 leading-relaxed">
            Because all shipments originate from customer quotes, you have visibility into your <strong>sales funnel</strong> that no other TMS can provide.
            "The customer trend report shows every quote a customer has run — a unique data dimension." — Scott
          </p>
        </div>
      </div>

      {/* Funnel summary */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label:'Quotes (90d)',      value:totalQuotes.toLocaleString(),         icon:'request_quote', tone:'ink',  sub:'Generated by customers' },
          { label:'Bookings (90d)',     value:totalBookings.toLocaleString(),       icon:'bookmark_added',tone:'teal', sub:'Converted to shipments' },
          { label:'Conversion rate',   value:convRate+'%',                         icon:'trending_up',   tone:'pos',  sub:'Quotes → bookings' },
          { label:'Revenue (90d)',      value:'$'+Math.round(totalRevenue/1000)+'k',icon:'payments',      tone:'teal', sub:'From confirmed bookings' },
        ].map(k => (
          <Card key={k.label} className="!p-5">
            <div className={cx('w-9 h-9 rounded-lg flex items-center justify-center mb-3',
              k.tone==='teal'?'bg-teal-50 text-teal': k.tone==='pos'?'bg-pos-50 text-pos':'bg-ink-100 text-ink-600')}>
              <Icon name={k.icon} size={20}/>
            </div>
            <div className="text-2xl font-bold text-ink-900 tabular">{k.value}</div>
            <div className="text-xs font-medium text-ink-700 mt-0.5">{k.label}</div>
            <div className="text-2xs text-ink-500 mt-0.5">{k.sub}</div>
          </Card>
        ))}
      </div>

      {/* Customer funnel table — the unique feature */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-ink-900">Customer quote funnel</h2>
            <p className="text-xs text-ink-500 mt-0.5">Every quote a customer ran through the portal → booking → revenue. Sales funnel without relying on sales reps.</p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={period} onChange={setPeriod} options={[
              {value:'30d',label:'Last 30 days'},
              {value:'90d',label:'Last 90 days'},
              {value:'ytd',label:'Year to date'},
            ]} size="sm" className="w-40"/>
            <Button variant="secondary" size="sm" icon="download">CSV</Button>
          </div>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-ink-25 border-b border-ink-100">
              {['Customer','Quotes','Bookings','Conversion','Revenue','Avg. value','Trend'].map(h => (
                <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {RPT_FUNNEL.map(r => (
              <tr key={r.customer} className="hover:bg-ink-25/50 cursor-pointer">
                <td className="px-4 py-3 font-semibold text-ink-800">{r.customer}</td>
                <td className="px-4 py-3">
                  {/* Mini funnel bar */}
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-ink-100 rounded-full overflow-hidden">
                      <div className="h-full bg-ink-400 rounded-full" style={{width:(r.quotes/maxQuotes*100)+'%'}}/>
                    </div>
                    <span className="tabular text-ink-700 font-medium">{r.quotes}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-ink-100 rounded-full overflow-hidden">
                      <div className="h-full bg-teal rounded-full" style={{width:(r.bookings/maxQuotes*100)+'%'}}/>
                    </div>
                    <span className="tabular text-ink-700 font-medium">{r.bookings}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={cx('font-bold tabular', r.conversion >= 70 ? 'text-pos' : r.conversion >= 55 ? 'text-warn' : 'text-neg')}>
                    {r.conversion}%
                  </span>
                </td>
                <td className="px-4 py-3 tabular font-semibold text-ink-900">${r.revenue.toLocaleString()}</td>
                <td className="px-4 py-3 tabular text-ink-700">${r.avgValue.toLocaleString()}</td>
                <td className="px-4 py-3">
                  <Icon name={r.trend==='up'?'trending_up': r.trend==='down'?'trending_down':'trending_flat'} size={18}
                    className={r.trend==='up'?'text-pos': r.trend==='down'?'text-neg':'text-ink-400'}/>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Monthly trend */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100">
          <h2 className="text-sm font-bold text-ink-900">Monthly pipeline</h2>
          <p className="text-xs text-ink-500">Quotes vs. bookings vs. revenue</p>
        </div>
        <div className="p-5">
          <div className="flex items-end gap-3 h-36">
            {RPT_MONTHLY.map(m => {
              const maxRev = Math.max(...RPT_MONTHLY.map(r => r.revenue));
              const maxQ   = Math.max(...RPT_MONTHLY.map(r => r.quotes));
              const hRev   = Math.round((m.revenue / maxRev) * 100);
              const hBook  = Math.round((m.bookings / maxQ) * 100);
              const hQuote = Math.round((m.quotes   / maxQ) * 100);
              return (
                <div key={m.month} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="w-full flex gap-0.5 items-end h-28">
                    <div title="Revenue" className="flex-1 bg-teal/30 hover:bg-teal/50 rounded-t-sm transition-colors" style={{height: hRev+'%', minHeight:4}}/>
                    <div title="Bookings" className="flex-1 bg-teal rounded-t-sm" style={{height: hBook+'%', minHeight:4}}/>
                    <div title="Quotes" className="flex-1 bg-ink-300 rounded-t-sm" style={{height: hQuote+'%', minHeight:4}}/>
                  </div>
                  <div className="text-2xs text-ink-500 font-medium">{m.month}</div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-4 mt-3 justify-center text-2xs">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-ink-300"/> Quotes</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-teal"/> Bookings</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm bg-teal/30"/> Revenue</span>
          </div>
        </div>
      </Card>

      {/* Ops KPIs */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink-900">Operational KPIs</h2>
          <Button variant="secondary" size="sm" icon="download">Export CSV</Button>
        </div>
        <div className="grid grid-cols-3 gap-0 divide-x divide-y divide-ink-100">
          {RPT_OPS.map(r => (
            <div key={r.metric} className="p-4">
              <div className="text-xs text-ink-500 mb-1">{r.metric}</div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-ink-900 tabular">{r.value}</span>
                <span className={cx('text-xs font-semibold flex items-center gap-0.5', r.trend==='up' ? 'text-pos' : 'text-neg')}>
                  <Icon name={r.trend==='up' ? 'arrow_upward' : 'arrow_downward'} size={12}/>{r.delta}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function ReportsPage() {
  return (
    <TwoVariantPage
      classicDesc="Standard date-range reports: delivery times, revenue, margins. CSV export. Familiar to any freight manager."
      modernDesc="Customer quote funnel — unique to Exfresso. See every quote a customer ran, conversion rates, and revenue by customer. No other TMS has this data dimension."
      ClassicView={ReportsClassic}
      ModernView={ReportsModern}
    />
  );
}

Object.assign(window, { ReportsPage });
