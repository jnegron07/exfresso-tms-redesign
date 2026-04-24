// Transport Flow page — wraps 3 variants in a design canvas
// (or tab-based fallback if DesignCanvas not yet available)

function TransportFlowInner() {
  const [showCanvas, setShowCanvas] = useState(false);

  const TABS = [
    { id:'a', label:'A · Pipeline Board',    desc:'Kanban view of full shipment lifecycle',      icon:'view_kanban',    color:'text-teal bg-teal-50' },
    { id:'b', label:'B · War Room',           desc:'Deep-dive workspace per shipment',            icon:'monitor',        color:'text-blue-700 bg-blue-50' },
    { id:'c', label:'C · Dispatch Console',   desc:'AI-assisted carrier matching for new loads',  icon:'bolt',           color:'text-purple-700 bg-purple-50' },
    { id:'d', label:'D · Customer Portal',    desc:'Customer-facing: quote, track, pay',          icon:'open_in_browser',color:'text-amber-700 bg-amber-50' },
  ];

  return (
    <div className="flex flex-col h-full min-h-0" style={{height:'calc(100vh - 64px)'}}>
      {/* Concept header */}
      <div className="flex-shrink-0 mb-4">
        <div className="bg-gradient-to-r from-navy via-navy-700 to-navy-800 rounded-xl p-5 text-white relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-full bg-teal/5 blur-2xl" />
          <div className="relative flex items-start justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-wider text-teal-300 mb-1">
                <Icon name="explore" size={14}/> Transport Flow Exploration · 3 concepts
              </div>
              <h2 className="text-lg font-bold tracking-tight mb-1">Which workflow fits your operations?</h2>
              <p className="text-xs text-white/65 leading-relaxed">
                Multi-modal mix (Ocean / Air / Road). Each concept solves a different aspect of the transport lifecycle. Compare side by side or explore in depth.
              </p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                variant="secondary"
                size="sm"
                icon={showCanvas ? 'view_stream' : 'grid_view'}
                className="!bg-white/10 !text-white !ring-white/20 hover:!bg-white/15"
                onClick={() => setShowCanvas(!showCanvas)}
              >
                {showCanvas ? 'Tab view' : 'Side-by-side'}
              </Button>
            </div>
          </div>
          {/* Concept index pills */}
          <div className="relative mt-3 flex items-center gap-3">
            {TABS.map(t => (
              <div key={t.id} className={cx('flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold',
                tab === t.id && !showCanvas ? 'bg-white/20 text-white' : 'bg-white/8 text-white/60')}>
                <Icon name={t.icon} size={14}/>
                {t.label.split(' · ')[1]}
              </div>
            ))}
          </div>
        </div>
      </div>

      {showCanvas ? (
        /* Side-by-side canvas mode */
        <div className="flex-1 min-h-0 overflow-auto bg-ink-25 rounded-xl border border-ink-100">
          <div className="flex gap-5 p-5" style={{minWidth: 3200}}>
            {TABS.map(t => (
              <div key={t.id} className="flex-shrink-0 flex flex-col gap-2" style={{width: 1024}}>
                <div className="flex items-center gap-2 px-1">
                  <div className={cx('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0', t.color)}>
                    <Icon name={t.icon} size={16}/>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink-900">{t.label}</div>
                    <div className="text-2xs text-ink-500">{t.desc}</div>
                  </div>
                </div>
                <div style={{height: 780}}>
                  {t.id === 'a' && <VariantA_Pipeline />}
                  {t.id === 'b' && <VariantB_WarRoom />}
                  {t.id === 'c' && <VariantC_Dispatch />}
                  {t.id === 'd' && <VariantD_Portal />}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Tab view */
        <div className="flex-1 min-h-0 flex flex-col">
          {/* Tab selector */}
          <div className="flex-shrink-0 flex items-start gap-3 mb-4">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cx(
                  'flex-1 text-left p-4 rounded-xl border transition-all',
                  tab === t.id
                    ? 'bg-white border-teal ring-2 ring-teal/20 shadow-sm'
                    : 'bg-white border-ink-100 hover:border-ink-200 hover:shadow-sm'
                )}
              >
                <div className="flex items-start gap-3">
                  <div className={cx('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', t.color)}>
                    <Icon name={t.icon} size={20}/>
                  </div>
                  <div className="min-w-0">
                    <div className={cx('text-sm font-bold', tab === t.id ? 'text-ink-900' : 'text-ink-700')}>
                      {t.label}
                    </div>
                    <div className="text-xs text-ink-500 mt-0.5">{t.desc}</div>
                    {tab === t.id && (
                      <div className="mt-2 flex items-center gap-1 text-2xs text-teal font-semibold">
                        <Icon name="visibility" size={12}/> Currently viewing
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Variant content */}
          <div className="flex-1 min-h-0">
            {tab === 'a' && <VariantA_Pipeline />}
            {tab === 'b' && <VariantB_WarRoom />}
            {tab === 'c' && <VariantC_Dispatch />}
            {tab === 'd' && <VariantD_Portal />}
          </div>
        </div>
      )}
    </div>
  );
}

function TransportFlowModern() {
  return <TransportFlowInner />;
}

function TransportFlowClassic() {
  const [step, setStep] = useState(1);
  const STEPS = ['Origin details','Cargo info','Routing','Documents','Review'];
  return (
    <div className="space-y-4">
      {/* Step indicator */}
      <Card className="!p-4">
        <div className="flex items-center gap-0">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <button onClick={()=>setStep(i+1)} className="flex flex-col items-center gap-1 flex-1">
                <div className={cx('w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors',
                  i+1 < step ? 'bg-pos text-white' : i+1===step ? 'bg-navy text-white' : 'bg-ink-100 text-ink-500')}>
                  {i+1 < step ? <Icon name="check" size={16}/> : i+1}
                </div>
                <span className={cx('text-2xs font-medium text-center leading-tight', i+1===step?'text-navy':i+1<step?'text-pos':'text-ink-500')}>{s}</span>
              </button>
              {i < STEPS.length-1 && <div className={cx('h-0.5 flex-1 -mt-4', i+1 < step ? 'bg-pos' : 'bg-ink-200')}/>}
            </div>
          ))}
        </div>
      </Card>

      {/* Step content */}
      <Card className="!p-6">
        {step === 1 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-ink-900">Step 1: Origin details</h3>
            <div className="grid grid-cols-2 gap-4">
              {[['Shipper name','Fresh Market SA'],['Shipper address','C/ Comercio 12, Barcelona'],['Origin port','ESPMI · Barcelona'],['Pickup date','2026-04-22'],['Contact person','J. Smith'],['Contact email','smith@freshmarket.es']].map(([l,v]) => (
                <div key={l}>
                  <label className="text-2xs font-semibold text-ink-500 uppercase tracking-wider block mb-1">{l}</label>
                  <input defaultValue={v} className="w-full h-9 px-3 text-sm border border-ink-200 rounded-lg focus:outline-none focus:border-teal text-ink-800"/>
                </div>
              ))}
            </div>
            <p className="text-2xs text-warn mt-2 flex items-center gap-1.5"><Icon name="warning_amber" size={13}/>In Scott's system, this step doesn't exist — all shipments originate from a customer digital quote.</p>
          </div>
        )}
        {step === 2 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-ink-900">Step 2: Cargo information</h3>
            <div className="grid grid-cols-3 gap-4">
              {[['Description','Fresh produce — perishables'],['HS Code','0701.90.00'],['Weight (kg)','12,400'],['Volume (m³)','28.5'],['Pieces','840'],['Incoterm','CIF']].map(([l,v]) => (
                <div key={l}>
                  <label className="text-2xs font-semibold text-ink-500 uppercase tracking-wider block mb-1">{l}</label>
                  <input defaultValue={v} className="w-full h-9 px-3 text-sm border border-ink-200 rounded-lg focus:outline-none focus:border-teal text-ink-800"/>
                </div>
              ))}
            </div>
          </div>
        )}
        {step >= 3 && (
          <div className="text-center py-10">
            <Icon name="construction" size={36} className="text-ink-300 mx-auto mb-3"/>
            <div className="text-sm font-semibold text-ink-700 mb-1">{STEPS[step-1]}</div>
            <div className="text-xs text-ink-500">Manual data entry continues across {STEPS.length} steps before a shipment is created.</div>
          </div>
        )}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-ink-100">
          <Button variant="secondary" size="md" onClick={()=>setStep(Math.max(1,step-1))} disabled={step===1}>&lsaquo; Previous</Button>
          {step < STEPS.length
            ? <Button variant="primary" size="md" onClick={()=>setStep(step+1)}>Next &rsaquo;</Button>
            : <Button variant="primary" size="md" icon="check">Create shipment</Button>}
        </div>
      </Card>
    </div>
  );
}

function TransportFlowPage() {
  return (
    <TwoVariantPage
      classicDesc="Traditional multi-step form: manually enter shipper, cargo, routing and documents across 5 steps. The 'original sin' Scott wanted to eliminate."
      modernDesc="4 design concepts exploring the full lifecycle: Pipeline Board (A), War Room detail (B), Dispatch Console (C), Customer Portal (D). All originate from a customer digital quote."
      ClassicView={TransportFlowClassic}
      ModernView={TransportFlowModern}
    />
  );
}

Object.assign(window, { TransportFlowPage });
