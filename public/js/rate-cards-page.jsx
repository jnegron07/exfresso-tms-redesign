// Rate Cards page — 2 variants.
// Classic: table of carrier rates + manual entry.
// Modern: AI-normalized upload, market comparison, recost integration.

const RC_RATES = [
  { carrier:'Maersk Line',    mode:'ocean', lane:'Asia–Europe',    base:2800, currency:'USD', per:'TEU',  valid:'Jun 30', status:'active',   source:'EDI'    },
  { carrier:'MSC',            mode:'ocean', lane:'Transatlantic',  base:2400, currency:'USD', per:'TEU',  valid:'May 31', status:'active',   source:'Upload' },
  { carrier:'Hapag-Lloyd',    mode:'ocean', lane:'Asia–Americas',  base:3200, currency:'USD', per:'TEU',  valid:'Jul 15', status:'active',   source:'EDI'    },
  { carrier:'SQ Cargo',       mode:'air',   lane:'APAC–Europe',    base:4.80, currency:'USD', per:'kg',   valid:'Jun 30', status:'active',   source:'Upload' },
  { carrier:'Emirates SkyCargo',mode:'air', lane:'ME–Asia',        base:3.90, currency:'USD', per:'kg',   valid:'May 15', status:'expiring', source:'Upload' },
  { carrier:'DHL Freight',    mode:'road',  lane:'EU-Wide',        base:1.20, currency:'EUR', per:'km',   valid:'Dec 31', status:'active',   source:'EDI'    },
  { carrier:'DB Schenker',    mode:'road',  lane:'EU-Wide',        base:1.15, currency:'EUR', per:'km',   valid:'Sep 30', status:'active',   source:'Upload' },
  { carrier:'CMA CGM',        mode:'ocean', lane:'Asia–Europe',    base:2650, currency:'USD', per:'TEU',  valid:'Apr 30', status:'expired',  source:'Upload' },
];

function RateCardsClassic() {
  const statusMap = { active:'bg-pos-50 text-pos ring-pos/20', expiring:'bg-warn-50 text-warn ring-warn/20', expired:'bg-neg-50 text-neg ring-neg/20' };
  return (
    <div className="space-y-4">
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-ink-900">Rate cards</h2>
          <div className="flex gap-2">
            <Button variant="secondary" size="md" icon="upload">Import</Button>
            <Button variant="primary" size="md" icon="add">Add rate</Button>
          </div>
        </div>
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-ink-25 border-b border-ink-100">
              {['Carrier','Mode','Lane','Base rate','Per','Currency','Valid until','Source','Status',''].map(h => (
                <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {RC_RATES.map(r => (
              <tr key={r.carrier+r.lane} className="hover:bg-ink-25/50 cursor-pointer">
                <td className="px-4 py-3 font-semibold text-ink-800">{r.carrier}</td>
                <td className="px-4 py-3 capitalize text-ink-700">{r.mode}</td>
                <td className="px-4 py-3 text-ink-700">{r.lane}</td>
                <td className="px-4 py-3 tabular font-semibold text-ink-900">{typeof r.base === 'number' && r.base < 10 ? r.base.toFixed(2) : r.base.toLocaleString()}</td>
                <td className="px-4 py-3 text-ink-600">{r.per}</td>
                <td className="px-4 py-3 text-ink-600">{r.currency}</td>
                <td className="px-4 py-3 text-ink-700 tabular">{r.valid}</td>
                <td className="px-4 py-3"><span className="text-2xs bg-ink-100 text-ink-600 px-1.5 py-0.5 rounded">{r.source}</span></td>
                <td className="px-4 py-3"><span className={cx('text-2xs font-semibold px-2 py-0.5 rounded-md ring-1 ring-inset capitalize', statusMap[r.status])}>{r.status}</span></td>
                <td className="px-4 py-3"><IconButton icon="edit" size="sm"/></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function RateCardsModern() {
  const [uploading, setUploading] = useState(false);
  const [parsed,    setParsed]    = useState(false);

  const doUpload = () => { setUploading(true); setTimeout(()=>{ setUploading(false); setParsed(true); },1400); };

  return (
    <div className="space-y-5">
      {/* Upload + AI normalize */}
      <Card className="!p-5">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal flex items-center justify-center flex-shrink-0">
            <Icon name="auto_awesome" size={22}/>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-ink-900 mb-0.5">AI-normalized rate card upload</h3>
            <p className="text-xs text-ink-600 mb-3">Upload carrier PDFs or spreadsheets in any format — Exfresso normalizes the data automatically. No more manual transcription.</p>
            <div className="flex gap-2 items-center">
              <Button variant="primary" size="md" icon="upload_file" onClick={doUpload} disabled={uploading}>
                {uploading ? 'Normalizing…' : 'Upload rate card'}
              </Button>
              <Button variant="ghost" size="md" icon="download">Download template</Button>
            </div>
            {parsed && (
              <div className="mt-3 p-3 bg-pos-50 rounded-lg border border-pos/20 flex items-center gap-2 text-xs text-pos font-semibold">
                <Icon name="check_circle" size={16}/>
                Maersk Q2 2026 rate card parsed — 48 lanes extracted. Review below.
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Expiring alert */}
      <div className="p-3 rounded-xl bg-warn/5 border border-warn/20 flex items-center gap-3">
        <Icon name="schedule" size={18} className="text-warn flex-shrink-0"/>
        <div className="flex-1 text-xs text-ink-700">
          <strong>Emirates SkyCargo ME–Asia</strong> expires May 15 · <strong>CMA CGM Asia–Europe</strong> expired Apr 30.
        </div>
        <Button size="sm" variant="secondary" icon="mail">Request renewal</Button>
      </div>

      {/* Rate grid */}
      <div className="grid grid-cols-2 gap-3">
        {RC_RATES.filter(r => r.status !== 'expired').map(r => (
          <Card key={r.carrier+r.lane} className="!p-4 hover:shadow-pop transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="text-sm font-bold text-ink-900">{r.carrier}</div>
                <div className="text-xs text-ink-500">{r.lane}</div>
              </div>
              <span className={cx('text-2xs font-semibold px-2 py-0.5 rounded-md ring-1 ring-inset capitalize',
                r.status==='active' ? 'bg-pos-50 text-pos ring-pos/20' : 'bg-warn-50 text-warn ring-warn/20')}>{r.status}</span>
            </div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-2xl font-black tabular text-ink-900">
                {typeof r.base === 'number' && r.base < 10 ? '$'+r.base.toFixed(2) : '$'+r.base.toLocaleString()}
              </span>
              <span className="text-xs text-ink-500">/ {r.per} · {r.currency}</span>
            </div>
            <div className="flex items-center justify-between text-2xs text-ink-500">
              <span className="flex items-center gap-1"><Icon name={r.mode==='ocean'?'directions_boat':r.mode==='air'?'flight':'local_shipping'} size={12}/>{r.mode}</span>
              <span>Valid until {r.valid}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function RateCardsPage() {
  return <TwoVariantPage classicDesc="Table of carrier rates with manual entry and import." modernDesc="AI-normalized upload, expiry alerts, and market comparison. Upload any carrier PDF and Exfresso parses the rates automatically." ClassicView={RateCardsClassic} ModernView={RateCardsModern}/>;
}

Object.assign(window, { RateCardsPage });
