// Redesigned Dashboard — MapLibre globe + linked arrivals + KPI block from GH repo.

const KPI_DATA = [
  { key:'active',  label:'Active Shipments', value:1284, delta:+12.5, unit:'',  since:'vs last month', spark:[1120,1150,1170,1190,1220,1240,1260,1284], tone:'teal', icon:'local_shipping' },
  { key:'arriving',label:'Arriving Today',   value:38,   delta:+8.3,  unit:'',  since:'vs yesterday',  spark:[25,28,30,29,32,34,36,38],                     tone:'info', icon:'flight_land' },
  { key:'quotes',  label:'Open Quotes',      value:56,   delta:-4.2,  unit:'',  since:'vs last week',  spark:[62,61,60,59,58,58,57,56],                     tone:'warn', icon:'request_quote' },
  { key:'pending', label:'Pending Actions',  value:14,   delta:+22,   unit:'',  since:'vs last week',  spark:[8,9,10,10,11,12,13,14],                       tone:'neg',  icon:'pending_actions', deltaIsCount:false },
];

function KPIBlock({ k }) {
  const tones = {
    teal: { bg:'bg-teal-50',   text:'text-teal',  color:'#0D9488' },
    pos:  { bg:'bg-pos-50',    text:'text-pos',   color:'#059669' },
    info: { bg:'bg-info-50',   text:'text-info',  color:'#1D4ED8' },
    neg:  { bg:'bg-neg-50',    text:'text-neg',   color:'#B91C1C' },
    warn: { bg:'bg-warn-50',   text:'text-warn',  color:'#B45309' },
  };
  const t = tones[k.tone];
  const up = k.delta >= 0;
  const deltaPositiveIsGood = k.key !== 'pending' && k.key !== 'quotes' ? true : false;
  const deltaTone = (up === deltaPositiveIsGood) ? 'text-pos' : 'text-neg';

  return (
    <Card className="!p-5 hover:shadow-pop transition-shadow cursor-pointer group">
      <div className="flex items-start justify-between mb-3">
        <div className={cx('w-9 h-9 rounded-lg flex items-center justify-center', t.bg, t.text)}>
          <Icon name={k.icon} size={20} />
        </div>
        <Sparkline data={k.spark} color={t.color} width={72} height={28} />
      </div>
      <div className="text-2xl font-bold text-ink-900 tabular tracking-tight">{k.value.toLocaleString()}</div>
      <div className="text-xs font-medium text-ink-500 mt-0.5">{k.label}</div>
      <div className={cx('flex items-center gap-1 mt-2 text-2xs font-semibold', deltaTone)}>
        <Icon name={up?'trending_up':'trending_down'} size={14} />
        {(up?'+':'')}{k.delta}%
        <span className="text-ink-400 font-normal ml-1">{k.since}</span>
      </div>
    </Card>
  );
}

// Routes mirroring the GH repo's shipment-map.tsx (same coords + waypoints).
const MAP_ROUTES = [
  { id:'SHP-092241', mode:'ocean', status:'In Transit', eta:'Apr 24, 2026', customer:'Fresh Market SA',
    origin:{name:'Shanghai', lng:121.47, lat:31.23}, destination:{name:'Rotterdam', lng:4.47, lat:51.92}, currentPosition:{lng:60.0, lat:10.5},
    waypoints:[[121.47,31.23],[103.85,1.29],[80.29,6.93],[60.0,10.5],[45.03,12.78],[32.55,29.97],[5.36,36.19],[4.47,51.92]] },
  { id:'SHP-093552', mode:'air', status:'In Transit', eta:'Apr 19, 2026', customer:'Northwind Traders',
    origin:{name:'Singapore', lng:103.85, lat:1.29}, destination:{name:'Los Angeles', lng:-118.24, lat:34.05}, currentPosition:{lng:-160.0, lat:30.0},
    waypoints:[[103.85,1.29],[145.0,15.0],[175.0,25.0],[-160.0,30.0],[-118.24,34.05]] },
  { id:'SHP-091102', mode:'ocean', status:'In Transit', eta:'Apr 22, 2026', customer:'Atlantic Traders',
    origin:{name:'Hamburg', lng:9.99, lat:53.55}, destination:{name:'New York', lng:-74.0, lat:40.71}, currentPosition:{lng:-60.0, lat:43.0},
    waypoints:[[9.99,53.55],[1.4,51.13],[-5.0,49.0],[-30.0,45.0],[-60.0,43.0],[-74.0,40.71]] },
  { id:'SHP-094001', mode:'ocean', status:'In Transit', eta:'May 2, 2026', customer:'Andes Exports',
    origin:{name:'Busan', lng:129.04, lat:35.1}, destination:{name:'Santos', lng:-46.33, lat:-23.95}, currentPosition:{lng:18.42, lat:-33.93},
    waypoints:[[129.04,35.1],[103.85,1.29],[80.29,6.93],[57.5,-20.17],[18.42,-33.93],[-15.0,-25.0],[-46.33,-23.95]] },
  { id:'SHP-094320', mode:'road', status:'Arriving Soon', eta:'Apr 18, 2026', customer:'EuroCold Chain',
    origin:{name:'Los Angeles', lng:-118.24, lat:34.05}, destination:{name:'Chicago', lng:-87.65, lat:41.85}, currentPosition:{lng:-104.99, lat:39.74},
    waypoints:[[-118.24,34.05],[-112.07,33.45],[-106.48,35.08],[-104.99,39.74],[-94.58,39.1],[-87.65,41.85]] },
];

const MODE_COLORS = { air:'#60A5FA', ocean:'#6BD8CB', rail:'#F59E0B', road:'#A78BFA' };
const MODE_ICONS  = { air:'flight', ocean:'directions_boat', rail:'train', road:'local_shipping' };

// -- WebGL detection: some preview sandboxes disable WebGL. Fall back to SVG.
function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
  } catch (e) { return false; }
}

// ---------- SVG globe (orthographic projection, 3D sphere) ----------
// Simplified continent outlines (lng/lat polygons) for ortho projection.
const CONTINENTS = [
  // North America
  [[-168,65],[-156,70],[-130,70],[-95,72],[-80,67],[-63,60],[-53,47],[-70,42],[-80,25],[-97,25],[-106,30],[-117,32],[-125,40],[-125,55],[-140,60],[-155,58],[-168,65]],
  // South America
  [[-81,12],[-75,10],[-60,10],[-50,0],[-38,-5],[-35,-15],[-42,-23],[-50,-35],[-65,-42],[-72,-53],[-75,-45],[-72,-30],[-78,-15],[-81,0],[-81,12]],
  // Europe
  [[-10,36],[-5,43],[0,50],[10,58],[22,67],[40,65],[48,58],[40,50],[28,45],[15,40],[5,38],[-5,38],[-10,36]],
  // Africa
  [[-17,14],[-10,25],[0,32],[12,32],[25,32],[35,25],[43,11],[50,0],[45,-15],[30,-28],[20,-35],[15,-33],[8,-20],[0,-5],[-5,5],[-12,10],[-17,14]],
  // Asia
  [[28,45],[45,55],[65,65],[95,72],[130,72],[155,70],[170,65],[170,55],[145,45],[130,40],[120,30],[110,22],[100,15],[90,20],[75,12],[60,22],[45,25],[35,35],[28,45]],
  // Southeast Asia / India
  [[70,8],[80,20],[90,22],[92,12],[100,8],[110,-5],[120,-8],[130,-5],[140,-8],[135,-2],[120,5],[108,12],[98,8],[85,5],[73,0],[70,8]],
  // Australia
  [[113,-22],[125,-15],[140,-12],[150,-22],[153,-35],[140,-38],[118,-35],[113,-22]],
];

function ShipmentSVGMap({ modeFilter, riskOnly, focusId, onMarkerClick }) {
  const SIZE = 500, R = 220, CX = SIZE/2, CY = SIZE/2;
  const [rot, setRot] = useState({ lambda: -20, phi: 15 }); // rotation in degrees
  const dragRef = useRef(null);

  // Auto-rotate
  useEffect(() => {
    if (focusId) return; // pause rotation when focused
    let frame;
    let last = performance.now();
    const tick = (t) => {
      const dt = t - last; last = t;
      setRot(r => ({ ...r, lambda: r.lambda + dt * 0.006 })); // slow drift
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [focusId]);

  const visibleRoutes = MAP_ROUTES.filter(r => {
    if (modeFilter !== 'all' && r.mode !== modeFilter) return false;
    if (riskOnly && r.status !== 'Delayed') return false;
    return true;
  });
  const focused = MAP_ROUTES.find(r => r.id === focusId);

  // When a route is focused, slowly rotate towards its current position
  useEffect(() => {
    if (!focused) return;
    const target = { lambda: -focused.currentPosition.lng, phi: focused.currentPosition.lat };
    let frame;
    const step = () => {
      setRot(r => {
        const dl = target.lambda - r.lambda;
        const dp = target.phi - r.phi;
        if (Math.abs(dl) < 0.2 && Math.abs(dp) < 0.2) return r;
        return { lambda: r.lambda + dl * 0.08, phi: r.phi + dp * 0.08 };
      });
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [focused]);

  // Orthographic projection
  const project = (lng, lat) => {
    const l = (lng + rot.lambda) * Math.PI / 180;
    const p = lat * Math.PI / 180;
    const p0 = rot.phi * Math.PI / 180;
    const cosC = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    if (cosC < 0) return null; // behind sphere
    const x = CX + R * Math.cos(p) * Math.sin(l);
    const y = CY - R * (Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l));
    return [x, y, cosC];
  };

  // Interpolate a great-circle-ish path between two lat/lngs
  const interpolate = (a, b, n = 20) => {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
    return pts;
  };

  // Build visible segments of a route path on sphere (breaks at horizon)
  const buildRouteSegments = (waypoints) => {
    const dense = [];
    for (let i = 0; i < waypoints.length - 1; i++) {
      dense.push(...interpolate(waypoints[i], waypoints[i+1], 16));
    }
    const segments = [];
    let current = [];
    dense.forEach(([lng, lat]) => {
      const p = project(lng, lat);
      if (p) current.push(p);
      else {
        if (current.length > 1) segments.push(current);
        current = [];
      }
    });
    if (current.length > 1) segments.push(current);
    return segments.map(seg =>
      seg.map((p, i) => (i === 0 ? `M ${p[0].toFixed(1)} ${p[1].toFixed(1)}` : `L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)).join(' ')
    );
  };

  const buildContinent = (coords) => {
    const segments = [];
    let current = [];
    coords.forEach(([lng, lat]) => {
      const p = project(lng, lat);
      if (p) current.push(p);
      else {
        if (current.length > 2) segments.push(current);
        current = [];
      }
    });
    if (current.length > 2) segments.push(current);
    return segments.map(seg =>
      seg.map((p, i) => (i === 0 ? `M ${p[0].toFixed(1)} ${p[1].toFixed(1)}` : `L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)).join(' ') + ' Z'
    ).join(' ');
  };

  // Graticule (lat/lng grid lines)
  const graticulePaths = useMemo(() => {
    const paths = [];
    // meridians every 30°
    for (let lng = -180; lng < 180; lng += 30) {
      const pts = [];
      let seg = [];
      for (let lat = -80; lat <= 80; lat += 5) {
        const p = project(lng, lat);
        if (p) seg.push(p);
        else { if (seg.length>1) pts.push(seg); seg = []; }
      }
      if (seg.length>1) pts.push(seg);
      pts.forEach(s => paths.push(s.map((p,i)=> i===0?`M ${p[0].toFixed(1)} ${p[1].toFixed(1)}`:`L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')));
    }
    // parallels every 30°
    for (let lat = -60; lat <= 60; lat += 30) {
      if (lat === 0) continue;
      const pts = [];
      let seg = [];
      for (let lng = -180; lng <= 180; lng += 5) {
        const p = project(lng, lat);
        if (p) seg.push(p);
        else { if (seg.length>1) pts.push(seg); seg = []; }
      }
      if (seg.length>1) pts.push(seg);
      pts.forEach(s => paths.push(s.map((p,i)=> i===0?`M ${p[0].toFixed(1)} ${p[1].toFixed(1)}`:`L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')));
    }
    return paths;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rot]);

  // Drag to rotate
  const onMouseDown = (e) => {
    dragRef.current = { x: e.clientX, y: e.clientY, lambda: rot.lambda, phi: rot.phi };
  };
  const onMouseMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    setRot({ lambda: dragRef.current.lambda + dx * 0.4, phi: Math.max(-85, Math.min(85, dragRef.current.phi - dy * 0.4)) });
  };
  const onMouseUp = () => { dragRef.current = null; };

  const popupPos = focused ? project(focused.currentPosition.lng, focused.currentPosition.lat) : null;

  return (
    <div className="w-full h-full relative bg-[#0B1220] flex items-center justify-center overflow-hidden" style={{minHeight: 420}}
         onMouseMove={onMouseMove} onMouseUp={onMouseUp} onMouseLeave={onMouseUp}>
      {/* Starfield background */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 500 500" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="bg-vignette" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#0F1B33"/>
            <stop offset="100%" stopColor="#060B17"/>
          </radialGradient>
        </defs>
        <rect width="500" height="500" fill="url(#bg-vignette)"/>
        {Array.from({length: 60}).map((_, i) => {
          const x = (i * 83.17) % 500;
          const y = (i * 47.11) % 500;
          const r = (i % 7 === 0) ? 1.2 : 0.6;
          return <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity={0.3 + (i%5)*0.1}/>;
        })}
      </svg>

      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="relative w-full h-full cursor-grab active:cursor-grabbing" onMouseDown={onMouseDown}>
        <defs>
          <radialGradient id="globe-gradient" cx="40%" cy="35%">
            <stop offset="0%" stopColor="#1a2f55"/>
            <stop offset="70%" stopColor="#0e1a35"/>
            <stop offset="100%" stopColor="#050a18"/>
          </radialGradient>
          <radialGradient id="globe-atmosphere" cx="50%" cy="50%">
            <stop offset="85%" stopColor="#3b82f6" stopOpacity="0"/>
            <stop offset="95%" stopColor="#3b82f6" stopOpacity="0.15"/>
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="globe-highlight" cx="35%" cy="30%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.12"/>
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* Atmosphere glow */}
        <circle cx={CX} cy={CY} r={R+20} fill="url(#globe-atmosphere)"/>

        {/* Ocean sphere */}
        <circle cx={CX} cy={CY} r={R} fill="url(#globe-gradient)"/>

        {/* Graticule */}
        <g stroke="#1F3566" strokeWidth="0.4" fill="none" opacity="0.5">
          {graticulePaths.map((d, i) => <path key={i} d={d}/>)}
          <circle cx={CX} cy={CY} r={R} stroke="#2A4580" strokeWidth="0.6"/>
          {/* Equator */}
          {(() => {
            const pts = [];
            let seg = [];
            for (let lng = -180; lng <= 180; lng += 5) {
              const p = project(lng, 0);
              if (p) seg.push(p);
              else { if (seg.length>1) pts.push(seg); seg=[]; }
            }
            if (seg.length>1) pts.push(seg);
            return pts.map((s,i) => <path key={`eq-${i}`} d={s.map((p,j)=> j===0?`M ${p[0].toFixed(1)} ${p[1].toFixed(1)}`:`L ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')} stroke="#2A4580" strokeWidth="0.7"/>);
          })()}
        </g>

        {/* Continents */}
        <g fill="#2B4070" fillOpacity="0.85" stroke="#3B5590" strokeWidth="0.4">
          {CONTINENTS.map((c, i) => <path key={i} d={buildContinent(c)}/>)}
        </g>

        {/* Highlight */}
        <circle cx={CX} cy={CY} r={R} fill="url(#globe-highlight)" pointerEvents="none"/>

        {/* Routes */}
        {visibleRoutes.map(route => {
          const color = MODE_COLORS[route.mode] || '#6BD8CB';
          const isFocused = focusId === route.id;
          const segments = buildRouteSegments(route.waypoints);
          const dim = focusId && !isFocused ? 0.25 : 1;
          return (
            <g key={`route-${route.id}`} opacity={dim}>
              {segments.map((d, i) => (
                <path key={i} d={d} fill="none" stroke={color}
                  strokeWidth={isFocused ? 2.2 : 1.3}
                  strokeDasharray="5 4" strokeLinecap="round"
                  opacity={isFocused ? 1 : 0.75}/>
              ))}
            </g>
          );
        })}

        {/* O/D dots */}
        {visibleRoutes.map(route => {
          const color = MODE_COLORS[route.mode];
          const o = project(route.origin.lng, route.origin.lat);
          const d = project(route.destination.lng, route.destination.lat);
          const dim = focusId && focusId !== route.id ? 0.25 : 1;
          return (
            <g key={`od-${route.id}`} opacity={dim}>
              {o && <circle cx={o[0]} cy={o[1]} r="2.8" fill={color} fillOpacity="0.95"/>}
              {d && <circle cx={d[0]} cy={d[1]} r="2.8" fill={color} fillOpacity="0.95"/>}
            </g>
          );
        })}

        {/* Current markers */}
        {visibleRoutes.map(route => {
          const p = project(route.currentPosition.lng, route.currentPosition.lat);
          if (!p) return null;
          const color = MODE_COLORS[route.mode];
          const isFocused = focusId === route.id;
          return (
            <g key={`cur-${route.id}`} style={{cursor:'pointer'}} onClick={(e) => { e.stopPropagation(); onMarkerClick && onMarkerClick(route.id); }}>
              <circle cx={p[0]} cy={p[1]} r={isFocused ? 14 : 10} fill={color} fillOpacity="0.25"/>
              <circle cx={p[0]} cy={p[1]} r={isFocused ? 7 : 5} fill={color} stroke="#fff" strokeWidth="1.6"/>
              {isFocused && <circle cx={p[0]} cy={p[1]} r="11" fill="none" stroke={color} strokeWidth="1.2" opacity="0.6">
                <animate attributeName="r" from="7" to="20" dur="1.8s" repeatCount="indefinite"/>
                <animate attributeName="opacity" from="0.7" to="0" dur="1.8s" repeatCount="indefinite"/>
              </circle>}
            </g>
          );
        })}
      </svg>

      {/* Popup */}
      {focused && popupPos && (
        <div className="absolute pointer-events-none" style={{
          left: `${(popupPos[0]/SIZE)*100}%`,
          top: `${(popupPos[1]/SIZE)*100}%`,
          transform: 'translate(-50%, calc(-100% - 18px))'
        }}>
          <div className="bg-white rounded-lg shadow-xl border border-ink-100 px-3 py-2.5 min-w-[220px]">
            <div className="flex items-center gap-2 mb-1.5">
              <div className="w-5 h-5 rounded flex items-center justify-center" style={{background:MODE_COLORS[focused.mode]+'22', color:MODE_COLORS[focused.mode]}}>
                <Icon name={MODE_ICONS[focused.mode]} size={12} />
              </div>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded" style={{background:MODE_COLORS[focused.mode]+'22', color:MODE_COLORS[focused.mode]}}>{focused.status}</span>
            </div>
            <div className="font-mono text-sm font-bold text-ink-900">{focused.id}</div>
            <div className="text-[11px] text-ink-600 mt-0.5">{focused.origin.name} → {focused.destination.name}</div>
            <div className="text-[11px] text-ink-600 mt-0.5">{focused.customer}</div>
            <div className="mt-2 pt-2 border-t border-ink-100 flex justify-between items-center">
              <span className="text-[10px] text-ink-500 uppercase tracking-wider font-semibold">ETA</span>
              <span className="text-[11px] text-ink-900 font-bold">{focused.eta}</span>
            </div>
          </div>
          <div className="w-2 h-2 bg-white border-r border-b border-ink-100 mx-auto -mt-1 rotate-45"/>
        </div>
      )}

      <div className="absolute bottom-2 right-3 text-[9px] text-white/40 uppercase tracking-wider font-semibold pointer-events-none">
        Drag to rotate · Click marker to focus
      </div>
    </div>
  );
}

function ShipmentGlobeMap({ modeFilter, riskOnly, focusId, onMarkerClick }) {
  const containerRef = useRef(null);
  const mapRef       = useRef(null);
  const routesRef    = useRef([]);
  const popupRef     = useRef(null);
  const [fallback, setFallback] = useState(() => !hasWebGL() || typeof maplibregl === 'undefined');

  const visibleRoutes = useMemo(() => MAP_ROUTES.filter(r => {
    if (modeFilter !== 'all' && r.mode !== modeFilter) return false;
    if (riskOnly && r.status !== 'Delayed') return false;
    return true;
  }), [modeFilter, riskOnly]);

  // Initialize map once
  useEffect(() => {
    if (fallback) return;
    if (!containerRef.current || mapRef.current) return;
    let map;
    try {
    map = new maplibregl.Map({
      container: containerRef.current,
      style: {
        version: 8,
        sources: {
          'carto-tiles': {
            type: 'raster',
            tiles: [
              'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
              'https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
              'https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png',
            ],
            tileSize: 256, attribution: '© OpenStreetMap contributors, © CARTO',
          },
        },
        layers: [
          { id:'carto-background', type:'raster', source:'carto-tiles', minzoom:0, maxzoom:22 },
        ],
        sky: {
          'sky-color': '#0a1530',
          'sky-horizon-blend': 0.6,
          'horizon-color': '#1e3a8a',
          'horizon-fog-blend': 0.5,
          'fog-color': '#050a18',
          'fog-ground-blend': 0.2,
        },
        projection: { type:'globe' },
      },
      center: [30, 20], zoom: 1.6, attributionControl: false,
    });
    mapRef.current = map;

    map.on('error', (e) => {
      console.warn('[map] error', e && e.error && e.error.message);
    });

    map.on('load', () => {
      try { map.setProjection({ type:'globe' }); } catch(e){}
      drawRoutes();
    });
    } catch (e) {
      console.warn('[map] init failed, falling back to SVG', e && e.message);
      setFallback(true);
      return;
    }

    return () => { if (mapRef.current) { try { mapRef.current.remove(); } catch(_){} mapRef.current = null; } };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fallback]);

  const drawRoutes = () => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;

    // Remove previous layers first, then sources (layers can reference a shared source).
    routesRef.current.forEach(ids => {
      ids.layers.forEach(id => { if (map.getLayer(id)) map.removeLayer(id); });
    });
    routesRef.current.forEach(ids => {
      ids.sources.forEach(id => { if (map.getSource(id)) map.removeSource(id); });
    });
    routesRef.current = [];

    visibleRoutes.forEach(route => {
      const color = MODE_COLORS[route.mode] || '#6BD8CB';
      // continuous coords for antimeridian
      const coords = [[...route.waypoints[0]]];
      for (let i = 1; i < route.waypoints.length; i++) {
        const prev = coords[i-1];
        let [lng, lat] = route.waypoints[i];
        while (lng - prev[0] > 180) lng -= 360;
        while (lng - prev[0] < -180) lng += 360;
        coords.push([lng, lat]);
      }

      const lineId = `route-line-${route.id}`;
      map.addSource(lineId, { type:'geojson', data:{ type:'Feature', geometry:{ type:'LineString', coordinates:coords }, properties:{} }});
      map.addLayer({ id:lineId, type:'line', source:lineId,
        layout:{ 'line-join':'round', 'line-cap':'round' },
        paint:{ 'line-color':color, 'line-width':2.5, 'line-opacity':0.75, 'line-dasharray':[8,6] } });

      const originId = `origin-${route.id}`;
      map.addSource(originId, { type:'geojson', data:{ type:'Feature', geometry:{ type:'Point', coordinates:[route.origin.lng, route.origin.lat] }, properties:{} }});
      map.addLayer({ id:originId, type:'circle', source:originId,
        paint:{ 'circle-radius':5, 'circle-color':color, 'circle-opacity':0.9 } });

      const destId = `dest-${route.id}`;
      map.addSource(destId, { type:'geojson', data:{ type:'Feature', geometry:{ type:'Point', coordinates:[route.destination.lng, route.destination.lat] }, properties:{} }});
      map.addLayer({ id:destId, type:'circle', source:destId,
        paint:{ 'circle-radius':5, 'circle-color':color, 'circle-opacity':0.9 } });

      // Current position as circle + inner fill (icon fallback since loading images is complex)
      const curId  = `cur-${route.id}`;
      const curGlow = `curg-${route.id}`;
      map.addSource(curId, { type:'geojson', data:{ type:'Feature', geometry:{ type:'Point', coordinates:[route.currentPosition.lng, route.currentPosition.lat] }, properties:{ id:route.id } }});
      map.addLayer({ id:curGlow, type:'circle', source:curId,
        paint:{ 'circle-radius':14, 'circle-color':color, 'circle-opacity':0.25 } });
      map.addLayer({ id:curId, type:'circle', source:curId,
        paint:{ 'circle-radius':7, 'circle-color':color, 'circle-opacity':1, 'circle-stroke-width':2, 'circle-stroke-color':'#ffffff' } });

      // Click → callback + popup
      const handleClick = () => {
        const html = `
          <div style="padding:10px 12px;font-family:'Plus Jakarta Sans',sans-serif;">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:4px;background:${color}22;color:${color};font-family:'Material Symbols Outlined';font-size:14px;line-height:1;">${MODE_ICONS[route.mode]}</span>
              <span style="font-size:11px;font-weight:600;padding:2px 8px;border-radius:6px;background:${color}22;color:${color};">${route.status}</span>
            </div>
            <div style="font-family:monospace;font-size:13px;font-weight:700;color:#0B1220;">${route.id}</div>
            <div style="font-size:11px;color:#475675;margin-top:2px;">${route.origin.name} → ${route.destination.name}</div>
            <div style="font-size:11px;color:#475675;margin-top:2px;">${route.customer}</div>
            <div style="margin-top:8px;padding-top:8px;border-top:1px solid #E6EAF1;display:flex;justify-content:space-between;font-size:11px;">
              <span style="color:#6B7A99;text-transform:uppercase;letter-spacing:0.05em;font-weight:600;">ETA</span>
              <span style="color:#0B1220;font-weight:700;">${route.eta}</span>
            </div>
          </div>`;
        if (popupRef.current) { try { popupRef.current.remove(); } catch(_){} popupRef.current = null; }
        popupRef.current = new maplibregl.Popup({ maxWidth:'260px', offset:18, closeOnClick:false })
          .setLngLat([route.currentPosition.lng, route.currentPosition.lat])
          .setHTML(html).addTo(map);
        if (onMarkerClick) onMarkerClick(route.id);
      };
      map.on('click', curId, handleClick);
      map.on('mouseenter', curId, () => { map.getCanvas().style.cursor = 'pointer'; });
      map.on('mouseleave', curId, () => { map.getCanvas().style.cursor = ''; });

      routesRef.current.push({
        layers:  [lineId, originId, destId, curGlow, curId],
        sources: [lineId, originId, destId, curId],
      });
    });
  };

  // Redraw when filters change — also close popup
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (popupRef.current) { try { popupRef.current.remove(); } catch(_){} popupRef.current = null; }
    if (map.isStyleLoaded()) drawRoutes();
    else map.once('load', drawRoutes);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleRoutes]);

  // Fly to focused shipment — close any previous popup first
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    // Always clear any existing popup when focus changes
    if (popupRef.current) { try { popupRef.current.remove(); } catch(_){} popupRef.current = null; }
    if (!focusId) return;
    const route = MAP_ROUTES.find(r => r.id === focusId);
    if (!route) return;
    const fly = () => {
      map.flyTo({
        center: [route.currentPosition.lng, route.currentPosition.lat],
        zoom: 3.2, speed: 1.4, curve: 1.4, essential: true,
      });
      // Show popup
      const color = MODE_COLORS[route.mode];
      const html = `
        <div style="padding:10px 12px;font-family:'Plus Jakarta Sans',sans-serif;">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:4px;background:${color}22;color:${color};font-family:'Material Symbols Outlined';font-size:14px;line-height:1;">${MODE_ICONS[route.mode]}</span>
            <span style="font-size:11px;font-weight:600;padding:2px 8px;border-radius:6px;background:${color}22;color:${color};">${route.status}</span>
          </div>
          <div style="font-family:monospace;font-size:13px;font-weight:700;color:#0B1220;">${route.id}</div>
          <div style="font-size:11px;color:#475675;margin-top:2px;">${route.origin.name} → ${route.destination.name}</div>
          <div style="font-size:11px;color:#475675;margin-top:2px;">${route.customer}</div>
          <div style="margin-top:8px;padding-top:8px;border-top:1px solid #E6EAF1;display:flex;justify-content:space-between;font-size:11px;">
            <span style="color:#6B7A99;text-transform:uppercase;letter-spacing:0.05em;font-weight:600;">ETA</span>
            <span style="color:#0B1220;font-weight:700;">${route.eta}</span>
          </div>
        </div>`;
      if (popupRef.current) { try { popupRef.current.remove(); } catch(_){} popupRef.current = null; }
      popupRef.current = new maplibregl.Popup({ maxWidth:'260px', offset:18, closeOnClick:false })
        .setLngLat([route.currentPosition.lng, route.currentPosition.lat])
        .setHTML(html).addTo(map);
    };
    if (map.isStyleLoaded()) fly();
    else map.once('load', fly);
  }, [focusId]);

  if (fallback) {
    return <ShipmentSVGMap modeFilter={modeFilter} riskOnly={riskOnly} focusId={focusId} onMarkerClick={onMarkerClick} />;
  }

  return <div ref={containerRef} className="w-full h-full" />;
}

function DashboardMap({ focusId, setFocusId }) {
  const [modeFilter, setModeFilter] = useState('all');
  const [riskOnly, setRiskOnly]     = useState(false);
  const visible = MAP_ROUTES.filter(r => (modeFilter==='all'||r.mode===modeFilter) && (!riskOnly || r.status==='Delayed'));

  return (
    <Card padded={false} className="overflow-hidden h-full flex flex-col">
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Icon name="public" size={18} className="text-teal" />
          <h2 className="text-base font-semibold text-ink-900">Live shipments map</h2>
          <Badge tone="pos" size="xs" className="ml-1"><span className="w-1.5 h-1.5 rounded-full bg-pos animate-pulse" /> {visible.length} active</Badge>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-lg">
            {[
              ['all',   'All',   'public'],
              ['ocean', 'Ocean', 'directions_boat'],
              ['air',   'Air',   'flight'],
              ['road',  'Road',  'local_shipping'],
            ].map(([v,l,ic]) => (
              <button key={v} onClick={() => setModeFilter(v)}
                className={cx('px-2.5 h-7 rounded-md text-xs font-medium transition-colors inline-flex items-center gap-1', modeFilter===v ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                <Icon name={ic} size={14} />
                {l}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-xs text-ink-700 cursor-pointer select-none">
            <Checkbox checked={riskOnly} onChange={setRiskOnly} />
            At risk only
          </label>
        </div>
      </div>
      <div className="flex-1 relative bg-ink-900" style={{minHeight: 420}}>
        <ShipmentGlobeMap modeFilter={modeFilter} riskOnly={riskOnly} focusId={focusId} onMarkerClick={setFocusId} />
      </div>
    </Card>
  );
}

function ArrivalsSchedule({ focusId, setFocusId }) {
  const arriving = MAP_ROUTES.slice(0, 6);
  return (
    <Card padded={false} className="h-full flex flex-col">
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="event" size={18} className="text-ink-500" />
          <h2 className="text-base font-semibold text-ink-900">Next arrivals</h2>
        </div>
        <button className="text-xs font-medium text-ink-500 hover:text-ink-800">This week</button>
      </div>
      <div className="flex-1 overflow-y-auto scroll-thin divide-y divide-ink-100">
        {arriving.map(s => {
          const etaDate = new Date(s.eta);
          const today = new Date('2026-04-17');
          const days = Math.round((etaDate - today) / 86400000);
          const isFocused = focusId === s.id;
          const modeColor = MODE_COLORS[s.mode];
          return (
            <button
              key={s.id}
              onClick={() => setFocusId(isFocused ? null : s.id)}
              className={cx('w-full px-4 py-3 transition-colors flex items-center gap-3 text-left',
                isFocused ? 'bg-teal-50/60 border-l-2 border-teal' : 'hover:bg-ink-25 border-l-2 border-transparent')}
            >
              <div className="text-center flex-shrink-0 w-12">
                <div className="text-2xs uppercase font-semibold text-ink-500">{etaDate.toLocaleString('en',{month:'short'})}</div>
                <div className="text-xl font-bold text-ink-900 tabular leading-none">{etaDate.getDate()}</div>
                <div className="text-2xs text-ink-400 mt-0.5">{days<=0?'today':days+'d'}</div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-xs font-semibold text-ink-800">{s.id}</span>
                  <span className="text-2xs px-1.5 py-0.5 rounded font-semibold" style={{ background: modeColor+'22', color: modeColor }}>
                    {s.status}
                  </span>
                </div>
                <div className="text-xs text-ink-600 truncate flex items-center gap-1">
                  {s.origin.name} <Icon name="arrow_forward" size={12} className="text-ink-400" /> {s.destination.name}
                </div>
                <div className="text-2xs text-ink-400 mt-0.5 truncate">{s.customer}</div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{background: modeColor+'14', color: modeColor}}>
                  <Icon name={MODE_ICONS[s.mode] || 'local_shipping'} size={14} />
                </div>
                <Icon name={isFocused ? 'my_location' : 'arrow_forward'} size={14} className={isFocused ? 'text-teal' : 'text-ink-400'} />
              </div>
            </button>
          );
        })}
      </div>
      <div className="px-4 py-2.5 border-t border-ink-100 text-2xs text-ink-500 flex items-center justify-between">
        <span>Click a shipment to zoom the map</span>
        {focusId && <button className="text-teal font-semibold hover:text-teal/80" onClick={() => setFocusId(null)}>Reset view</button>}
      </div>
    </Card>
  );
}

function ActionItem({ a, onResolve }) {
  const sevMap = {
    high:   { bg:'bg-neg-50',  text:'text-neg',  ring:'ring-neg/20',  icon:'priority_high' },
    medium: { bg:'bg-warn-50', text:'text-warn', ring:'ring-warn/20', icon:'warning_amber' },
    low:    { bg:'bg-ink-100', text:'text-ink-600', ring:'ring-ink-200', icon:'info' },
  };
  const s = sevMap[a.sev];
  const kindIcon = { customs:'gavel', docs:'description', delay:'schedule', pricing:'payments', assign:'person_add', invoice:'receipt_long' }[a.kind] || 'info';

  return (
    <div className="group px-4 py-3 hover:bg-ink-25 transition-colors border-b border-ink-100 last:border-b-0 flex items-start gap-3">
      <div className={cx('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ring-1 ring-inset', s.bg, s.text, s.ring)}>
        <Icon name={kindIcon} size={16} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold text-ink-900 truncate">{a.title}</span>
          <span className="text-2xs text-ink-400 whitespace-nowrap">· {a.age}</span>
        </div>
        <div className="text-xs text-ink-500 leading-snug">{a.detail}</div>
        <div className="flex items-center gap-3 mt-1.5 text-2xs">
          <span className="font-mono text-ink-600">{a.shipment}</span>
          <span className="text-ink-400">Owner: <span className="text-ink-700 font-medium">{a.owner}</span></span>
        </div>
      </div>
      <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <Button size="sm" variant="secondary" onClick={() => onResolve(a.id)}>Resolve</Button>
        <Button size="sm" variant="ghost" icon="more_horiz" />
      </div>
    </div>
  );
}

function ActionInbox() {
  const [filter, setFilter] = useState('all');
  const [resolved, setResolved] = useState(new Set());
  const actions = window.TMS_DATA.ACTIONS.filter(a => !resolved.has(a.id));
  const filtered = filter === 'all' ? actions : actions.filter(a => a.sev === filter);
  const counts = {
    all: actions.length,
    high: actions.filter(a=>a.sev==='high').length,
    medium: actions.filter(a=>a.sev==='medium').length,
    low: actions.filter(a=>a.sev==='low').length,
  };

  return (
    <Card padded={false} className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="inbox" size={18} className="text-teal" />
          <h2 className="text-base font-semibold text-ink-900">Action inbox</h2>
          <Badge tone="neg" size="xs">{counts.high} urgent</Badge>
        </div>
        <div className="flex items-center gap-1">
          <IconButton icon="filter_list" size="sm" />
          <IconButton icon="refresh" size="sm" />
        </div>
      </div>
      <div className="px-3 pt-2 border-b border-ink-100">
        <Tabs value={filter} onChange={setFilter} items={[
          { value:'all',    label:'All',       count:counts.all },
          { value:'high',   label:'Urgent',    count:counts.high },
          { value:'medium', label:'Important', count:counts.medium },
          { value:'low',    label:'Later',     count:counts.low },
        ]} />
      </div>
      <div className="flex-1 overflow-y-auto scroll-thin">
        {filtered.length === 0 ? (
          <div className="p-10 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-pos-50 text-pos flex items-center justify-center mb-3">
              <Icon name="check_circle" size={28} />
            </div>
            <div className="text-sm font-semibold text-ink-900">Inbox zero.</div>
            <div className="text-xs text-ink-500 mt-1">No pending actions at this level.</div>
          </div>
        ) : filtered.map(a => <ActionItem key={a.id} a={a} onResolve={(id) => setResolved(new Set([...resolved, id]))} />)}
      </div>
      <div className="px-4 py-2.5 border-t border-ink-100 text-2xs text-ink-500 flex items-center justify-between">
        <span>Showing {filtered.length} of {actions.length}</span>
        <button className="text-teal font-semibold hover:text-teal/80">View all →</button>
      </div>
    </Card>
  );
}

function ActivityFeed() {
  const items = window.TMS_DATA.ACTIVITY;
  const iconByTag = { event:'bolt', note:'edit_note', rate:'payments', booking:'add_box', quote:'request_quote', invoice:'receipt_long' };
  const colorByTag = { event:'#0D9488', note:'#1D4ED8', rate:'#B45309', booking:'#059669', quote:'#6B7A99', invoice:'#6B7A99' };
  return (
    <Card padded={false} className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="history" size={18} className="text-ink-500" />
          <h2 className="text-base font-semibold text-ink-900">Recent activity</h2>
        </div>
        <button className="text-xs font-medium text-ink-500 hover:text-ink-800">View all</button>
      </div>
      <div className="flex-1 overflow-y-auto scroll-thin px-2 py-2">
        {items.map((a, i) => (
          <div key={i} className="px-3 py-2.5 hover:bg-ink-25 rounded-lg transition-colors flex items-start gap-3">
            <div className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5" style={{background: colorByTag[a.tag]+'14', color: colorByTag[a.tag]}}>
              <Icon name={iconByTag[a.tag]} size={14} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-ink-800 leading-snug">{a.msg}</div>
              <div className="flex items-center gap-2 mt-0.5 text-2xs text-ink-400">
                <span className="font-medium text-ink-600">{a.who}</span>
                <span>·</span><span>{a.t}</span><span>·</span>
                <span className="font-mono text-ink-500">{a.ref}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function DashboardModern({ onNavigate }) {
  const [focusId, setFocusId] = useState(null);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-4 gap-4">
        {KPI_DATA.map(k => <KPIBlock key={k.key} k={k} />)}
      </div>
      <div className="grid grid-cols-3 gap-4" style={{height: 520}}>
        <div className="col-span-2"><DashboardMap focusId={focusId} setFocusId={setFocusId} /></div>
        <div><ArrivalsSchedule focusId={focusId} setFocusId={setFocusId} /></div>
      </div>
      <div className="grid grid-cols-3 gap-4" style={{minHeight: 480}}>
        <div className="col-span-2"><ActionInbox /></div>
        <div><ActivityFeed /></div>
      </div>
    </div>
  );
}

function DashboardClassic() {
  const actions = window.TMS_DATA.ACTIONS;
  const shipments = window.TMS_DATA.SHIPMENTS.slice(0, 6);
  return (
    <div className="space-y-4">
      {/* Classic KPI row */}
      <div className="grid grid-cols-4 gap-3">
        {KPI_DATA.map(k => (
          <Card key={k.key} className="!p-4">
            <div className="text-2xs uppercase text-ink-500 font-semibold tracking-wider mb-1">{k.label}</div>
            <div className="text-2xl font-bold text-ink-900 tabular">{k.prefix}{k.value.toLocaleString()}{k.unit}</div>
            <div className={cx('text-xs font-medium mt-1 flex items-center gap-1', k.delta >= 0 ? 'text-pos' : 'text-neg')}>
              <Icon name={k.delta >= 0 ? 'arrow_upward' : 'arrow_downward'} size={12}/>
              {(k.delta >= 0 ? '+' : '')}{k.delta}% {k.since}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Pending actions */}
        <Card padded={false}>
          <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink-900">Pending actions</h2>
            <Badge tone="neg" size="xs">{actions.length}</Badge>
          </div>
          <div className="divide-y divide-ink-100">
            {actions.slice(0, 5).map(a => (
              <div key={a.id} className="px-4 py-3 flex items-start gap-3 hover:bg-ink-25">
                <div className={cx('w-2 h-2 rounded-full mt-1.5 flex-shrink-0', a.sev==='high'?'bg-neg':a.sev==='medium'?'bg-warn':'bg-ink-400')}/>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-ink-800">{a.title}</div>
                  <div className="text-xs text-ink-500">{a.shipment} · {a.age}</div>
                </div>
                <Button size="sm" variant="ghost">Resolve</Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent shipments */}
        <Card padded={false}>
          <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink-900">Recent shipments</h2>
            <button className="text-xs text-teal font-medium">View all</button>
          </div>
          <table className="w-full text-xs">
            <thead><tr className="bg-ink-25 border-b border-ink-100">
              {['ID','Customer','Mode','Route','ETA','Status'].map(h => (
                <th key={h} className="px-3 py-2 text-left text-2xs font-semibold text-ink-500 uppercase">{h}</th>
              ))}
            </tr></thead>
            <tbody className="divide-y divide-ink-100">
              {shipments.map(s => (
                <tr key={s.id} className="hover:bg-ink-25/50 cursor-pointer">
                  <td className="px-3 py-2 font-mono text-ink-800">{s.id}</td>
                  <td className="px-3 py-2 text-ink-700 truncate max-w-[100px]">{s.customer}</td>
                  <td className="px-3 py-2"><ModeChip mode={s.mode} /></td>
                  <td className="px-3 py-2 text-ink-600">{s.origin.city} → {s.destination.city}</td>
                  <td className="px-3 py-2 tabular text-ink-600">{new Date(s.eta).toLocaleDateString('en',{month:'short',day:'numeric'})}</td>
                  <td className="px-3 py-2"><StatusPill status={s.status} size="xs"/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}

function DashboardPage({ onNavigate }) {
  return (
    <TwoVariantPage
      classicDesc="Standard ops overview: KPI cards, pending action list, recent shipments table."
      modernDesc="Action Inbox first, globe map with live positions, agentic issue detection, sparkline KPIs. Biggest problems visible immediately."
      ClassicView={DashboardClassic}
      ModernView={() => <DashboardModern onNavigate={onNavigate} />}
    />
  );
}

Object.assign(window, { DashboardPage });
