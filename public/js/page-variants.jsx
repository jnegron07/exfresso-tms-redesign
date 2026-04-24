// TwoVariantPage — shared wrapper for all nav sections.
// Each page shows "Classic" (CargoWise/Magaya style) vs "Scott's Vision" (opinionated, transcript-grounded).

function TwoVariantPage({ classicDesc, modernDesc, ClassicView, ModernView, modernLabel }) {
  const [variant, setVariant] = useState(() => {
    try { return localStorage.getItem('exfresso-variant') || 'modern'; } catch(_) { return 'modern'; }
  });

  const setV = (v) => {
    setVariant(v);
    try { localStorage.setItem('exfresso-variant', v); } catch(_) {}
  };

  return (
    <div className="space-y-4">
      {/* Variant toggle bar */}
      <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-ink-100 shadow-card">
        <div className="flex-1 min-w-0">
          {variant === 'classic' ? (
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <Icon name="grid_view" size={15} className="text-ink-500"/>
                <span className="text-sm font-semibold text-ink-900">Classic approach</span>
                <Badge tone="ink" size="xs">CargoWise / Magaya style</Badge>
              </div>
              <p className="text-xs text-ink-500">{classicDesc}</p>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <Icon name="auto_awesome" size={15} className="text-teal"/>
                <span className="text-sm font-semibold text-ink-900">{modernLabel || "Scott's vision"}</span>
                <Badge tone="teal" size="xs">Exfresso · Opinionated</Badge>
              </div>
              <p className="text-xs text-ink-500">{modernDesc}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 p-1 bg-ink-100 rounded-lg flex-shrink-0">
          <button
            onClick={() => setV('classic')}
            className={cx('h-8 px-3.5 rounded-md text-xs font-semibold transition-all inline-flex items-center gap-1.5',
              variant==='classic' ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}
          >
            <Icon name="grid_view" size={14}/> Classic
          </button>
          <button
            onClick={() => setV('modern')}
            className={cx('h-8 px-3.5 rounded-md text-xs font-semibold transition-all inline-flex items-center gap-1.5',
              variant==='modern' ? 'bg-navy text-white shadow-sm' : 'text-ink-500 hover:text-ink-800')}
          >
            <Icon name="auto_awesome" size={14}/> Scott's vision
          </button>
        </div>
      </div>

      {/* Content */}
      {variant === 'classic' ? <ClassicView /> : <ModernView />}
    </div>
  );
}

// Coming soon stub for sections not yet designed
function ComingSoon({ label, desc, icon }) {
  return (
    <Card className="!p-16 text-center">
      <div className="w-14 h-14 rounded-xl bg-ink-100 text-ink-400 flex items-center justify-center mx-auto mb-4">
        <Icon name={icon || 'construction'} size={28}/>
      </div>
      <div className="text-base font-semibold text-ink-800 mb-1">{label}</div>
      <p className="text-sm text-ink-500 max-w-sm mx-auto">{desc}</p>
    </Card>
  );
}

Object.assign(window, { TwoVariantPage, ComingSoon });
