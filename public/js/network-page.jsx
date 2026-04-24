// Network page — Carrier directory (2 variants).
// Classic: table with filter/search/add.
// Modern: carrier cards with lane coverage, local office lookup, custom carriers.

const NET_CARRIERS = [
  { id:'C01', name:'Maersk Line',       mode:'ocean', rating:4.8, reliability:97, lanes:['Asia–Europe','Asia–Americas','Transatlantic'], hq:'Copenhagen', localOffice:'Newark, NJ — +1 (201) 555-0142', preferred:true,  iata:null,     scac:'MAEU' },
  { id:'C02', name:'MSC',               mode:'ocean', rating:4.6, reliability:94, lanes:['Transatlantic','Asia–Europe'],                  hq:'Geneva',     localOffice:'New York, NY — +1 (212) 555-0198', preferred:true, iata:null,     scac:'MSCU' },
  { id:'C03', name:'Hapag-Lloyd',       mode:'ocean', rating:4.7, reliability:96, lanes:['Asia–Americas','Europe–Americas'],              hq:'Hamburg',    localOffice:'Houston, TX — +1 (713) 555-0162',  preferred:false,iata:null,     scac:'HLCU' },
  { id:'C04', name:'SQ Cargo',          mode:'air',   rating:4.9, reliability:98, lanes:['APAC–Europe','APAC–Americas'],                  hq:'Singapore',  localOffice:'Frankfurt — +49 69 555 0142',      preferred:true, iata:'SQ',     scac:null   },
  { id:'C05', name:'Emirates SkyCargo', mode:'air',   rating:4.7, reliability:95, lanes:['ME–Asia','ME–Europe','ME–Americas'],            hq:'Dubai',      localOffice:'Dubai — +971 4 555 0142',          preferred:false,iata:'EK',     scac:null   },
  { id:'C06', name:'DHL Freight',       mode:'road',  rating:4.5, reliability:93, lanes:['EU-Wide','UK–Europe'],                          hq:'Bonn',       localOffice:'Multiple EU — see directory',      preferred:true, iata:null,     scac:'DHLF' },
  { id:'C07', name:'FastDrop LLC',      mode:'road',  rating:4.1, reliability:87, lanes:['US Northeast','US Mid-Atlantic'],               hq:'Newark, NJ', localOffice:'Self — +1 (201) 555-0177',         preferred:false,iata:null,     scac:null,  custom:true },
  { id:'C08', name:'Ruben Transport',   mode:'road',  rating:3.9, reliability:82, lanes:['Iberian Peninsula'],                           hq:'Madrid',     localOffice:'Madrid — +34 91 555 0142',          preferred:false,iata:null,     scac:null,  custom:true },
];

function NetworkClassic() {
  const [search, setSearch] = useState('');
  const [mode, setMode]     = useState('all');
  const filtered = NET_CARRIERS.filter(c => (mode==='all'||c.mode===mode) && (!search||c.name.toLowerCase().includes(search.toLowerCase())));
  return (
    <div className="space-y-4">
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center gap-3 flex-wrap">
          <Input icon="search" placeholder="Search carrier…" value={search} onChange={e=>setSearch(e.target.value)} className="w-64"/>
          <Select value={mode} onChange={setMode} options={[{value:'all',label:'All modes'},{value:'ocean',label:'Ocean'},{value:'air',label:'Air'},{value:'road',label:'Road'}]} className="w-36"/>
          <div className="ml-auto"><Button variant="primary" size="md" icon="add">Add carrier</Button></div>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-ink-25 border-b border-ink-100">
              {['Carrier','Mode','Rating','Reliability','Lanes','HQ','IATA / SCAC','Type',''].map(h => (
                <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {filtered.map(c => (
              <tr key={c.id} className="hover:bg-ink-25/50 cursor-pointer">
                <td className="px-4 py-3 font-semibold text-ink-800">{c.name}</td>
                <td className="px-4 py-3 capitalize text-ink-700">{c.mode}</td>
                <td className="px-4 py-3 tabular text-ink-700">{c.rating} ★</td>
                <td className="px-4 py-3 tabular text-ink-700">{c.reliability}%</td>
                <td className="px-4 py-3 text-ink-600">{c.lanes.join(', ')}</td>
                <td className="px-4 py-3 text-ink-700">{c.hq}</td>
                <td className="px-4 py-3 font-mono text-ink-600">{c.iata||c.scac||'—'}</td>
                <td className="px-4 py-3">
                  {c.custom ? <Badge tone="ink" size="xs">Custom</Badge> : <Badge tone="teal" size="xs">Global</Badge>}
                </td>
                <td className="px-4 py-3"><IconButton icon="edit" size="sm"/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function NetworkModern() {
  const [search, setSearch]         = useState('');
  const [mode, setMode]             = useState('all');
  const [lookupAddress, setLookup]  = useState('');
  const [lookupResult, setResult]   = useState(null);

  const doLookup = () => {
    if (!lookupAddress.trim()) return;
    setResult({ carrier:'MSC', office:'New York, NY', contact:'+1 (212) 555-0198', email:'nyc@msc.com' });
  };

  const filtered = NET_CARRIERS.filter(c => (mode==='all'||c.mode===mode) && (!search||c.name.toLowerCase().includes(search.toLowerCase())));

  return (
    <div className="space-y-5">
      {/* Local office lookup — transcript: "carrier location lookup is heavily used" */}
      <Card className="!p-5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal flex items-center justify-center flex-shrink-0">
            <Icon name="location_on" size={20}/>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-ink-900 mb-0.5">Carrier local office lookup</h3>
            <p className="text-xs text-ink-600 mb-3">"Based on the delivery address, the system surfaces the right local office contact — ops don't have to maintain their own Rolodexes." — Scott</p>
            <div className="flex gap-2">
              <Input icon="location_on" placeholder="Enter delivery address or city…" value={lookupAddress} onChange={e=>setLookup(e.target.value)} className="flex-1"/>
              <Button variant="primary" size="md" onClick={doLookup}>Look up</Button>
            </div>
            {lookupResult && (
              <div className="mt-3 p-3 bg-teal-50 rounded-lg border border-teal/20">
                <div className="text-xs font-bold text-teal mb-1">{lookupResult.carrier} — {lookupResult.office}</div>
                <div className="text-xs text-ink-700">{lookupResult.contact} · {lookupResult.email}</div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Filters */}
      <div className="flex items-center gap-2 flex-wrap">
        <Input icon="search" placeholder="Search carrier…" value={search} onChange={e=>setSearch(e.target.value)} className="w-64"/>
        <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-lg">
          {[['all','All','public'],['ocean','Ocean','directions_boat'],['air','Air','flight'],['road','Road','local_shipping']].map(([v,l,ic]) => (
            <button key={v} onClick={()=>setMode(v)} className={cx('px-2.5 h-7 rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1', mode===v?'bg-white text-ink-900 shadow-sm':'text-ink-500 hover:text-ink-800')}>
              <Icon name={ic} size={13}/>{l}
            </button>
          ))}
        </div>
        <Button variant="secondary" size="md" icon="add">Add custom carrier</Button>
      </div>

      {/* Carrier cards */}
      <div className="grid grid-cols-2 gap-3">
        {filtered.map(c => {
          const modeColors = {ocean:'#0D9488',air:'#2563EB',road:'#7C3AED'};
          const modeIcons  = {ocean:'directions_boat',air:'flight',road:'local_shipping'};
          return (
            <Card key={c.id} className="!p-4 hover:shadow-pop transition-shadow cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background:modeColors[c.mode]+'15',color:modeColors[c.mode]}}>
                      <Icon name={modeIcons[c.mode]} size={16}/>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-ink-900">{c.name}</div>
                      <div className="text-2xs text-ink-500">{c.hq}</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {c.preferred && <Badge tone="teal" size="xs">★ Preferred</Badge>}
                  {c.custom    && <Badge tone="ink"  size="xs">Custom</Badge>}
                </div>
              </div>
              <div className="flex items-center gap-4 mb-2 text-2xs">
                <span className="flex items-center gap-1 text-ink-600">
                  <Icon name="star" size={12} className="text-amber-500"/>{c.rating} · {c.reliability}% on-time
                </span>
                {(c.iata||c.scac) && <span className="font-mono text-ink-500">{c.iata||c.scac}</span>}
              </div>
              <div className="text-2xs text-ink-600 mb-2">{c.lanes.join(' · ')}</div>
              <div className="pt-2 border-t border-ink-100 flex items-center gap-1.5 text-2xs text-teal font-medium">
                <Icon name="location_on" size={11}/>{c.localOffice}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function NetworkPage() {
  return <TwoVariantPage classicDesc="Standard carrier directory table with add/edit." modernDesc="Carrier cards with local office lookup by delivery address, lane coverage, and trust scores." ClassicView={NetworkClassic} ModernView={NetworkModern}/>;
}
Object.assign(window, { NetworkPage });
