// Shared mock data for the redesigned TMS prototype.

const SHIPMENTS = [
  { id:'SHP-092241', ref:'BL-88241-RTM', customer:'Fresh Market SA', shipper:'Maersk Line', mode:'Ocean', type:'FCL 40HC', status:'In Transit', origin:{city:'Shanghai', code:'CNSHA'}, destination:{city:'Rotterdam', code:'NLRTM'}, etd:'2026-04-02', eta:'2026-04-24', progress:0.62, risk:'none',  docs:{ok:6,pending:0}, value:48200, co2:2140 },
  { id:'SHP-092318', ref:'BL-88299-NYC', customer:'Pacific Foods', shipper:'Hapag-Lloyd', mode:'Ocean', type:'FCL 20DV', status:'Customs Hold', origin:{city:'Hamburg', code:'DEHAM'}, destination:{city:'New York', code:'USNYC'}, etd:'2026-03-28', eta:'2026-04-17', progress:0.88, risk:'high',   docs:{ok:4,pending:2}, value:31800, co2:1620 },
  { id:'SHP-092402', ref:'AWB-724-LAX', customer:'Northwind Traders', shipper:'SQ Cargo', mode:'Air', type:'GCR', status:'In Transit', origin:{city:'Singapore', code:'SGSIN'}, destination:{city:'Los Angeles', code:'USLAX'}, etd:'2026-04-15', eta:'2026-04-19', progress:0.41, risk:'medium', docs:{ok:5,pending:1}, value:91500, co2:4830 },
  { id:'SHP-092415', ref:'CMR-441-MAD', customer:'Iberia Gourmet', shipper:'DB Schenker', mode:'Road', type:'FTL', status:'Pending Pickup', origin:{city:'Barcelona', code:'ESPMI'}, destination:{city:'Madrid', code:'ESPMD'}, etd:'2026-04-18', eta:'2026-04-19', progress:0, risk:'none', docs:{ok:3,pending:0}, value:6800, co2:180 },
  { id:'SHP-092440', ref:'BL-88442-SAN', customer:'Andes Exports', shipper:'CMA CGM', mode:'Ocean', type:'FCL 40HC', status:'In Transit', origin:{city:'Busan', code:'KRPUS'}, destination:{city:'Santos', code:'BRSNT'}, etd:'2026-03-20', eta:'2026-05-02', progress:0.32, risk:'none', docs:{ok:6,pending:0}, value:58400, co2:3120 },
  { id:'SHP-092461', ref:'AWB-822-CDG', customer:'Bistro Paris', shipper:'Air France Cargo', mode:'Air', type:'PER (perishables)', status:'Delivered', origin:{city:'Mexico City', code:'MXMEX'}, destination:{city:'Paris CDG', code:'FRPAR'}, etd:'2026-04-10', eta:'2026-04-12', progress:1.0, risk:'none', docs:{ok:7,pending:0}, value:22100, co2:2410 },
  { id:'SHP-092488', ref:'BL-88510-ROT', customer:'Fresh Market SA', shipper:'ONE Line', mode:'Ocean', type:'FCL 40HC', status:'At Origin', origin:{city:'Ningbo', code:'CNNGB'}, destination:{city:'Rotterdam', code:'NLRTM'}, etd:'2026-04-22', eta:'2026-05-16', progress:0.05, risk:'none', docs:{ok:4,pending:2}, value:42700, co2:2080 },
  { id:'SHP-092502', ref:'AWB-911-DXB', customer:'Gulf Imports', shipper:'Emirates SkyCargo', mode:'Air', type:'GCR', status:'Missing Docs', origin:{city:'Mumbai', code:'INMAA'}, destination:{city:'Dubai', code:'AEDXB'}, etd:'2026-04-19', eta:'2026-04-20', progress:0, risk:'high', docs:{ok:2,pending:3}, value:18400, co2:910 },
  { id:'SHP-092517', ref:'BL-88601-FXT', customer:'British Fresh', shipper:'Hapag-Lloyd', mode:'Ocean', type:'FCL 20DV', status:'In Transit', origin:{city:'Shanghai', code:'CNSHA'}, destination:{city:'Felixstowe', code:'GBFXT'}, etd:'2026-04-04', eta:'2026-04-30', progress:0.55, risk:'medium', docs:{ok:5,pending:1}, value:36900, co2:1980 },
  { id:'SHP-092528', ref:'CMR-502-BER', customer:'EuroCold Chain', shipper:'DHL Freight', mode:'Road', type:'LTL Reefer', status:'Delivered', origin:{city:'Rotterdam', code:'NLRTM'}, destination:{city:'Berlin', code:'DEBER'}, etd:'2026-04-14', eta:'2026-04-16', progress:1.0, risk:'none', docs:{ok:4,pending:0}, value:9200, co2:220 },
  { id:'SHP-092541', ref:'BL-88688-NYC', customer:'Atlantic Traders', shipper:'MSC', mode:'Ocean', type:'FCL 40HC', status:'ETA Delayed', origin:{city:'Antwerp', code:'BEANR'}, destination:{city:'New York', code:'USNYC'}, etd:'2026-04-01', eta:'2026-04-22', progress:0.72, risk:'medium', docs:{ok:6,pending:0}, value:41200, co2:2010 },
  { id:'SHP-092559', ref:'AWB-1032-HKG', customer:'Asia Tech Ltd', shipper:'Cathay Cargo', mode:'Air', type:'GCR', status:'In Transit', origin:{city:'Frankfurt', code:'DEFRA'}, destination:{city:'Hong Kong', code:'HKHKG'}, etd:'2026-04-16', eta:'2026-04-18', progress:0.70, risk:'none', docs:{ok:5,pending:0}, value:64300, co2:3540 },
  { id:'SHP-092572', ref:'BL-88712-SYD', customer:'Aussie Imports', shipper:'ANL', mode:'Ocean', type:'FCL 40HC', status:'In Transit', origin:{city:'Singapore', code:'SGSIN'}, destination:{city:'Sydney', code:'AUSYD'}, etd:'2026-04-05', eta:'2026-04-21', progress:0.78, risk:'none', docs:{ok:6,pending:0}, value:27800, co2:1410 },
  { id:'SHP-092590', ref:'CMR-544-LYO', customer:'Bistro Paris', shipper:'XPO Logistics', mode:'Road', type:'FTL', status:'In Transit', origin:{city:'Marseille', code:'FRMRS'}, destination:{city:'Lyon', code:'FRLYS'}, etd:'2026-04-17', eta:'2026-04-17', progress:0.50, risk:'none', docs:{ok:3,pending:0}, value:4400, co2:95 },
  { id:'SHP-092611', ref:'BL-88801-VAL', customer:'Iberia Gourmet', shipper:'ZIM', mode:'Ocean', type:'FCL 20RF', status:'Pending Pickup', origin:{city:'Haifa', code:'ILHFA'}, destination:{city:'Valencia', code:'ESVLC'}, etd:'2026-04-20', eta:'2026-05-03', progress:0, risk:'none', docs:{ok:4,pending:1}, value:19800, co2:920 },
];

const STATUS_META = {
  'In Transit':     { tone:'info', dot:'#1D4ED8' },
  'Delivered':      { tone:'pos',  dot:'#059669' },
  'Pending Pickup': { tone:'ink',  dot:'#6B7A99' },
  'At Origin':      { tone:'ink',  dot:'#6B7A99' },
  'Customs Hold':   { tone:'neg',  dot:'#B91C1C' },
  'Missing Docs':   { tone:'neg',  dot:'#B91C1C' },
  'ETA Delayed':    { tone:'warn', dot:'#B45309' },
};

const MODE_META = {
  Ocean: { icon:'directions_boat', color:'#0D9488' },
  Air:   { icon:'flight',          color:'#1D4ED8' },
  Road:  { icon:'local_shipping',  color:'#6B7A99' },
  Rail:  { icon:'train',           color:'#B45309' },
};

const ACTIONS = [
  { id:'a1', kind:'customs',  sev:'high',   title:'Customs hold at NYC',        shipment:'SHP-092318', detail:'Additional commercial invoice required for clearance. Broker notified at 14:22.', age:'3h', owner:'A. Ruiz' },
  { id:'a2', kind:'docs',     sev:'high',   title:'Missing Bill of Lading',     shipment:'SHP-092502', detail:'BOL + Cert of Origin pending upload before 18:00 cutoff today.', age:'5h', owner:'—' },
  { id:'a3', kind:'delay',    sev:'medium', title:'ETA slipping 2 days',        shipment:'SHP-092541', detail:'Vessel Atlantic Breeze reporting weather delay. Notify customer?', age:'2h', owner:'M. Chen' },
  { id:'a4', kind:'docs',     sev:'medium', title:'POD not received',           shipment:'SHP-092528', detail:'Delivery signed 2d ago — POD still pending from carrier.', age:'2d', owner:'—' },
  { id:'a5', kind:'pricing',  sev:'medium', title:'Rate card expires in 48h',   shipment:'Trans-Pacific lane', detail:'Oceanic Blue Lines contract needs renewal for new bookings.', age:'1d', owner:'J. Doe' },
  { id:'a6', kind:'assign',   sev:'low',    title:'Driver unassigned',          shipment:'SHP-092611', detail:'Pickup scheduled for tomorrow 09:00 at Haifa port.', age:'4h', owner:'—' },
  { id:'a7', kind:'invoice',  sev:'low',    title:'Invoice 30d overdue',        shipment:'Atlantic Traders', detail:'INV-8812 for $12,400 unpaid since Mar 18.', age:'30d', owner:'Finance' },
];

const ACTIVITY = [
  { t:'14:42', who:'System',   msg:'SHP-092241 departed Shanghai', tag:'event', ref:'SHP-092241' },
  { t:'14:30', who:'A. Ruiz',  msg:'Replied to customs query on SHP-092318', tag:'note', ref:'SHP-092318' },
  { t:'14:12', who:'System',   msg:'Rate card updated: Oceanic Blue Lines (+$140/TEU)', tag:'rate', ref:'Rate Cards' },
  { t:'13:55', who:'System',   msg:'Tracking ping — SHP-092402 crossed ETD checkpoint', tag:'event', ref:'SHP-092402' },
  { t:'13:21', who:'M. Chen',  msg:'Booked SHP-092572 with ANL at $3,420', tag:'booking', ref:'SHP-092572' },
  { t:'12:04', who:'System',   msg:'SHP-092461 delivered — POD attached', tag:'event', ref:'SHP-092461' },
  { t:'11:48', who:'J. Doe',   msg:'Requested quote for Valencia → Mumbai', tag:'quote', ref:'—' },
  { t:'10:30', who:'System',   msg:'3 invoices sent to Fresh Market SA', tag:'invoice', ref:'Finance' },
];

// Routes for the redesigned search page
const PORTS = [
  { code:'SGSIN', city:'Singapore',    country:'Singapore' },
  { code:'CNSHA', city:'Shanghai',     country:'China' },
  { code:'CNNGB', city:'Ningbo',       country:'China' },
  { code:'KRPUS', city:'Busan',        country:'South Korea' },
  { code:'JPTYO', city:'Tokyo',        country:'Japan' },
  { code:'NLRTM', city:'Rotterdam',    country:'Netherlands' },
  { code:'DEHAM', city:'Hamburg',      country:'Germany' },
  { code:'GBFXT', city:'Felixstowe',   country:'United Kingdom' },
  { code:'FRPAR', city:'Paris CDG',    country:'France' },
  { code:'USNYC', city:'New York',     country:'United States' },
  { code:'USLAX', city:'Los Angeles',  country:'United States' },
  { code:'AEDXB', city:'Dubai',        country:'UAE' },
  { code:'INMAA', city:'Mumbai',       country:'India' },
  { code:'BRSNT', city:'Santos',       country:'Brazil' },
  { code:'ESPMI', city:'Barcelona',    country:'Spain' },
];

const ROUTES = [
  {
    id:'r1',
    legs:[
      { mode:'Road',  from:'Warehouse', to:'SGSIN', days:0.5 },
      { mode:'Ocean', from:'SGSIN',     to:'NLRTM', days:22, carrier:'Maersk Line', vessel:'Ever Apex' },
      { mode:'Road',  from:'NLRTM',     to:'Final',  days:0.5 },
    ],
    transitDays:23, legCount:3, carriers:['Maersk Line','DHL'], price:3850, currency:'USD', co2:2140,
    reliability:92, transshipments:1, cutoff:'2026-04-21',
    badges:['Cheapest','Low CO₂'],
    breakdown:[
      { label:'Ocean freight',       amount:2600 },
      { label:'Origin trucking',     amount:420  },
      { label:'Destination trucking',amount:520  },
      { label:'Port fees',           amount:260  },
      { label:'Documentation',       amount:50   },
    ],
  },
  {
    id:'r2',
    legs:[
      { mode:'Road', from:'Warehouse', to:'SGSIN', days:0.3 },
      { mode:'Air',  from:'SGSIN',     to:'NLRTM', days:1.5, carrier:'SQ Cargo' },
      { mode:'Road', from:'NLRTM',     to:'Final',  days:0.3 },
    ],
    transitDays:3, legCount:3, carriers:['SQ Cargo','DHL'], price:8950, currency:'USD', co2:4830,
    reliability:96, transshipments:0, cutoff:'2026-04-18',
    badges:['Fastest'],
    breakdown:[
      { label:'Air freight',         amount:6800 },
      { label:'Origin handling',     amount:600  },
      { label:'Destination handling',amount:850  },
      { label:'Security surcharge',  amount:400  },
      { label:'Documentation',       amount:300  },
    ],
  },
  {
    id:'r3',
    legs:[
      { mode:'Ocean', from:'SGSIN', to:'NLRTM', days:24, carrier:'CMA CGM', vessel:'CMA Rossini' },
    ],
    transitDays:24, legCount:1, carriers:['CMA CGM'], price:3600, currency:'USD', co2:2080,
    reliability:88, transshipments:0, cutoff:'2026-04-23',
    badges:['Most Direct'],
    breakdown:[
      { label:'Ocean freight',  amount:2800 },
      { label:'Port fees',      amount:520  },
      { label:'Fuel surcharge', amount:230  },
      { label:'Documentation',  amount:50   },
    ],
  },
  {
    id:'r4',
    legs:[
      { mode:'Rail',  from:'Warehouse', to:'DEHAM', days:12 },
      { mode:'Ocean', from:'DEHAM',     to:'NLRTM', days:2, carrier:'Hapag-Lloyd' },
      { mode:'Road',  from:'NLRTM',     to:'Final',  days:0.5 },
    ],
    transitDays:14, legCount:3, carriers:['DB Cargo','Hapag-Lloyd'], price:4280, currency:'USD', co2:1420,
    reliability:85, transshipments:1, cutoff:'2026-04-19',
    badges:['Lowest CO₂','Balanced'],
    breakdown:[
      { label:'Rail freight',        amount:2400 },
      { label:'Ocean freight',       amount:1400 },
      { label:'Destination trucking',amount:380  },
      { label:'Port fees',           amount:100  },
    ],
  },
  {
    id:'r5',
    legs:[
      { mode:'Ocean', from:'SGSIN', to:'DEHAM', days:21, carrier:'ONE Line' },
      { mode:'Road',  from:'DEHAM', to:'NLRTM', days:1 },
    ],
    transitDays:22, legCount:2, carriers:['ONE Line'], price:3420, currency:'USD', co2:1960,
    reliability:90, transshipments:1, cutoff:'2026-04-22',
    badges:[],
    breakdown:[
      { label:'Ocean freight',       amount:2550 },
      { label:'Transshipment',       amount:480  },
      { label:'Destination trucking',amount:340  },
      { label:'Port fees',           amount:50   },
    ],
  },
];

window.TMS_DATA = { SHIPMENTS, STATUS_META, MODE_META, ACTIONS, ACTIVITY, PORTS, ROUTES };
// Small UI primitives shared by all pages.

const { useState, useEffect, useRef, useMemo, useCallback } = React;

function cx(...args){ return args.filter(Boolean).join(' '); }

// Material icon
function Icon({ name, size=20, fill=false, className='', style }) {
  return (
    <span
      className={cx('material-symbols-outlined select-none leading-none', fill && 'mi-fill', className)}
      style={{ fontSize: size, ...(style||{}) }}
    >{name}</span>
  );
}

// Semantic badge — single, small, consistent
function Badge({ tone='ink', children, dot=false, size='sm', className='' }) {
  const tones = {
    ink:  'bg-ink-100   text-ink-700   ring-ink-200',
    info: 'bg-info-50   text-info      ring-info/20',
    pos:  'bg-pos-50    text-pos       ring-pos/20',
    warn: 'bg-warn-50   text-warn      ring-warn/20',
    neg:  'bg-neg-50    text-neg       ring-neg/20',
    teal: 'bg-teal-50   text-teal      ring-teal/20',
  };
  const sizes = {
    xs: 'text-2xs px-1.5 py-0.5',
    sm: 'text-xs  px-2   py-0.5',
    md: 'text-sm  px-2.5 py-1',
  };
  return (
    <span className={cx('inline-flex items-center gap-1.5 rounded-md font-medium ring-1 ring-inset', tones[tone], sizes[size], className)}>
      {dot && <span className="w-1.5 h-1.5 rounded-full" style={{background:'currentColor'}} />}
      {children}
    </span>
  );
}

function StatusPill({ status, size='sm' }) {
  const meta = window.TMS_DATA.STATUS_META[status] || { tone:'ink', dot:'#6B7A99' };
  return (
    <Badge tone={meta.tone} size={size} className="whitespace-nowrap">
      <span className="w-1.5 h-1.5 rounded-full" style={{background: meta.dot}} />
      {status}
    </Badge>
  );
}

function ModeChip({ mode, size=14 }) {
  const meta = window.TMS_DATA.MODE_META[mode] || { icon:'local_shipping', color:'#6B7A99' };
  return (
    <span className="inline-flex items-center gap-1.5 text-ink-700">
      <span className="w-5 h-5 rounded-md flex items-center justify-center" style={{background: meta.color+'14', color: meta.color}}>
        <Icon name={meta.icon} size={size} />
      </span>
      <span className="text-sm">{mode}</span>
    </span>
  );
}

// Buttons
function Button({ children, variant='primary', size='md', icon, iconRight, className='', ...rest }) {
  const base = 'inline-flex items-center justify-center gap-1.5 font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap';
  const variants = {
    primary:   'bg-teal text-white hover:bg-teal/90 active:bg-teal/80',
    secondary: 'bg-white text-ink-800 ring-1 ring-ink-200 hover:bg-ink-50 active:bg-ink-100',
    ghost:     'text-ink-700 hover:bg-ink-100 active:bg-ink-200',
    danger:    'bg-neg text-white hover:bg-neg/90',
    navy:      'bg-navy text-white hover:bg-navy-700 active:bg-navy-900',
  };
  const sizes = {
    sm: 'h-8  px-3   text-xs',
    md: 'h-9  px-3.5 text-sm',
    lg: 'h-11 px-5   text-sm',
  };
  return (
    <button className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {icon && <Icon name={icon} size={size==='sm'?16:18} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size==='sm'?16:18} />}
    </button>
  );
}

function IconButton({ icon, className='', size='md', ...rest }){
  const sizes = { sm:'h-8 w-8', md:'h-9 w-9', lg:'h-10 w-10' };
  return (
    <button className={cx('inline-flex items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100 hover:text-ink-800 transition-colors', sizes[size], className)} {...rest}>
      <Icon name={icon} size={size==='sm'?18:20} />
    </button>
  );
}

// Input
function Input({ icon, className='', size='md', ...rest }) {
  const sizes = { sm:'h-8 text-xs', md:'h-9 text-sm', lg:'h-11 text-sm' };
  const pad   = icon ? (size==='sm'?'pl-7':'pl-9') : 'pl-3';
  return (
    <div className={cx('relative', className)}>
      {icon && <Icon name={icon} size={size==='sm'?16:18} className={cx('absolute top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none', size==='sm'?'left-2':'left-2.5')} />}
      <input
        className={cx('w-full bg-white border border-ink-200 rounded-lg pr-3 text-ink-900 placeholder:text-ink-400 focus:border-teal focus:ring-2 focus:ring-teal/20 transition-all', sizes[size], pad)}
        {...rest}
      />
    </div>
  );
}

// Select (native for simplicity & a11y)
function Select({ value, onChange, options, size='md', className='' }) {
  const sizes = { sm:'h-8 text-xs', md:'h-9 text-sm', lg:'h-11 text-sm' };
  return (
    <div className={cx('relative', className)}>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className={cx('w-full appearance-none bg-white border border-ink-200 rounded-lg pl-3 pr-8 text-ink-900 focus:border-teal focus:ring-2 focus:ring-teal/20 transition-all cursor-pointer', sizes[size])}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <Icon name="unfold_more" size={16} className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none" />
    </div>
  );
}

// Card
function Card({ children, className='', padded=true }) {
  return <div className={cx('bg-white rounded-xl border border-ink-100 shadow-card', padded && 'p-5', className)}>{children}</div>;
}

function SectionHeader({ title, subtitle, right, level=2 }) {
  const H = `h${level}`;
  return (
    <div className="flex items-end justify-between gap-4 mb-3">
      <div>
        <H className={level===1 ? 'text-2xl font-bold text-ink-900 tracking-tight' : 'text-base font-semibold text-ink-900'}>{title}</H>
        {subtitle && <p className="text-sm text-ink-500 mt-0.5">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

// Tiny sparkline
function Sparkline({ data, color='#0D9488', height=28, width=80, fill=true }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);
  const pts = data.map((v,i) => [i*step, height - ((v-min)/range)*(height-4) - 2]);
  const d = pts.map((p,i)=> (i===0?'M':'L')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ');
  const area = d + ` L ${width},${height} L 0,${height} Z`;
  return (
    <svg width={width} height={height} className="overflow-visible">
      {fill && <path d={area} fill={color} opacity="0.10" />}
      <path d={d} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Progress bar
function Progress({ value=0, tone='teal', className='' }) {
  const colors = { teal:'#0D9488', pos:'#059669', warn:'#B45309', neg:'#B91C1C', info:'#1D4ED8', ink:'#6B7A99' };
  return (
    <div className={cx('h-1.5 bg-ink-100 rounded-full overflow-hidden', className)}>
      <div className="h-full rounded-full transition-all duration-500" style={{ width: (value*100)+'%', background: colors[tone] }} />
    </div>
  );
}

// Checkbox
function Checkbox({ checked, onChange, indeterminate=false, className='' }) {
  const ref = useRef(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = indeterminate; }, [indeterminate]);
  return (
    <input
      ref={ref}
      type="checkbox"
      checked={!!checked}
      onChange={e => onChange(e.target.checked)}
      className={cx('h-4 w-4 rounded border-ink-300 text-teal focus:ring-teal/30', className)}
    />
  );
}

// Tabs (controlled)
function Tabs({ items, value, onChange }) {
  return (
    <div className="flex items-center gap-1 border-b border-ink-100">
      {items.map(it => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            onClick={() => onChange(it.value)}
            className={cx('relative px-3 h-10 text-sm font-medium transition-colors inline-flex items-center gap-2',
              active ? 'text-teal' : 'text-ink-500 hover:text-ink-800')}
          >
            {it.icon && <Icon name={it.icon} size={16} />}
            {it.label}
            {typeof it.count === 'number' && (
              <span className={cx('text-2xs px-1.5 py-0.5 rounded-md font-semibold', active ? 'bg-teal/10 text-teal' : 'bg-ink-100 text-ink-500')}>{it.count}</span>
            )}
            {active && <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-teal rounded-full" />}
          </button>
        );
      })}
    </div>
  );
}

// Tooltip light
function Tip({ label, children }) {
  return (
    <span className="relative group inline-flex">
      {children}
      <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 rounded-md bg-ink-900 text-white text-2xs whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
        {label}
      </span>
    </span>
  );
}

Object.assign(window, {
  cx, Icon, Badge, StatusPill, ModeChip,
  Button, IconButton, Input, Select, Card, SectionHeader,
  Sparkline, Progress, Checkbox, Tabs, Tip,
});
// App shell: sidebar + topbar + page frame.

const NAV_GROUPS = [
  {
    label: 'Operations',
    items: [
      { id:'findings',  href:'#findings',  label:'Audit',          icon:'rule' },
      { id:'dashboard', href:'#dashboard', label:'Dashboard',      icon:'space_dashboard' },
      { id:'flow',      href:'#flow',      label:'Transport Flow', icon:'swap_horiz', badge:'new' },
      { id:'shipments', href:'#shipments', label:'Shipments',      icon:'local_shipping' },
      { id:'routes',    href:'#routes',    label:'Route Search',   icon:'alt_route' },
      { id:'tracking',  href:'#tracking',  label:'Live Tracking',  icon:'my_location' },
    ],
  },
  {
    label: 'Commercial',
    items: [
      { id:'rates',     href:'#rates',     label:'Rate Cards',    icon:'payments' },
      { id:'quotes',    href:'#quotes',    label:'Quotes',         icon:'request_quote' },
      { id:'contacts',  href:'#contacts',  label:'Customers',      icon:'group' },
      { id:'network',   href:'#network',   label:'Partners',       icon:'hub' },
    ],
  },
  {
    label: 'Back office',
    items: [
      { id:'docs',     href:'#docs',      label:'Documents',      icon:'description' },
      { id:'finance',  href:'#finance',   label:'Finance',         icon:'account_balance' },
      { id:'reports',  href:'#reports',   label:'Reports',         icon:'bar_chart' },
    ],
  },
];

function Sidebar({ active, onNavigate, collapsed, setCollapsed }) {
  return (
    <aside className={cx('bg-navy text-white flex-shrink-0 transition-all duration-200 flex flex-col h-screen sticky top-0', collapsed ? 'w-16' : 'w-60')}>
      {/* Logo */}
      <div className={cx('h-16 flex items-center border-b border-white/8', collapsed ? 'justify-center' : 'px-5')}>
        <div className="flex items-center gap-2.5">
          <svg viewBox="0 0 288.07 288.07" className="w-8 h-8 flex-shrink-0" aria-hidden="true">
            <path fill="#ffffff" fillRule="evenodd" d="M144.04,0C64.49,0,0,64.49,0,144.04s64.49,144.04,144.04,144.04,144.04-64.49,144.04-144.04S223.58,0,144.04,0ZM149.24,10.78c16.43,2.31,32.08,15.52,44.22,37.6,3.52,6.41,6.7,13.48,9.47,21.12-16.52-4.15-34.66-6.6-53.7-6.97V10.78ZM149.24,72.94c20.78.43,40.28,3.42,57.52,8.37,4.95,17.24,7.94,36.74,8.37,57.52h-22.48c-19.84-7.75-35.65-23.56-43.41-43.4v-22.49ZM215.13,149.24c-.43,20.78-3.42,40.28-8.37,57.52-17.24,4.95-36.74,7.94-57.52,8.37v-22.49c7.75-19.84,23.56-35.65,43.41-43.4h22.48ZM138.83,10.78v51.75c-19.04.38-37.18,2.83-53.7,6.97,2.77-7.64,5.95-14.72,9.47-21.12,12.15-22.08,27.79-35.29,44.22-37.6ZM138.83,72.94v22.47c-7.75,19.85-23.56,35.67-43.41,43.42h-22.48c.43-20.78,3.42-40.28,8.37-57.52,17.24-4.95,36.74-7.94,57.52-8.37ZM106.7,15.7c-8.05,7.26-15.2,16.71-21.22,27.66-4.86,8.84-9.08,18.79-12.52,29.6-10.81,3.44-20.76,7.66-29.6,12.52-10.95,6.02-20.4,13.17-27.66,21.22C28.41,62.92,62.92,28.41,106.7,15.7ZM48.38,94.61c6.41-3.52,13.48-6.7,21.12-9.47-4.15,16.52-6.6,34.66-6.98,53.7H10.78c2.31-16.43,15.52-32.08,37.6-44.22ZM62.52,149.24c.38,19.04,2.83,37.18,6.98,53.7-7.64-2.77-14.72-5.95-21.12-9.47-22.08-12.15-35.29-27.79-37.6-44.22h51.75ZM15.7,181.37c7.26,8.05,16.71,15.2,27.66,21.22,8.84,4.86,18.79,9.08,29.6,12.52,3.44,10.81,7.66,20.76,12.52,29.6,6.02,10.95,13.17,20.4,21.22,27.66-43.78-12.71-78.29-47.22-91-91ZM138.83,277.29c-16.43-2.31-32.08-15.52-44.22-37.6-3.52-6.41-6.7-13.48-9.47-21.12,16.52,4.15,34.66,6.6,53.7,6.98v51.75ZM138.83,215.13c-20.78-.43-40.28-3.42-57.52-8.37-4.95-17.24-7.94-36.74-8.37-57.52h22.48c19.85,7.75,35.66,23.57,43.41,43.42v22.47ZM127.28,144.04c0-9.25,7.5-16.76,16.76-16.76s16.76,7.5,16.76,16.76-7.5,16.76-16.76,16.76-16.76-7.5-16.76-16.76ZM149.24,277.29v-51.75c19.04-.38,37.18-2.83,53.7-6.98-2.77,7.64-5.95,14.72-9.47,21.12-12.15,22.08-27.79,35.29-44.22,37.6ZM181.37,272.37c8.05-7.26,15.2-16.71,21.22-27.66,4.86-8.84,9.08-18.79,12.52-29.6,10.81-3.44,20.76-7.66,29.6-12.52,10.95-6.02,20.4-13.17,27.66-21.22-12.71,43.78-47.22,78.29-91,91ZM239.69,193.47c-6.41,3.52-13.48,6.7-21.12,9.47,4.15-16.52,6.6-34.66,6.98-53.7h51.75c-2.31,16.43-15.52,32.08-37.6,44.22ZM225.55,138.83c-.38-19.04-2.83-37.18-6.98-53.7,7.64,2.77,14.72,5.95,21.12,9.47,22.08,12.15,35.29,27.79,37.6,44.22h-51.75ZM244.71,85.48c-8.84-4.86-18.79-9.08-29.6-12.52-3.44-10.81-7.66-20.76-12.52-29.6-6.02-10.95-13.17-20.4-21.22-27.66,43.78,12.71,78.29,47.22,91,91-7.26-8.05-16.71-15.2-27.66-21.22Z"/>
            <circle cx="144.04" cy="144.04" r="16.76" fill="#3b82f6"/>
          </svg>
          {!collapsed && <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">exfresso</div>
            <div className="text-2xs text-white/50 tracking-wider uppercase">TMS</div>
          </div>}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scroll-thin py-3">
        {NAV_GROUPS.map((group, gi) => (
          <div key={group.label} className={cx(gi > 0 && 'mt-4')}>
            {!collapsed && <div className="px-5 pb-1.5 text-2xs font-semibold uppercase tracking-wider text-white/35">{group.label}</div>}
            <div className={cx('space-y-0.5', collapsed ? 'px-2' : 'px-2')}>
              {group.items.map(item => {
                const isActive = active === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => !item.disabled && onNavigate(item.id)}
                    disabled={item.disabled}
                    title={collapsed ? item.label : undefined}
                    className={cx(
                      'w-full flex items-center rounded-lg transition-colors relative group',
                      collapsed ? 'h-10 justify-center' : 'h-9 px-3 gap-3',
                      item.disabled ? 'text-white/25 cursor-not-allowed' :
                        isActive ? 'bg-teal/15 text-teal-300' : 'text-white/70 hover:bg-white/5 hover:text-white',
                    )}
                  >
                    {isActive && <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r bg-teal" />}
                    <Icon name={item.icon} size={collapsed ? 22 : 20} className={cx(isActive && 'text-teal-300')} />
                    {!collapsed && <span className="text-sm font-medium flex-1 text-left">{item.label}</span>}
                    {!collapsed && item.badge && (
                      <span className={cx(
                        'text-2xs px-1.5 py-0.5 rounded-md font-semibold ring-1',
                        typeof item.badge === 'number'
                          ? 'bg-neg/20 text-neg-100 ring-neg/30'
                          : 'bg-teal/20 text-teal-300 ring-teal/30 uppercase tracking-wider'
                      )}>{item.badge}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer: user + collapse */}
      <div className="border-t border-white/8 p-2">
        <div className={cx('flex items-center rounded-lg hover:bg-white/5 transition-colors cursor-pointer', collapsed ? 'justify-center p-1.5' : 'gap-3 p-2')}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal to-teal/60 flex items-center justify-center text-white text-xs font-bold shadow-sm">JD</div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium truncate">Juan Doe</div>
              <div className="text-2xs text-white/50">Ops Manager</div>
            </div>
          )}
          {!collapsed && <Icon name="more_horiz" size={18} className="text-white/50" />}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cx('w-full mt-1 flex items-center justify-center h-8 rounded-lg text-white/50 hover:bg-white/5 hover:text-white/80 transition-colors')}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          <Icon name={collapsed ? 'chevron_right' : 'chevron_left'} size={18} />
        </button>
      </div>
    </aside>
  );
}

function TopBar({ title, subtitle, breadcrumb, actions }) {
  return (
    <header className="h-16 bg-white border-b border-ink-100 flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="min-w-0 flex-1">
        {breadcrumb && (
          <div className="flex items-center gap-1 text-2xs text-ink-500 mb-0.5">
            {breadcrumb.map((b, i) => (
              <React.Fragment key={i}>
                {i > 0 && <Icon name="chevron_right" size={12} className="text-ink-300" />}
                <span className={i === breadcrumb.length-1 ? 'text-ink-700 font-medium' : ''}>{b}</span>
              </React.Fragment>
            ))}
          </div>
        )}
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold text-ink-900 truncate">{title}</h1>
          {subtitle && <span className="text-sm text-ink-500 truncate">{subtitle}</span>}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {/* Global search trigger */}
        <button className="h-9 pl-3 pr-2.5 rounded-lg border border-ink-200 bg-ink-25 hover:bg-white flex items-center gap-2 text-sm text-ink-500 transition-colors">
          <Icon name="search" size={16} />
          <span className="min-w-[200px] text-left">Search shipments, customers…</span>
          <kbd className="text-2xs bg-white border border-ink-200 rounded px-1.5 py-0.5 font-mono text-ink-500">⌘K</kbd>
        </button>
        <IconButton icon="help_outline" />
        <div className="relative">
          <IconButton icon="notifications" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-neg ring-2 ring-white" />
        </div>
        {actions}
      </div>
    </header>
  );
}

function PageShell({ active, onNavigate, title, subtitle, breadcrumb, actions, children, maxWidth='max-w-[1600px]' }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="min-h-screen flex bg-ink-25">
      <Sidebar active={active} onNavigate={onNavigate} collapsed={collapsed} setCollapsed={setCollapsed} />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar title={title} subtitle={subtitle} breadcrumb={breadcrumb} actions={actions} />
        <main className="flex-1 min-w-0">
          <div className={cx('mx-auto px-6 py-5', maxWidth)}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

Object.assign(window, { Sidebar, TopBar, PageShell, NAV_GROUPS });
// Scope Map — full requirements from both Scott's doc + walkthrough transcript
// Updated after Apr 23 session with DaCodes

const SCOPE_MODULES = [
  {
    id: 'core',
    label: 'Core Business Logic',
    icon: 'account_tree',
    color: { bg:'bg-blue-50', text:'text-blue-700', accent:'#1D4ED8' },
    items: [
      { id:'c1', label:'Digital-only origination (all shipments start from customer quote)',  screen:'D · Portal',    status:'partial', note:'Customer portal "Run a price" CTA shown; full quote-to-booking flow not yet wired.' },
      { id:'c2', label:'Postcode-to-postcode routing with multi-leg decomposition',           screen:'B · War Room',  status:'partial', note:'5-leg model shown; full postcode routing engine not yet designed.' },
      { id:'c3', label:'Date propagation across all legs when actual date is entered',        screen:'B · War Room',  status:'partial', note:'"Propagate dates" action shown on leg header; auto-cascade logic not yet wired.' },
      { id:'c4', label:'Leg-level state machine: planning → scheduled → en route → delivered',screen:'B · War Room', status:'designed', note:'Each leg has own status chip, carrier, docs, ETD/ETA and exception subcategories.' },
      { id:'c5', label:'Booking-time schedule projection from carrier transit times',         screen:'B · War Room',  status:'partial', note:'ETD/ETA shown per leg; auto-projection at booking time not yet designed.' },
      { id:'c6', label:'Spot market auto-fill: vessel, sailing, departure/arrival dates',    screen:null,            status:'not-yet',  note:'No other TMS has this — Scott considers it a key differentiator.' },
      { id:'c7', label:'Redispatch: resend booking instruction to carrier on demand',        screen:'B · War Room',  status:'designed', note:'Redispatch button on each leg in expanded view.' },
    ],
  },
  {
    id: 'ops',
    label: 'Operational Interface',
    icon: 'manage_accounts',
    color: { bg:'bg-teal-50', text:'text-teal', accent:'#0D9488' },
    items: [
      { id:'o1', label:'Shipment list — work queues by any dimension (mode, port, tracking step)',  screen:'A · Pipeline', status:'partial', note:'Mode + owner + queue filters. Port / tracking-step dimension needs adding.' },
      { id:'o2', label:'Default sort: newest + biggest problems first (no manual column sort)',     screen:'A · Pipeline', status:'partial', note:'This is opinionated by design — Scott deliberately removed sort columns. Our table currently has sort columns; needs revisiting.' },
      { id:'o3', label:'Claim/assignment to prevent duplicate handling',                           screen:'A · Pipeline', status:'designed', note:'Claim / Release on hover. My-queue filter. Pre-claimed state shown.' },
      { id:'o4', label:'Round-robin auto-assignment rules',                                        screen:'C · Dispatch', status:'partial', note:'Round-robin indicator shown; rule config UI not yet designed.' },
      { id:'o5', label:'Single long-scroll detail screen (print-ready, no tabs)',                  screen:'B · War Room', status:'designed', note:'All sections on one scroll — overview, legs, ledger, activity, parties.' },
      { id:'o6', label:'Agentic issue list: auto-detected problems + snooze 24h',                 screen:'B · War Room', status:'designed', note:'Issue banner at top with "Address now" + "Snooze 24h" CTA.' },
      { id:'o7', label:'Notes: public/private model + publish individual note to customer portal', screen:'B · War Room', status:'designed', note:'"Publish to portal" toggle on each note; optional email trigger shown.' },
      { id:'o8', label:'Carrier local office lookup by delivery address',                         screen:'B · War Room', status:'designed', note:'Parties section surfaces carrier local contact based on delivery postcode.' },
    ],
  },
  {
    id: 'finance',
    label: 'Financial & Commercial',
    icon: 'account_balance',
    color: { bg:'bg-amber-50', text:'text-amber-700', accent:'#B45309' },
    items: [
      { id:'f1', label:'Real-time ledger: supplier cost + customer charge + auto margin',       screen:'B · War Room', status:'designed', note:'Inline table with per-line margin %. Margins auto-applied, not manually entered.' },
      { id:'f2', label:'Recost engine: re-run pricing at current market rates',                screen:'B · War Room', status:'designed', note:'"Run Recost" button shows +4.2% delta with per-line variance.' },
      { id:'f3', label:'Cost finalization: reconcile quoted vs. actual carrier invoice',       screen:'B · War Room', status:'partial', note:'Ledger shows variance column; reconciliation approval step not yet designed.' },
      { id:'f4', label:'"Show quotes": all carriers who quoted + their price',                 screen:'B · War Room', status:'designed', note:'Expandable "Show quotes" panel in ledger section.' },
      { id:'f5', label:'Invoice generation → PDF to accounting address',                      screen:null,           status:'not-yet',  note:'Not yet designed. Most forwarders use the generate-invoices button directly.' },
      { id:'f6', label:'Credit card payment — pay-now link for CC customers',                 screen:'D · Portal',   status:'designed', note:'Invoice with "Pay now" button shown in customer portal.' },
      { id:'f7', label:'Multi-currency with weekly FX updates',                               screen:null,           status:'not-yet',  note:'Currency selector and FX toggle not yet designed.' },
      { id:'f8', label:'Margin config by lane / direction (beyond product type)',             screen:null,           status:'not-yet',  note:'Scott sees this as a key build-out area for the new product.' },
      { id:'f9', label:'Accounting export to Oracle Financials, Microsoft Dynamics',         screen:null,           status:'not-yet',  note:'Export button in Shipments; format config not yet designed.' },
    ],
  },
  {
    id: 'portal',
    label: 'Customer Portal',
    icon: 'open_in_browser',
    color: { bg:'bg-purple-50', text:'text-purple-700', accent:'#7C3AED' },
    items: [
      { id:'p1', label:'"Run a price" as primary CTA',                                        screen:'D · Portal',   status:'designed', note:'Hero CTA at top of portal home. Leads quote flow.' },
      { id:'p2', label:'Home: shipments needing attention + delivering today + recent',       screen:'D · Portal',   status:'designed', note:'Three-zone home screen with urgency-first ordering.' },
      { id:'p3', label:'UPS-style milestone tracking (bottom-up visibility)',                 screen:'D · Portal',   status:'designed', note:'Simplified timeline with customer-friendly milestone labels.' },
      { id:'p4', label:'Customer doc upload from shipment CTA',                              screen:'D · Portal',   status:'designed', note:'"Upload required docs" CTA on shipment reduces ops chasing.' },
      { id:'p5', label:'Shareable tracking link (no login required)',                        screen:'D · Portal',   status:'partial',  note:'Shown as option; security caveat for high-risk regions flagged.' },
      { id:'p6', label:'Notes: only public notes visible to customer',                       screen:'D · Portal',   status:'designed', note:'Private ops notes filtered out; public notes shown in portal view.' },
      { id:'p7', label:'Ledger: customer-facing (charges only, costs hidden)',               screen:'D · Portal',   status:'designed', note:'Margined ledger shown without supplier cost column.' },
      { id:'p8', label:'Terms of service versioning + customer agreement before booking',    screen:null,           status:'not-yet',  note:'Not yet designed.' },
      { id:'p9', label:'White-label branding (logo swap per customer)',                      screen:null,           status:'not-yet',  note:'Full color theming not supported; logo only.' },
    ],
  },
  {
    id: 'integrations',
    label: 'Integrations & Data',
    icon: 'hub',
    color: { bg:'bg-ink-100', text:'text-ink-700', accent:'#475675' },
    items: [
      { id:'i1', label:'Global carrier directory maintained by Exfresso',                    screen:'C · Dispatch', status:'partial',  note:'Carrier cards shown; directory management UI not yet designed.' },
      { id:'i2', label:'Custom carrier addition by forwarder (local agents w/o IATA)',       screen:null,           status:'not-yet',  note:'Not yet designed.' },
      { id:'i3', label:'AWB stock management — auto-assign from carrier-issued stock',       screen:null,           status:'not-yet',  note:'Air shipments only; auto-numbering at booking not yet shown.' },
      { id:'i4', label:'AES customs filing via ACE (US export, forwarder credentials)',      screen:null,           status:'not-yet',  note:'US only. No open API specs — Scott flagged docs are often wrong.' },
      { id:'i5', label:'Location groups: profit centers / franchise offices',               screen:null,           status:'not-yet',  note:'Org structure config not yet designed.' },
      { id:'i6', label:'Customer config cascade: units, currency, salesperson, margins',    screen:null,           status:'not-yet',  note:'Not yet designed.' },
      { id:'i7', label:'CO₂ reporting toggle per customer',                                  screen:null,           status:'not-yet',  note:'Route Search shows CO₂ per route but customer config toggle not designed.' },
    ],
  },
  {
    id: 'reporting',
    label: 'Reporting & Funnel Visibility',
    icon: 'bar_chart',
    color: { bg:'bg-pos-50', text:'text-pos', accent:'#059669' },
    items: [
      { id:'r1', label:'Customer trend report: every quote run through portal (funnel)',     screen:null,           status:'not-yet',  note:'Scott sees this as unique — no other TMS has full quote-to-booking funnel.' },
      { id:'r2', label:'Standard ops reports: delivery times, profit, revenue + CSV export', screen:null,           status:'not-yet',  note:'Reports section in sidebar is disabled in current prototype.' },
      { id:'r3', label:'Advanced BI / SQL access for large forwarders',                     screen:null,           status:'not-yet',  note:'Scott acknowledges gap; out of current scope but needed for CargoWise market.' },
    ],
  },
  {
    id: 'gaps',
    label: 'Known Gaps (to build)',
    icon: 'construction',
    color: { bg:'bg-neg-50', text:'text-neg', accent:'#DC2626' },
    items: [
      { id:'g1', label:'Items: structured parts list with HS codes + product numbers',       screen:null,           status:'not-yet',  note:'Currently free-text. Scott cited CargoWise as having nailed this despite poor UX.' },
      { id:'g2', label:'Document template customization per customer',                       screen:null,           status:'not-yet',  note:'Frequently requested. System generates docs but templates are fixed.' },
      { id:'g3', label:'Non-US customs integrations',                                        screen:null,           status:'not-yet',  note:'CargoWise\'s single biggest competitive advantage. Massive ongoing labor to maintain.' },
    ],
  },
];

const STATUS_META_SM = {
  'designed': { label:'Designed',  tone:'pos',  icon:'check_circle',  desc:'Fully addressed in prototype' },
  'partial':  { label:'Partial',   tone:'warn', icon:'pending',       desc:'Partially addressed — some aspects missing' },
  'not-yet':  { label:'Not yet',   tone:'ink',  icon:'radio_button_unchecked', desc:'Not yet designed' },
};

function StatusChip({ status, size='sm' }) {
  const m = STATUS_META_SM[status];
  const tones = {
    pos:  'bg-pos-50 text-pos ring-pos/20',
    warn: 'bg-warn-50 text-warn ring-warn/20',
    ink:  'bg-ink-100 text-ink-600 ring-ink-200',
  };
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-md font-semibold ring-1 ring-inset',
      size === 'xs' ? 'text-2xs px-1.5 py-0.5' : 'text-xs px-2 py-0.5',
      tones[m.tone])}>
      <Icon name={m.icon} size={size === 'xs' ? 11 : 13}/>
      {m.label}
    </span>
  );
}

function ScopeModule({ mod, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen || false);
  const counts = mod.items.reduce((a, item) => { a[item.status] = (a[item.status] || 0) + 1; return a; }, {});
  const total    = mod.items.length;
  const designed = counts['designed'] || 0;
  const partial  = counts['partial']  || 0;
  const notYet   = counts['not-yet']  || 0;

  return (
    <div className="bg-white rounded-xl border border-ink-100 shadow-card overflow-hidden">
      <button onClick={() => setOpen(!open)}
        className="w-full p-5 flex items-start gap-4 hover:bg-ink-25 transition-colors text-left">
        <div className={cx('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', mod.color.bg)}>
          <Icon name={mod.icon} size={20} className={mod.color.text}/>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-sm font-bold text-ink-900">{mod.label}</h3>
            <span className="text-2xs text-ink-500">{total} requirements</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-ink-100 rounded-full overflow-hidden flex">
              <div className="h-full bg-pos rounded-l-full transition-all" style={{width:`${(designed/total)*100}%`}}/>
              <div className="h-full bg-warn transition-all"              style={{width:`${(partial/total)*100}%`}}/>
            </div>
            <div className="flex items-center gap-3 text-2xs whitespace-nowrap">
              {designed > 0 && <span className="text-pos font-semibold">{designed} designed</span>}
              {partial  > 0 && <span className="text-warn font-semibold">{partial} partial</span>}
              {notYet   > 0 && <span className="text-ink-500">{notYet} not yet</span>}
            </div>
          </div>
        </div>
        <Icon name={open ? 'expand_less' : 'expand_more'} size={20} className="text-ink-400 mt-1 flex-shrink-0"/>
      </button>
      {open && (
        <div className="border-t border-ink-100 divide-y divide-ink-100">
          {mod.items.map(item => (
            <div key={item.id} className="px-5 py-3 flex items-start gap-4 hover:bg-ink-25/60 transition-colors">
              <Icon name={STATUS_META_SM[item.status].icon} size={18} className={cx('flex-shrink-0 mt-0.5',
                item.status==='designed' ? 'text-pos' : item.status==='partial' ? 'text-warn' : 'text-ink-300')}/>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-ink-800 font-medium mb-0.5">{item.label}</div>
                <div className="text-xs text-ink-500 leading-relaxed">{item.note}</div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {item.screen && (
                  <span className="text-2xs bg-ink-100 text-ink-600 px-2 py-0.5 rounded font-mono font-medium">{item.screen}</span>
                )}
                <StatusChip status={item.status} size="xs"/>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ScopeMap() {
  const allItems  = SCOPE_MODULES.flatMap(m => m.items);
  const total     = allItems.length;
  const designed  = allItems.filter(i => i.status === 'designed').length;
  const partial   = allItems.filter(i => i.status === 'partial').length;
  const notYet    = allItems.filter(i => i.status === 'not-yet').length;
  const coverage  = Math.round(((designed + partial * 0.5) / total) * 100);

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="bg-gradient-to-br from-navy to-navy-700 text-white rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-teal/10 rounded-full blur-3xl -mr-10 -mt-10"/>
        <div className="relative">
          <div className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-wider text-teal-300 mb-2">
            <Icon name="checklist" size={14}/> Requirements Coverage · Updated Apr 23 after Scott walkthrough
          </div>
          <h2 className="text-xl font-bold tracking-tight mb-3">Exfresso TMS — Prototype coverage</h2>
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden flex">
                <div className="h-full bg-pos rounded-l-full" style={{width:`${(designed/total)*100}%`}}/>
                <div className="h-full bg-warn"               style={{width:`${(partial/total)*100}%`}}/>
              </div>
              <div className="flex items-center gap-5 mt-2 text-xs text-white/70">
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-pos"/> {designed} fully designed</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-warn"/> {partial} partial</span>
                <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 bg-white/20 rounded-sm"/> {notYet} not yet</span>
                <span className="text-white/40">of {total} total</span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <div className="text-5xl font-black tabular tracking-tight">{coverage}%</div>
              <div className="text-xs text-white/60 mt-1">weighted coverage</div>
            </div>
          </div>
        </div>
      </div>

      {/* Screen legend */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100">
          <h3 className="text-sm font-semibold text-ink-900">Screens in this prototype</h3>
        </div>
        <div className="grid grid-cols-5 divide-x divide-ink-100">
          {[
            { label:'A · Pipeline',    icon:'view_kanban',     color:'bg-teal-50 text-teal',          desc:'Kanban + claim + work queues' },
            { label:'B · War Room',    icon:'monitor',         color:'bg-blue-50 text-blue-700',      desc:'Single-scroll · legs · ledger · notes' },
            { label:'C · Dispatch',    icon:'bolt',            color:'bg-purple-50 text-purple-700',  desc:'Carrier matching + round-robin' },
            { label:'D · Portal',      icon:'open_in_browser', color:'bg-amber-50 text-amber-700',    desc:'Customer-facing: quote + track + pay' },
            { label:'Route Search',    icon:'alt_route',       color:'bg-ink-100 text-ink-700',       desc:'Multimodal route comparison' },
          ].map(s => (
            <div key={s.label} className="p-4 text-center">
              <div className={cx('w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2', s.color)}>
                <Icon name={s.icon} size={18}/>
              </div>
              <div className="text-xs font-bold text-ink-900 mb-0.5">{s.label}</div>
              <div className="text-2xs text-ink-500 leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Priority callout — for April 29 */}
      <Card className="!p-4 bg-gradient-to-r from-teal-50/80 to-white border-teal/30">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-lg bg-teal text-white flex items-center justify-center flex-shrink-0">
            <Icon name="event" size={20}/>
          </div>
          <div className="flex-1">
            <div className="text-sm font-bold text-ink-900 mb-0.5">April 29 review call — recommended focus areas</div>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {[
                { icon:'account_tree', label:'Leg state machine', sub:'Date propagation + redispatch — Scott\'s core IP', priority:'1' },
                { icon:'currency_exchange', label:'Recost + Show quotes', sub:'Financial differentiators vs. any TMS on market', priority:'2' },
                { icon:'open_in_browser', label:'Customer portal', sub:'Digital origination model — the "original sin" of the system', priority:'3' },
              ].map(s => (
                <div key={s.label} className="flex items-start gap-2.5 p-3 bg-white rounded-lg border border-ink-100">
                  <div className="w-6 h-6 rounded-full bg-teal text-white flex items-center justify-center flex-shrink-0 text-2xs font-black">{s.priority}</div>
                  <div>
                    <div className="text-xs font-semibold text-ink-900">{s.label}</div>
                    <div className="text-2xs text-ink-500 mt-0.5 leading-relaxed">{s.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Modules */}
      <div className="space-y-3">
        {SCOPE_MODULES.map((mod, i) => <ScopeModule key={mod.id} mod={mod} defaultOpen={i < 2}/>)}
      </div>

      {/* Design note: sort columns */}
      <Card className="!p-4 border-warn/30 bg-warn/5">
        <div className="flex items-start gap-3">
          <Icon name="warning_amber" size={18} className="text-warn flex-shrink-0 mt-0.5"/>
          <div>
            <div className="text-sm font-semibold text-ink-900 mb-0.5">Design divergence: sort columns in Shipments table</div>
            <p className="text-xs text-ink-700 leading-relaxed">
              Scott deliberately removed manual sort columns from the shipment list. The default order is <strong>newest + biggest problems first</strong> — an opinionated algorithm, not user-controlled. Our current Shipments table prototype has sort columns on every header. This should be revisited to match Scott's design philosophy.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

Object.assign(window, { ScopeMap });
// Findings / audit summary landing page.

const FINDINGS = [
  {
    area:'Copy & tone',
    severity:'high',
    title:'"Tactical ops" language unfit for daily operations',
    before:['"Create Intelligence Node" → create shipment', '"Deep Intelligence" → view details', '"Syncing Global Fleet…" → loader', '"Strategic Failure: Data Feed Interrupted" → error'],
    after:['"New shipment"', '"View details"', '"Loading shipments…"', '"Couldn\'t load shipments · Retry"'],
    impact:'A dispatcher closing 200 shipments loses reading speed and trust in the UI.',
  },
  {
    area:'Density in Shipments',
    severity:'high',
    title:'3 large cards per row → ~6 shipments visible',
    before:['rounded-3xl, p-7, gap-10 between cards', 'No column sorting', 'No bulk actions', 'No pagination nor virtualization', 'Filters: search + mode only'],
    after:['Dense table by default (30+ rows visible)', 'Sort, saved filters, views (All / At risk / Today / Mine)', 'Bulk: assign, export, email', 'Card view as secondary option'],
    impact:'At 500–5,000 shipments/day, the list is the most used screen; it must prioritize scanning, not decoration.',
  },
  {
    area:'Dashboard — Hierarchy',
    severity:'high',
    title:'The most valuable block (Action Required) lives at the bottom',
    before:['Generic KPIs on top', '60vh map without useful filters', 'Action list and activity feed pushed to the bottom (480px)'],
    after:['Action Inbox TOP-LEFT, actionable inline', 'Compact KPIs with sparklines and drill-down', 'Map as secondary, filterable by mode / risk / customer'],
    impact:'The dashboard should answer "what do I need to handle now", not tell a story.',
  },
  {
    area:'Visual noise',
    severity:'medium',
    title:'Cinematic effects in operational software',
    before:['blur-[150px] orbs on every page', 'Floating HUD showing "Exfresso TMS v4.0.0-build.82"', 'hover:scale-110 rotate-6 on cards', 'Pulse on dots always active'],
    after:['Consistent, neutral backgrounds', 'Animations only when real state changes', 'Pulse reserved for active alerts'],
    impact:'By normalizing the pulse, real alerts recover their signal.',
  },
  {
    area:'Route Search',
    severity:'high',
    title:'7s theatrical loading and no post-result filters',
    before:['LOADING_DURATION = 7000ms hardcoded', 'Sort by 3 keys only', 'No CO₂, reliability, transshipments', 'Routes cannot be compared side-by-side'],
    after:['Immediate skeleton + result stream (<1s)', 'Filters: mode, transshipments, carriers, CO₂, reliability', 'Compare up to 3 routes', 'Contextual Cheapest/Fastest/Greenest badges'],
    impact:'Direct savings of minutes per quote × quotes/day.',
  },
  {
    area:'Accessibility',
    severity:'medium',
    title:'Contrast below WCAG AA',
    before:['text-on-surface-variant/40 over surface-container-low/40', 'Lots of decorative text at 40% opacity', 'Inconsistency: light topbar + dark rest of the app'],
    after:['Tokens with verified AA contrast', 'Metadata at 0.65 opacity minimum', 'Single coherent theme (light by default for ops)'],
    impact:'Sustained legibility during long shifts.',
  },
  {
    area:'Sidebar',
    severity:'low',
    title:'9 flat items without grouping',
    before:['Dashboard · Shipments · Route Search · Rate Cards · Network · Documents · Finance · Contacts · Settings'],
    after:['Operations / Commercial / Back office', 'Numeric badges (pending tasks)', 'Role visible in user footer'],
    impact:'The IA scales as the module grows without reorganizing.',
  },
  {
    area:'Shipment detail',
    severity:'medium',
    title:'Isolated timeline without map, docs or notes',
    before:['3.4KB timeline', 'No shipment map', 'No visible attached documents', 'No internal notes nor history'],
    after:['3-column layout: timeline · docs+notes · map+financials', 'Inline financial ledger', 'Comments with mentions', 'Document versioning'],
    impact:'The detail is the shipment\'s "war room"; today it\'s unarmed.',
  },
];

function SeverityDot({ sev }) {
  const map = { high:'bg-neg', medium:'bg-warn', low:'bg-ink-400' };
  return <span className={cx('w-2 h-2 rounded-full', map[sev])} />;
}

function FindingCard({ f }) {
  const [open, setOpen] = useState(false);
  return (
    <Card padded={false} className="overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full p-5 flex items-start gap-4 hover:bg-ink-25 transition-colors text-left">
        <div className="mt-1"><SeverityDot sev={f.severity} /></div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xs font-semibold uppercase tracking-wider text-ink-500">{f.area}</span>
            <Badge tone={f.severity==='high'?'neg':f.severity==='medium'?'warn':'ink'} size="xs">{f.severity.toUpperCase()}</Badge>
          </div>
          <h3 className="text-base font-semibold text-ink-900">{f.title}</h3>
          <p className="text-sm text-ink-500 mt-1">{f.impact}</p>
        </div>
        <Icon name={open ? 'expand_less' : 'expand_more'} size={20} className="text-ink-400 mt-1" />
      </button>
      {open && (
        <div className="border-t border-ink-100 grid grid-cols-2 divide-x divide-ink-100">
          <div className="p-5">
            <div className="text-2xs font-semibold uppercase tracking-wider text-neg mb-2 flex items-center gap-1.5">
              <Icon name="close" size={14} /> Today
            </div>
            <ul className="space-y-1.5">
              {f.before.map((b,i) => <li key={i} className="text-sm text-ink-700 flex gap-2"><span className="text-ink-300 mt-0.5">•</span><span>{b}</span></li>)}
            </ul>
          </div>
          <div className="p-5 bg-teal-50/30">
            <div className="text-2xs font-semibold uppercase tracking-wider text-teal mb-2 flex items-center gap-1.5">
              <Icon name="check" size={14} /> Proposal
            </div>
            <ul className="space-y-1.5">
              {f.after.map((b,i) => <li key={i} className="text-sm text-ink-800 flex gap-2"><span className="text-teal mt-0.5">•</span><span>{b}</span></li>)}
            </ul>
          </div>
        </div>
      )}
    </Card>
  );
}

function FindingsPage({ onNavigate }) {
  const high   = FINDINGS.filter(f => f.severity==='high').length;
  const medium = FINDINGS.filter(f => f.severity==='medium').length;
  const low    = FINDINGS.filter(f => f.severity==='low').length;
  const [activeTab, setActiveTab] = useState('findings');

  return (
    <div className="space-y-5">
      {/* Page tabs */}
      <div className="flex items-center gap-1 border-b border-ink-100 -mb-1">
        {[
          { id:'findings', label:'UX Findings', icon:'rule', count: high + medium + low },
          { id:'scope',    label:'Requirements Coverage', icon:'checklist', count: null },
        ].map(t => {
          const active = activeTab === t.id;
          return (
            <button key={t.id} onClick={() => setActiveTab(t.id)}
              className={cx('relative px-4 h-11 text-sm font-medium transition-colors inline-flex items-center gap-2',
                active ? 'text-teal' : 'text-ink-500 hover:text-ink-800')}>
              <Icon name={t.icon} size={16}/>
              {t.label}
              {t.count !== null && (
                <span className={cx('text-2xs px-1.5 py-0.5 rounded-md font-semibold',
                  active ? 'bg-teal/10 text-teal' : 'bg-ink-100 text-ink-500')}>{t.count}</span>
              )}
              {active && <span className="absolute left-0 right-0 -bottom-px h-0.5 bg-teal rounded-full"/>}
            </button>
          );
        })}
      </div>

      {activeTab === 'scope' && <ScopeMap />}
      {activeTab === 'findings' && <div className="space-y-6">
      {/* Intro */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-gradient-to-br from-navy to-navy-700 text-white rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-64 h-64 bg-teal/10 rounded-full blur-3xl -mr-20 -mt-20" />
          <div className="relative">
            <div className="flex items-center gap-2 text-2xs font-semibold uppercase tracking-wider text-teal-300 mb-2">
              <Icon name="rule" size={14} /> UX audit · exfresso-tms @ master
            </div>
            <h1 className="text-2xl font-bold mb-2 tracking-tight">Improvement areas detected in the TMS</h1>
            <p className="text-sm text-white/75 max-w-2xl mb-5 leading-relaxed">
              The product has a solid technical foundation (Next.js 16, shadcn/ui, Tailwind v4, Mapbox, React Query) and well-thought-out tokens, but the tone and density are optimized for a video demo, not for a dispatcher handling 500–5,000 shipments/day. I kept navy + teal and reorganized what slows down operators.
            </p>
            <div className="flex gap-2">
              <Button variant="primary" icon="visibility" onClick={() => onNavigate('dashboard')}>View proposal</Button>
              <Button variant="secondary" icon="open_in_new" onClick={() => window.open('https://github.com/jnegron07/exfresso-tms','_blank')} className="!bg-white/10 !text-white !ring-white/20 hover:!bg-white/15">Repo on GitHub</Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <Card className="flex items-center justify-between">
            <div>
              <div className="text-2xs uppercase tracking-wider text-ink-500 font-semibold">Critical</div>
              <div className="text-3xl font-bold text-ink-900 tabular mt-0.5">{high}</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-neg-50 text-neg flex items-center justify-center">
              <Icon name="priority_high" size={24} />
            </div>
          </Card>
          <Card className="flex items-center justify-between">
            <div>
              <div className="text-2xs uppercase tracking-wider text-ink-500 font-semibold">Important</div>
              <div className="text-3xl font-bold text-ink-900 tabular mt-0.5">{medium}</div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-warn-50 text-warn flex items-center justify-center">
              <Icon name="warning_amber" size={24} />
            </div>
          </Card>
        </div>
      </div>

      {/* Prototype index */}
      <Card padded={false}>
        <div className="p-5 border-b border-ink-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-ink-900">Redesigned screens in this prototype</h2>
            <p className="text-sm text-ink-500 mt-0.5">Interactive — navigate, filter, select and compare.</p>
          </div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-ink-100">
          {[
            { id:'dashboard', icon:'space_dashboard', title:'Dashboard', desc:'Priority Action Inbox + KPIs with sparklines + operational map with filters.' },
            { id:'shipments', icon:'local_shipping',  title:'Shipments', desc:'Dense table by default, saved filters, bulk actions, role-based views.' },
            { id:'routes',    icon:'alt_route',       title:'Route Search', desc:'Fast response, post-result filters, compare up to 3 routes.' },
          ].map(p => (
            <button key={p.id} onClick={() => onNavigate(p.id)} className="p-5 text-left hover:bg-ink-25 transition-colors group">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal flex items-center justify-center mb-3 group-hover:bg-teal group-hover:text-white transition-colors">
                <Icon name={p.icon} size={22} />
              </div>
              <div className="text-sm font-semibold text-ink-900 mb-1 flex items-center gap-1.5">{p.title} <Icon name="arrow_forward" size={14} className="text-ink-400 group-hover:text-teal group-hover:translate-x-0.5 transition-all" /></div>
              <p className="text-xs text-ink-500 leading-relaxed">{p.desc}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Findings */}
      <div>
        <SectionHeader
          title="Findings"
          subtitle={`${FINDINGS.length} areas — click to see before / after`}
          right={
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1.5 text-ink-600"><SeverityDot sev="high" /> Critical</span>
              <span className="flex items-center gap-1.5 text-ink-600"><SeverityDot sev="medium" /> Important</span>
              <span className="flex items-center gap-1.5 text-ink-600"><SeverityDot sev="low" /> Minor</span>
            </div>
          }
        />
        <div className="space-y-3">
          {FINDINGS.map((f, i) => <FindingCard key={i} f={f} />)}
        </div>
      </div>
      </div>} {/* end findings tab */}
    </div>
  );
}

Object.assign(window, { FindingsPage });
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

function ShipmentsPageInner({ onNavigate }) {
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
  return <ShipmentsPageInner onNavigate={onNavigate} />;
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

function ShipmentsPage({ onNavigate }) {
  return (
    <TwoVariantPage
      classicDesc="Standard table with sortable columns on every header, status and mode filters, CSV export."
      modernDesc="Work queues — filter by any dimension, claim shipments to prevent duplicate handling. Default: newest + biggest problems first (no manual sort). The system tells you what matters."
      ClassicView={ShipmentsClassic}
      ModernView={() => <ShipmentsModern onNavigate={onNavigate}/>}
    />
  );
}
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

function RouteSearchFull() {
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
  return <RouteSearchFull />;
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
// Transport Flow — 3 variants exploring end-to-end shipment lifecycle.
// Ocean / Air / Road mix. Artboards rendered inside a DesignCanvas.

// =========================================================================
// Shared flow model
// =========================================================================
const FLOW_STAGES = [
  { id:'quote',     label:'Quote',       icon:'request_quote',  desc:'Customer request → priced options' },
  { id:'book',      label:'Booked',      icon:'bookmark_added', desc:'Carrier confirmed, space held' },
  { id:'pickup',    label:'Pickup',      icon:'inventory_2',    desc:'At origin — picking up cargo' },
  { id:'transit',   label:'In Transit',  icon:'local_shipping', desc:'Moving to destination' },
  { id:'customs',   label:'Customs',     icon:'gavel',          desc:'Clearance at port of entry' },
  { id:'delivery',  label:'Delivery',    icon:'check_circle',   desc:'POD captured' },
  { id:'invoice',   label:'Invoiced',    icon:'receipt_long',   desc:'Billed and closed' },
];

// Mock shipments distributed across stages + modes. Used by all 3 variants.
const FLOW_SHIPMENTS = [
  // Quote stage
  { id:'SHP-100214', customer:'Fresh Market SA',   mode:'ocean', stage:'quote',    origin:'Shanghai',  destination:'Rotterdam',   value:18400, age:'2h',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'—',            eta:'May 18' },
  { id:'SHP-100220', customer:'Bistro Paris',      mode:'air',   stage:'quote',    origin:'Mexico City',destination:'Paris',      value:7200,  age:'5h',  owner:'L. García',  risk:null,      sla:'on-track',  carrier:'—',            eta:'Apr 28' },
  { id:'SHP-100232', customer:'Andes Exports',     mode:'road',  stage:'quote',    origin:'Santiago',  destination:'Buenos Aires',value:3100,  age:'1d',  owner:'J. Doe',     risk:'pricing', sla:'on-track',  carrier:'—',            eta:'Apr 30' },
  // Booked
  { id:'SHP-100198', customer:'Iberia Gourmet',    mode:'road',  stage:'book',     origin:'Barcelona', destination:'Madrid',      value:2400,  age:'3h',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'DB Schenker',  eta:'Apr 24' },
  { id:'SHP-100176', customer:'British Fresh',     mode:'ocean', stage:'book',     origin:'Shanghai',  destination:'Felixstowe',  value:24800, age:'6h',  owner:'L. García',  risk:null,      sla:'on-track',  carrier:'Hapag-Lloyd',  eta:'May 22' },
  // Pickup
  { id:'SHP-100145', customer:'Gulf Imports',      mode:'air',   stage:'pickup',   origin:'Mumbai',    destination:'Dubai',       value:9800,  age:'4h',  owner:'M. Chen',    risk:'docs',    sla:'at-risk',   carrier:'Emirates SkyCargo', eta:'Apr 22' },
  { id:'SHP-100132', customer:'EuroCold Chain',    mode:'road',  stage:'pickup',   origin:'Rotterdam', destination:'Berlin',      value:5200,  age:'2h',  owner:'J. Doe',     risk:null,      sla:'on-track',  carrier:'DHL Freight',  eta:'Apr 23' },
  // In Transit
  { id:'SHP-100098', customer:'Atlantic Traders',  mode:'ocean', stage:'transit',  origin:'Hamburg',   destination:'New York',    value:32600, age:'9d',  owner:'L. García',  risk:'delay',   sla:'at-risk',   carrier:'MSC',          eta:'Apr 22' },
  { id:'SHP-100087', customer:'Asia Tech Ltd',     mode:'air',   stage:'transit',  origin:'Frankfurt', destination:'Hong Kong',   value:14200, age:'8h',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'Cathay Cargo', eta:'Apr 22' },
  { id:'SHP-100081', customer:'Fresh Market SA',   mode:'ocean', stage:'transit',  origin:'Ningbo',    destination:'Rotterdam',   value:28900, age:'14d', owner:'L. García',  risk:null,      sla:'on-track',  carrier:'ONE Line',     eta:'Apr 29' },
  { id:'SHP-100066', customer:'Northwind Traders', mode:'air',   stage:'transit',  origin:'Singapore', destination:'Los Angeles', value:21400, age:'16h', owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'Singapore Cargo', eta:'Apr 21' },
  // Customs
  { id:'SHP-100042', customer:'Atlantic Traders',  mode:'ocean', stage:'customs',  origin:'Antwerp',   destination:'New York',    value:18200, age:'3h',  owner:'J. Doe',     risk:'customs', sla:'blocked',   carrier:'MSC',          eta:'Apr 23' },
  { id:'SHP-100038', customer:'Gulf Imports',      mode:'air',   stage:'customs',  origin:'Mumbai',    destination:'Dubai',       value:9600,  age:'5h',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'Emirates SkyCargo', eta:'Apr 21' },
  // Delivery
  { id:'SHP-100012', customer:'EuroCold Chain',    mode:'road',  stage:'delivery', origin:'Rotterdam', destination:'Berlin',      value:4800,  age:'1h',  owner:'J. Doe',     risk:null,      sla:'on-track',  carrier:'DHL Freight',  eta:'today' },
  { id:'SHP-100008', customer:'Bistro Paris',      mode:'air',   stage:'delivery', origin:'Mexico City',destination:'Paris',      value:6900,  age:'2h',  owner:'L. García',  risk:'pod',     sla:'at-risk',   carrier:'Air France Cargo', eta:'today' },
  // Invoiced
  { id:'SHP-099982', customer:'Iberia Gourmet',    mode:'road',  stage:'invoice',  origin:'Barcelona', destination:'Madrid',      value:2200,  age:'2d',  owner:'M. Chen',    risk:null,      sla:'on-track',  carrier:'DB Schenker',  eta:'—' },
  { id:'SHP-099968', customer:'Asia Tech Ltd',     mode:'air',   stage:'invoice',  origin:'Hong Kong', destination:'Frankfurt',   value:12800, age:'4d',  owner:'L. García',  risk:null,      sla:'on-track',  carrier:'Cathay Cargo', eta:'—' },
];

const FLOW_MODE_META = {
  ocean: { color:'#0D9488', bg:'bg-teal-50',  text:'text-teal',  icon:'directions_boat', label:'Ocean' },
  air:   { color:'#2563EB', bg:'bg-blue-50',  text:'text-blue-700', icon:'flight',       label:'Air' },
  road:  { color:'#7C3AED', bg:'bg-purple-50',text:'text-purple-700', icon:'local_shipping', label:'Road' },
};

const SLA_META = {
  'on-track': { color:'#059669', label:'On track', dot:'bg-pos', text:'text-pos' },
  'at-risk':  { color:'#B45309', label:'At risk',  dot:'bg-warn', text:'text-warn' },
  'blocked':  { color:'#DC2626', label:'Blocked',  dot:'bg-neg',  text:'text-neg' },
};

// =========================================================================
// Shared small bits
// =========================================================================
function FlowModeChip({ mode, size='sm' }) {
  const m = FLOW_MODE_META[mode];
  return (
    <span className={cx('inline-flex items-center gap-1 rounded font-semibold', m.bg, m.text, size==='xs' ? 'text-2xs px-1 py-0.5' : 'text-2xs px-1.5 py-0.5')}>
      <Icon name={m.icon} size={size==='xs' ? 10 : 12} />
      {m.label}
    </span>
  );
}

function SLADot({ sla }) {
  const s = SLA_META[sla];
  return (
    <span className={cx('inline-flex items-center gap-1 text-2xs font-semibold', s.text)}>
      <span className={cx('w-1.5 h-1.5 rounded-full', s.dot)} />
      {s.label}
    </span>
  );
}

// =========================================================================
// VARIANT A — Pipeline Board (Kanban by flow stage)
// =========================================================================
function ShipmentMiniCard({ s, onClick, claimed, onClaim }) {
  return (
    <div className={cx(
      'w-full text-left bg-white rounded-lg border p-2.5 transition-all group relative',
      s.risk && s.sla==='blocked' ? 'border-l-2 border-l-neg border-t-ink-100 border-r-ink-100 border-b-ink-100' :
      s.risk ? 'border-l-2 border-l-warn border-t-ink-100 border-r-ink-100 border-b-ink-100' : 'border-ink-100',
      claimed ? 'ring-2 ring-teal/30 bg-teal-50/30' : 'hover:border-ink-200 hover:shadow-sm'
    )}>
      {claimed && (
        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-teal text-white rounded-full flex items-center justify-center shadow-sm z-10">
          <Icon name="person" size={11}/>
        </div>
      )}
      <button onClick={onClick} className="w-full text-left">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="font-mono text-2xs font-bold text-ink-800 truncate">{s.id}</span>
              {s.risk && <Icon name={s.sla==='blocked' ? 'priority_high' : 'warning_amber'} size={12} className={s.sla==='blocked' ? 'text-neg' : 'text-warn'} />}
            </div>
            <div className="text-2xs text-ink-500 truncate">{s.customer}</div>
          </div>
          <FlowModeChip mode={s.mode} size="xs" />
          <span className="truncate">{s.origin}</span>
          <Icon name="arrow_forward" size={10} className="text-ink-300 flex-shrink-0" />
          <span className="truncate">{s.destination}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-2xs text-ink-500 tabular">${(s.value/1000).toFixed(1)}k</span>
          <span className="text-2xs text-ink-400">ETA {s.eta}</span>
        </div>
      </button>
      <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
        <button onClick={e => { e.stopPropagation(); onClaim(); }}
          className={cx('text-2xs font-semibold px-1.5 py-0.5 rounded flex items-center gap-0.5 transition-colors',
            claimed ? 'bg-teal/10 text-teal hover:bg-teal/20' : 'bg-ink-100 text-ink-600 hover:bg-ink-200')}>
          <Icon name={claimed ? 'person_off' : 'person_add'} size={11}/>
          {claimed ? 'Release' : 'Claim'}
        </button>
      </div>
    </div>
  );
}

function PipelineColumn({ stage, shipments, onOpenCard, claims, onClaim }) {
  const count = shipments.length;
  const atRisk = shipments.filter(s => s.sla !== 'on-track').length;
  const totalValue = shipments.reduce((a, s) => a + s.value, 0);
  return (
    <div className="flex-shrink-0 w-[260px] flex flex-col bg-ink-25 rounded-xl">
      <div className="px-3 pt-3 pb-2 border-b border-ink-100">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <Icon name={stage.icon} size={14} className="text-ink-500" />
            <span className="text-xs font-bold text-ink-800">{stage.label}</span>
            <span className="text-2xs bg-white rounded px-1.5 py-0.5 font-semibold text-ink-600 tabular">{count}</span>
          </div>
          <button className="text-ink-400 hover:text-ink-700 p-0.5 rounded hover:bg-white">
            <Icon name="add" size={14} />
          </button>
        </div>
        <div className="flex items-center justify-between text-2xs">
          <span className="text-ink-500">${(totalValue/1000).toFixed(0)}k total</span>
          {atRisk > 0 && (
            <span className="text-warn font-semibold flex items-center gap-0.5">
              <Icon name="warning_amber" size={11} />
              {atRisk} at risk
            </span>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scroll-thin px-2 py-2 space-y-2">
        {shipments.map(s => <ShipmentMiniCard key={s.id} s={s} onClick={() => onOpenCard(s)} claimed={claims?.has(s.id)} onClaim={() => onClaim(s.id)} />)}
        {count === 0 && (
          <div className="p-6 text-center">
            <div className="text-2xs text-ink-400">No shipments</div>
          </div>
        )}
      </div>
    </div>
  );
}

function VariantA_Pipeline() {
  const [modeFilter, setModeFilter] = useState('all');
  const [ownerFilter, setOwnerFilter] = useState('all');
  const [queueFilter, setQueueFilter] = useState('all'); // 'all' | 'mine' | 'unclaimed' | 'at-risk'
  const [selected, setSelected] = useState(null);
  const [claims, setClaims]   = useState(new Set(['SHP-100087','SHP-100066'])); // pre-claimed by current user

  const toggleClaim = (id) => {
    setClaims(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const shipments = FLOW_SHIPMENTS.filter(s =>
    (modeFilter === 'all' || s.mode === modeFilter) &&
    (ownerFilter === 'all' || s.owner === ownerFilter) &&
    (queueFilter === 'all' ||
     (queueFilter === 'mine'      && claims.has(s.id)) ||
     (queueFilter === 'unclaimed' && !claims.has(s.id)) ||
     (queueFilter === 'at-risk'   && s.sla !== 'on-track'))
  );
  const byStage = FLOW_STAGES.reduce((acc, st) => {
    acc[st.id] = shipments.filter(s => s.stage === st.id);
    return acc;
  }, {});

  const owners = [...new Set(FLOW_SHIPMENTS.map(s => s.owner))];

  return (
    <div className="bg-white rounded-xl border border-ink-100 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between flex-shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <h2 className="text-base font-semibold text-ink-900">Pipeline Board</h2>
            <Badge tone="teal" size="xs">Kanban</Badge>
          </div>
          <p className="text-xs text-ink-500">Drag shipments across stages · {shipments.length} visible of {FLOW_SHIPMENTS.length}</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Work queue tabs */}
          <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-lg">
            {[
              ['all','All queues','view_kanban'],
              ['mine','Mine','person'],
              ['unclaimed','Unclaimed','person_add'],
              ['at-risk','At risk','warning_amber'],
            ].map(([v,l,ic]) => (
              <button key={v} onClick={() => setQueueFilter(v)}
                className={cx('px-2 h-7 rounded-md text-2xs font-semibold transition-colors inline-flex items-center gap-1',
                  queueFilter===v ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                <Icon name={ic} size={12}/>{l}
                {v==='mine' && claims.size > 0 && <span className="bg-teal text-white rounded-full text-2xs w-4 h-4 flex items-center justify-center font-bold">{claims.size}</span>}
                {v==='at-risk' && <span className="bg-warn text-white rounded-full text-2xs w-4 h-4 flex items-center justify-center font-bold">{FLOW_SHIPMENTS.filter(s=>s.sla!=='on-track').length}</span>}
              </button>
            ))}
          </div>
          <div className="h-5 w-px bg-ink-200"/>
          {/* Mode filter */}
          <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-lg">
            {[
              ['all','All','public'],
              ['ocean','Ocean','directions_boat'],
              ['air','Air','flight'],
              ['road','Road','local_shipping'],
            ].map(([v,l,ic]) => (
              <button key={v} onClick={() => setModeFilter(v)}
                className={cx('px-2 h-7 rounded-md text-2xs font-medium transition-colors inline-flex items-center gap-1',
                  modeFilter===v ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500 hover:text-ink-800')}>
                <Icon name={ic} size={12}/>{l}
              </button>
            ))}
          </div>
          <select value={ownerFilter} onChange={e => setOwnerFilter(e.target.value)}
            className="h-7 bg-white border border-ink-200 rounded-md text-2xs px-2 text-ink-700">
            <option value="all">All owners</option>
            {owners.map(o => <option key={o} value={o}>{o}</option>)}
          </select>
          <Button variant="primary" size="sm" icon="add">New shipment</Button>
        </div>
      </div>

      {/* Board */}
      <div className="flex-1 min-h-0 overflow-x-auto bg-gradient-to-br from-ink-25 to-ink-50 p-3">
        <div className="flex gap-3 h-full min-w-min">
          {FLOW_STAGES.map(st => (
            <PipelineColumn key={st.id} stage={st} shipments={byStage[st.id]} onOpenCard={setSelected} claims={claims} onClaim={toggleClaim} />
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-ink-100 text-2xs text-ink-500 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <span>Pipeline value: <span className="font-semibold text-ink-800 tabular">${(shipments.reduce((a,s)=>a+s.value,0)/1000).toFixed(0)}k</span></span>
          <span>At risk: <span className="font-semibold text-warn tabular">{shipments.filter(s=>s.sla!=='on-track').length}</span></span>
        </div>
        <span className="text-ink-400">Tip: press <kbd className="bg-ink-100 border border-ink-200 rounded px-1 font-mono text-2xs">N</kbd> to create · hover a card for quick actions</span>
      </div>

      {selected && <ShipmentQuickPeek s={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function ShipmentQuickPeek({ s, onClose }) {
  return (
    <div className="fixed right-4 bottom-4 w-[340px] bg-white rounded-xl shadow-pop ring-1 ring-ink-100 z-50 animate-in slide-in-from-bottom-2">
      <div className="p-4 border-b border-ink-100 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="font-mono text-sm font-bold text-ink-900">{s.id}</span>
            <FlowModeChip mode={s.mode} size="xs" />
          </div>
          <div className="text-xs text-ink-600">{s.customer}</div>
        </div>
        <button onClick={onClose} className="text-ink-400 hover:text-ink-700 p-0.5 -mt-0.5 -mr-0.5">
          <Icon name="close" size={18} />
        </button>
      </div>
      <div className="p-4 space-y-3 text-xs">
        <div className="flex items-center gap-2 text-ink-700">
          <span className="truncate font-medium">{s.origin}</span>
          <Icon name="arrow_forward" size={14} className="text-ink-400" />
          <span className="truncate font-medium">{s.destination}</span>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="text-2xs uppercase text-ink-400 font-semibold">Carrier</div>
            <div className="text-ink-800 font-medium">{s.carrier}</div>
          </div>
          <div>
            <div className="text-2xs uppercase text-ink-400 font-semibold">ETA</div>
            <div className="text-ink-800 font-medium">{s.eta}</div>
          </div>
          <div>
            <div className="text-2xs uppercase text-ink-400 font-semibold">Value</div>
            <div className="text-ink-800 font-medium tabular">${s.value.toLocaleString()}</div>
          </div>
          <div>
            <div className="text-2xs uppercase text-ink-400 font-semibold">SLA</div>
            <div><SLADot sla={s.sla} /></div>
          </div>
        </div>
      </div>
      <div className="p-3 border-t border-ink-100 flex items-center gap-1.5">
        <Button variant="primary" size="sm" icon="open_in_full" className="flex-1">Open war room</Button>
        <IconButton icon="chat" size="sm" />
        <IconButton icon="more_horiz" size="sm" />
      </div>
    </div>
  );
}

Object.assign(window, { VariantA_Pipeline, FlowModeChip, SLADot, FLOW_STAGES, FLOW_MODE_META, FLOW_SHIPMENTS });
// Transport Flow — Variant B: Shipment War Room (redesigned)
// Single long-scroll screen (no tabs) — print-ready.
// Multi-leg state machine + real-time ledger + recost engine.
// Requirement: "Pantalla de Detalle Única — sin pestañas, apta para impresión"

const WR_LEGS = [
  { id:'leg-1', seq:1, label:'Origin Pickup',       mode:'road',  from:'Rotterdam Warehouse', to:'Rotterdam Port (RTM)',    carrier:'DHL Freight',        vehicle:'Truck MX-441',    etd:'Apr 05 07:00', eta:'Apr 05 09:30', actualEta:null,         status:'done',       docs:['CMR','Packing List'],  cost:420  },
  { id:'leg-2', seq:2, label:'Ocean Antwerp → NYC', mode:'ocean', from:'Rotterdam Port (RTM)', to:'Port of New York (NYC)', carrier:'MSC',                 vehicle:'Ever Given',      etd:'Apr 05 18:00', eta:'Apr 20 06:00', actualEta:'Apr 20 03:10', status:'done',      docs:['BL','Manifest'],       cost:11200 },
  { id:'leg-3', seq:3, label:'US Customs Clearance', mode:null,   from:'JFK Entry Point',     to:'JFK Customs Zone',       carrier:'Expeditors US',      vehicle:'—',               etd:'Apr 20 08:00', eta:'Apr 21 12:00', actualEta:null,         status:'blocked',    docs:['ISF','Commercial Invoice'], cost:850 },
  { id:'leg-4', seq:4, label:'Drayage JFK → Warehouse', mode:'road', from:'JFK Port',         to:'Atlantic Traders WH, NJ', carrier:'FastDrop LLC',       vehicle:'TBD',             etd:'Apr 21 14:00', eta:'Apr 22 09:00', actualEta:null,         status:'planned',    docs:['Delivery Order'],      cost:680  },
  { id:'leg-5', seq:5, label:'Final Mile',          mode:'road',  from:'Atlantic Traders WH', to:'End Customer, Newark',   carrier:'To be assigned',     vehicle:'—',               etd:'Apr 22 10:00', eta:'Apr 22 14:00', actualEta:null,         status:'planned',    docs:['POD'],                 cost:200  },
];

const WR_LEG_STATUS = {
  done:    { label:'Completed',    color:'#059669', bg:'bg-pos-50',  text:'text-pos',  icon:'check_circle' },
  active:  { label:'In Progress',  color:'#0D9488', bg:'bg-teal-50', text:'text-teal', icon:'radio_button_checked' },
  blocked: { label:'Blocked',      color:'#DC2626', bg:'bg-neg-50',  text:'text-neg',  icon:'cancel' },
  planned: { label:'Planned',      color:'#94A3B8', bg:'bg-ink-100', text:'text-ink-500', icon:'radio_button_unchecked' },
};

const WR_COST_ROWS = [
  { label:'Ocean freight (RTM → NYC)',  supplier:11200, billed:14200, category:'Freight' },
  { label:'Origin trucking',           supplier:420,   billed:580,   category:'Trucking' },
  { label:'US customs brokerage',      supplier:850,   billed:1100,  category:'Customs' },
  { label:'Drayage JFK → NJ',          supplier:680,   billed:880,   category:'Trucking' },
  { label:'Final mile delivery',       supplier:200,   billed:260,   category:'Trucking' },
  { label:'Documentation / misc',      supplier:180,   billed:240,   category:'Admin' },
];

function LegStatusChip({ status }) {
  const m = WR_LEG_STATUS[status];
  return (
    <span className={cx('inline-flex items-center gap-1 rounded-md text-2xs font-semibold px-2 py-0.5', m.bg, m.text)}>
      <Icon name={m.icon} size={11}/>
      {m.label}
    </span>
  );
}

function LegCard({ leg, isLast }) {
  const [open, setOpen] = useState(leg.status === 'blocked' || leg.status === 'active');
  const st = WR_LEG_STATUS[leg.status];
  const modeIcon = leg.mode ? (FLOW_MODE_META[leg.mode]?.icon || 'local_shipping') : 'gavel';
  const modeColor = leg.mode ? (FLOW_MODE_META[leg.mode]?.color || '#6B7A99') : '#6B7A99';
  const isLate = leg.actualEta && new Date(leg.actualEta) > new Date(leg.eta);

  return (
    <div className="relative">
      {/* Connector line */}
      {!isLast && (
        <div className="absolute left-[19px] top-10 bottom-0 w-0.5 bg-ink-200 z-0"/>
      )}
      <div className={cx(
        'relative z-10 rounded-xl border overflow-hidden transition-all',
        leg.status === 'blocked' ? 'border-neg/40 shadow-sm' :
        leg.status === 'done'    ? 'border-ink-100 bg-ink-25/50' :
        'border-ink-200 bg-white shadow-sm'
      )}>
        {/* Leg header */}
        <button onClick={() => setOpen(!open)} className="w-full p-4 flex items-start gap-3 text-left hover:bg-ink-25/60 transition-colors">
          {/* Mode icon */}
          <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ring-4 ring-white shadow-sm"
            style={{background: st.color}}>
            <Icon name={leg.status === 'blocked' ? 'priority_high' : modeIcon} size={18} className="text-white"/>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-2xs font-black text-ink-400 uppercase tracking-wider">Leg {leg.seq}</span>
              <span className="text-sm font-bold text-ink-900">{leg.label}</span>
              <LegStatusChip status={leg.status}/>
              {leg.status === 'blocked' && (
                <span className="text-2xs font-semibold text-neg bg-neg/10 px-2 py-0.5 rounded-full ring-1 ring-neg/20">
                  Action required
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 text-xs text-ink-600">
              <span className="font-medium truncate">{leg.from}</span>
              <Icon name="arrow_forward" size={13} className="text-ink-300 flex-shrink-0"/>
              <span className="font-medium truncate">{leg.to}</span>
            </div>
            <div className="flex items-center gap-4 mt-1 text-2xs text-ink-500">
              <span className="flex items-center gap-1"><Icon name="directions_boat" size={11}/>{leg.carrier}</span>
              <span className="flex items-center gap-1"><Icon name="directions_car" size={11}/>{leg.vehicle}</span>
              <span className="flex items-center gap-1">
                <Icon name="event" size={11}/>ETD {leg.etd}
              </span>
              <span className={cx('flex items-center gap-1', isLate ? 'text-neg font-semibold' : '')}>
                <Icon name="schedule" size={11}/>ETA {leg.eta}
                {isLate && <span className="text-neg">(+1d delay)</span>}
              </span>
            </div>
          </div>
          <Icon name={open ? 'expand_less' : 'expand_more'} size={18} className="text-ink-400 flex-shrink-0 mt-1"/>
        </button>

        {/* Expanded body */}
        {open && (
          <div className="border-t border-ink-100">
            {leg.status === 'blocked' && (
              <div className="mx-4 mt-4 p-3 rounded-lg bg-neg/5 border border-neg/20">
                <div className="flex items-start gap-2.5">
                  <Icon name="priority_high" size={18} className="text-neg flex-shrink-0 mt-0.5"/>
                  <div>
                    <div className="text-sm font-bold text-neg mb-1">Customs hold — Missing commercial invoice</div>
                    <p className="text-xs text-ink-700 mb-3">US Customs requires a commercial invoice within <strong>48 hours</strong> or the container moves to bonded warehouse at $180/day.</p>
                    <div className="flex gap-2 flex-wrap">
                      <Button size="sm" variant="primary" icon="upload_file">Upload invoice</Button>
                      <Button size="sm" variant="secondary" icon="mail">Email customer</Button>
                      <Button size="sm" variant="ghost" icon="support_agent">Call broker</Button>
                      <Button size="sm" variant="ghost" icon="schedule">Update ETA</Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-3 gap-4 p-4">
              {/* Carrier + vehicle */}
              <div>
                <div className="text-2xs uppercase font-semibold text-ink-500 tracking-wider mb-2">Carrier</div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-ink-500">Company</span><span className="font-medium text-ink-800">{leg.carrier}</span></div>
                  <div className="flex justify-between"><span className="text-ink-500">Vehicle / vessel</span><span className="font-medium text-ink-800">{leg.vehicle}</span></div>
                  <div className="flex justify-between"><span className="text-ink-500">Carrier cost</span><span className="font-semibold text-ink-800 tabular">${leg.cost.toLocaleString()}</span></div>
                </div>
              </div>

              {/* Timeline */}
              <div>
                <div className="text-2xs uppercase font-semibold text-ink-500 tracking-wider mb-2">Schedule</div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-ink-500">ETD</span><span className="font-medium text-ink-800 tabular">{leg.etd}</span></div>
                  <div className="flex justify-between"><span className="text-ink-500">ETA</span><span className={cx('font-medium tabular', isLate ? 'text-neg' : 'text-ink-800')}>{leg.eta}</span></div>
                  {leg.actualEta && <div className="flex justify-between"><span className="text-ink-500">Actual arrival</span><span className="font-medium text-ink-800 tabular">{leg.actualEta}</span></div>}
                  <div className="flex justify-between pt-1 mt-1 border-t border-ink-100">
                    <span className="text-ink-500">Date propagation</span>
                    <button className="text-teal text-2xs font-semibold hover:underline flex items-center gap-0.5">
                      <Icon name="sync" size={11}/>Re-calculate
                    </button>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div>
                <div className="text-2xs uppercase font-semibold text-ink-500 tracking-wider mb-2">Documents</div>
                <div className="space-y-1">
                  {leg.docs.map((doc, i) => {
                    const isMissing = doc === 'Commercial Invoice';
                    return (
                      <div key={i} className={cx('flex items-center gap-1.5 text-xs py-0.5', isMissing ? 'text-neg font-semibold' : 'text-ink-700')}>
                        <Icon name={isMissing ? 'error' : 'check_circle'} size={13}
                          className={isMissing ? 'text-neg' : 'text-pos'}/>
                        {doc}
                        {isMissing && <button className="ml-auto text-2xs text-neg font-bold hover:underline">Upload</button>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function WarRoomLedger() {
  const [recosting, setRecosting] = useState(false);
  const [recosted, setRecosted]   = useState(false);
  const [variance, setVariance]   = useState(null);

  const runRecost = () => {
    setRecosting(true);
    setTimeout(() => {
      setRecosting(false);
      setRecosted(true);
      setVariance({ label:'Current market rates are +4.2% above quoted cost', delta: +480 });
    }, 1400);
  };

  const totalSupplier = WR_COST_ROWS.reduce((a, r) => a + r.supplier, 0);
  const totalBilled   = WR_COST_ROWS.reduce((a, r) => a + r.billed, 0);
  const margin        = totalBilled - totalSupplier;
  const marginPct     = ((margin / totalBilled) * 100).toFixed(1);

  return (
    <div className="rounded-xl border border-ink-100 bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="account_balance" size={18} className="text-ink-500"/>
          <h3 className="text-sm font-bold text-ink-900">Financial Ledger</h3>
          <Badge tone="teal" size="xs">Real-time</Badge>
        </div>
        <div className="flex items-center gap-2">
          {recosted && variance && (
            <div className="flex items-center gap-1.5 text-xs text-warn font-semibold bg-warn/10 px-2.5 py-1 rounded-lg">
              <Icon name="trending_up" size={14}/>
              +${variance.delta} vs quoted ({variance.label.split('are ')[1]?.split(' above')[0]})
            </div>
          )}
          <Button
            size="sm"
            variant={recosted ? 'secondary' : 'ghost'}
            icon={recosting ? 'sync' : 'currency_exchange'}
            onClick={runRecost}
            disabled={recosting}
          >
            {recosting ? 'Running…' : recosted ? 'Recost again' : 'Run Recost'}
          </Button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-ink-25 border-b border-ink-100">
              <th className="px-4 py-2.5 text-left font-semibold text-ink-500 uppercase text-2xs tracking-wider">Line item</th>
              <th className="px-4 py-2.5 text-left font-semibold text-ink-500 uppercase text-2xs tracking-wider">Category</th>
              <th className="px-4 py-2.5 text-right font-semibold text-ink-500 uppercase text-2xs tracking-wider">Supplier cost</th>
              <th className="px-4 py-2.5 text-right font-semibold text-ink-500 uppercase text-2xs tracking-wider">Customer billed</th>
              <th className="px-4 py-2.5 text-right font-semibold text-ink-500 uppercase text-2xs tracking-wider">Margin</th>
              {recosted && <th className="px-4 py-2.5 text-right font-semibold text-warn uppercase text-2xs tracking-wider">Market rate</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {WR_COST_ROWS.map((row, i) => {
              const rowMargin = row.billed - row.supplier;
              const rowMarginPct = ((rowMargin / row.billed) * 100).toFixed(0);
              const marketRate = recosted ? Math.round(row.supplier * 1.042) : null;
              const isAbove = marketRate && marketRate > row.supplier;
              return (
                <tr key={i} className="hover:bg-ink-25/50">
                  <td className="px-4 py-2.5 text-ink-800">{row.label}</td>
                  <td className="px-4 py-2.5">
                    <span className="text-2xs bg-ink-100 text-ink-600 px-2 py-0.5 rounded font-medium">{row.category}</span>
                  </td>
                  <td className="px-4 py-2.5 text-right tabular text-ink-800">${row.supplier.toLocaleString()}</td>
                  <td className="px-4 py-2.5 text-right tabular font-semibold text-ink-900">${row.billed.toLocaleString()}</td>
                  <td className="px-4 py-2.5 text-right tabular text-pos font-semibold">
                    +{rowMarginPct}%
                  </td>
                  {recosted && (
                    <td className={cx('px-4 py-2.5 text-right tabular font-semibold', isAbove ? 'text-warn' : 'text-pos')}>
                      ${marketRate?.toLocaleString()}
                      {isAbove && <Icon name="arrow_upward" size={11} className="text-warn ml-0.5"/>}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="bg-ink-25 border-t-2 border-ink-200">
              <td className="px-4 py-3 font-bold text-ink-900" colSpan={2}>Total</td>
              <td className="px-4 py-3 text-right tabular font-bold text-ink-900">${totalSupplier.toLocaleString()}</td>
              <td className="px-4 py-3 text-right tabular font-bold text-ink-900">${totalBilled.toLocaleString()}</td>
              <td className="px-4 py-3 text-right tabular font-bold text-pos">${margin.toLocaleString()} · {marginPct}%</td>
              {recosted && (
                <td className="px-4 py-3 text-right tabular font-bold text-warn">
                  ${(totalSupplier * 1.042).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
                </td>
              )}
            </tr>
          </tfoot>
        </table>
      </div>
      {recosted && (
        <div className="px-5 py-3 border-t border-ink-100 bg-warn/5 flex items-center justify-between">
          <div className="flex items-start gap-2 text-xs text-ink-700">
            <Icon name="info" size={16} className="text-warn flex-shrink-0 mt-0.5"/>
            <span>Market rates are <strong>4.2% above</strong> your quoted cost. Consider adjusting supplier contract or margin target for next renewal.</span>
          </div>
          <Button size="sm" variant="ghost" icon="edit_note">Add note</Button>
        </div>
      )}
    </div>
  );
}

function VariantB_WarRoom() {
  const s = {
    id:'SHP-100042', customer:'Atlantic Traders', mode:'ocean',
    origin:'Antwerp, BE', destination:'New York, US',
    value:18200, carrier:'MSC', vessel:'Ever Given', blNumber:'MSC-BL-2024-7821',
    etaOriginal:'Apr 22', eta:'Apr 23', weight:'28,400 kg', volume:'38 m³',
    incoterm:'CIF', owner:'J. Doe', status:'customs',
  };

  return (
    <div className="bg-white rounded-xl border border-ink-100 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Sticky header */}
      <div className="px-5 py-3 border-b border-ink-100 flex items-center justify-between flex-shrink-0 bg-white">
        <div className="flex items-center gap-3 min-w-0">
          <button className="text-ink-400 hover:text-ink-800">
            <Icon name="arrow_back" size={18}/>
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-0.5">
              <h2 className="font-mono text-base font-bold text-ink-900">{s.id}</h2>
              <FlowModeChip mode={s.mode}/>
              <Badge tone="neg" size="xs">
                <Icon name="priority_high" size={10}/> Customs hold — Leg 3
              </Badge>
              <Badge tone="teal" size="xs">
                <Icon name="print" size={10}/> Print-ready
              </Badge>
            </div>
            <div className="text-xs text-ink-500">
              {s.customer} · BL {s.blNumber} · {s.origin} → {s.destination} · Owner: {s.owner}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0">
          <Button size="sm" variant="ghost" icon="share">Share</Button>
          <Button size="sm" variant="ghost" icon="print">Print</Button>
          <Button size="sm" variant="secondary" icon="mail">Email customer</Button>
          <Button size="sm" variant="primary" icon="upload_file">Upload doc</Button>
        </div>
      </div>

      {/* Single scroll content */}
      <div className="flex-1 overflow-y-auto scroll-thin">
        <div className="max-w-[1100px] mx-auto px-6 py-6 space-y-8">

          {/* ── Agentic Issue Banner ── */}
          <div className="rounded-xl border-2 border-neg/30 bg-neg/5 p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-9 h-9 rounded-full bg-neg text-white flex items-center justify-center flex-shrink-0">
                  <Icon name="priority_high" size={20}/>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-neg">Action required: Customs hold — Leg 3</span>
                    <Badge tone="neg" size="xs">Blocking delivery</Badge>
                  </div>
                  <p className="text-xs text-ink-700 mb-2">
                    US Customs flagged missing <strong>Commercial Invoice</strong> at JFK. Broker holding clearance slot until <strong>18:00 ET today</strong>. After that: bonded warehouse at $180/day.
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Button size="sm" variant="primary" icon="upload_file">Upload invoice</Button>
                    <Button size="sm" variant="secondary" icon="mail">Email customer</Button>
                    <Button size="sm" variant="ghost" icon="support_agent">Call broker</Button>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-1.5 flex-shrink-0">
                <button className="text-2xs text-ink-500 hover:text-ink-800 flex items-center gap-1 px-2 py-1 rounded border border-ink-200 bg-white hover:bg-ink-50 transition-colors font-medium">
                  <Icon name="snooze" size={13}/> Snooze 24h
                </button>
                <button className="text-2xs text-ink-400 hover:text-ink-600 flex items-center gap-1 px-2 py-1 rounded hover:bg-ink-50 transition-colors">
                  <Icon name="close" size={13}/> Dismiss
                </button>
              </div>
            </div>
          </div>

          {/* ── Section 1: Key info + live position ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="info" size={14}/> Overview
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[
                { label:'Cargo value', value:`$${s.value.toLocaleString()}`, icon:'payments', sub:'CIF' },
                { label:'Weight / Volume', value:s.weight, icon:'scale', sub:s.volume },
                { label:'ETA (updated)', value:s.eta, icon:'schedule', sub:`Original: ${s.etaOriginal} (+1d)`, warn:true },
                { label:'Progress', value:'62%', icon:'timeline', sub:'Leg 2 of 5 done' },
              ].map((k, i) => (
                <div key={i} className={cx('p-4 rounded-xl border', k.warn ? 'bg-warn/5 border-warn/30' : 'bg-white border-ink-100')}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon name={k.icon} size={16} className={k.warn ? 'text-warn' : 'text-ink-500'}/>
                    <span className="text-2xs text-ink-500 font-semibold uppercase tracking-wider">{k.label}</span>
                  </div>
                  <div className={cx('text-xl font-bold tabular', k.warn ? 'text-warn' : 'text-ink-900')}>{k.value}</div>
                  <div className="text-2xs text-ink-500 mt-0.5">{k.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Section 2: Leg-by-leg state machine ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Icon name="account_tree" size={14}/> Multi-leg lifecycle · {WR_LEGS.length} legs
              </div>
              <button className="flex items-center gap-1 text-teal text-2xs font-semibold hover:text-teal/80">
                <Icon name="sync" size={12}/> Propagate dates
              </button>
            </div>
            <div className="space-y-3">
              {WR_LEGS.map((leg, i) => (
                <LegCard key={leg.id} leg={leg} isLast={i === WR_LEGS.length - 1}/>
              ))}
            </div>
          </div>

          {/* ── Section 3: Financial ledger ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="account_balance" size={14}/> Financial ledger
            </div>
            <WarRoomLedger/>
          </div>

          {/* ── Show Quotes (expanded from ledger) ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="format_list_bulleted" size={14}/> Show quotes — carriers who quoted this route
            </div>
            <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-ink-25 border-b border-ink-100">
                    <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Carrier</th>
                    <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Mode</th>
                    <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Quoted</th>
                    <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Transit</th>
                    <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Status</th>
                    <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {[
                    { carrier:'MSC', mode:'ocean', price:11200, days:22, status:'booked', badge:'booked' },
                    { carrier:'CMA CGM', mode:'ocean', price:10800, days:24, status:'available', badge:null },
                    { carrier:'Hapag-Lloyd', mode:'ocean', price:12100, days:21, status:'available', badge:'fastest' },
                    { carrier:'ONE Line', mode:'ocean', price:10200, days:26, status:'available', badge:'cheapest' },
                    { carrier:'SQ Cargo (via air)', mode:'air', price:24500, days:2, status:'available', badge:'fastest-overall' },
                  ].map((q, i) => (
                    <tr key={i} className={cx('hover:bg-ink-25/50', q.status==='booked' && 'bg-teal-50/30')}>
                      <td className="px-4 py-2.5 font-semibold text-ink-800">{q.carrier}</td>
                      <td className="px-4 py-2.5">
                        <span className="text-2xs bg-ink-100 text-ink-600 px-1.5 py-0.5 rounded capitalize">{q.mode}</span>
                      </td>
                      <td className="px-4 py-2.5 text-right tabular font-semibold text-ink-900">${q.price.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-right tabular text-ink-700">{q.days}d</td>
                      <td className="px-4 py-2.5 text-right">
                        {q.badge === 'booked' ? <Badge tone="teal" size="xs">Booked</Badge> :
                         q.badge === 'fastest' ? <Badge tone="info" size="xs">Fastest sea</Badge> :
                         q.badge === 'cheapest' ? <Badge tone="pos" size="xs">Cheapest</Badge> :
                         q.badge === 'fastest-overall' ? <Badge tone="info" size="xs">Fastest overall</Badge> :
                         <span className="text-2xs text-ink-500">Available</span>}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        {q.status !== 'booked' && (
                          <Button size="sm" variant="ghost" icon="swap_horiz">Rebook</Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Section 4: Activity + notes inline ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="history" size={14}/> Activity & notes
            </div>
            <div className="bg-white rounded-xl border border-ink-100 divide-y divide-ink-100">
              {[
                { icon:'priority_high', bg:'bg-neg/10', text:'text-neg', who:'System',  when:'3h ago',       msg:'Customs hold triggered at JFK. Missing: Commercial Invoice.',                          pub:false, system:true },
                { icon:'chat',         bg:'bg-ink-100', text:'text-ink-600', who:'M. Chen', when:'2h ago',  msg:'US broker confirmed they can hold clearance slot until 18:00 ET today.',            pub:false, system:false },
                { icon:'public',       bg:'bg-teal-50', text:'text-teal',    who:'J. Doe',  when:'2h ago',  msg:'Update for Atlantic Traders: Customs hold in progress. Invoice being prepared.',   pub:true,  system:false },
                { icon:'mail',         bg:'bg-blue-50', text:'text-blue-700',who:'J. Doe',  when:'2h ago',  msg:'Emailed Atlantic Traders AP. Invoice expected by 16:00.',                          pub:false, system:false },
                { icon:'description',  bg:'bg-teal-50', text:'text-teal',    who:'J. Doe',  when:'yesterday',msg:'Uploaded Packing List v2 to Leg 3 documents.',                                   pub:false, system:false },
                { icon:'flag',         bg:'bg-pos-50',  text:'text-pos',     who:'System',  when:'Apr 20',  msg:'Leg 2 complete — Ever Given arrived JFK. Starting Leg 3.',                        pub:false, system:true },
                { icon:'schedule',     bg:'bg-warn/10', text:'text-warn',    who:'System',  when:'Apr 15',  msg:'ETA updated: Apr 22 → Apr 23 (+1 day). Weather delay Atlantic crossing.',         pub:false, system:true },
              ].map((a, i) => (
                <div key={i} className={cx('px-5 py-3 flex items-start gap-3 hover:bg-ink-25/40 transition-colors group', a.pub && 'bg-teal-50/20')}>
                  <div className={cx('w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5', a.bg)}>
                    <Icon name={a.icon} size={14} className={a.text}/>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-ink-800 flex items-start gap-2 flex-wrap">
                      <span><span className="font-semibold">{a.who}</span> {a.msg}</span>
                      {a.pub && <span className="inline-flex items-center gap-0.5 text-2xs text-teal font-semibold bg-teal-50 px-1.5 py-0.5 rounded ring-1 ring-teal/20 flex-shrink-0"><Icon name="public" size={10}/>Visible to customer</span>}
                    </div>
                    <div className="text-2xs text-ink-400 mt-0.5">{a.when}</div>
                  </div>
                  {!a.system && (
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-2xs text-ink-500 hover:text-teal font-medium px-2 py-0.5 rounded hover:bg-teal-50 flex items-center gap-0.5 flex-shrink-0">
                      <Icon name={a.pub ? 'lock' : 'public'} size={11}/>
                      {a.pub ? 'Make private' : 'Publish'}
                    </button>
                  )}
                </div>
              ))}
              {/* Note composer with public/private */}
              <div className="px-5 py-3 bg-ink-25/40 space-y-2">
                <textarea placeholder="Add a note or @mention someone…"
                  className="w-full px-3 py-2 text-xs border border-ink-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal resize-none" rows={2}/>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-xs cursor-pointer select-none">
                    <div className="w-8 h-4 rounded-full bg-ink-200 relative flex items-center">
                      <div className="w-3 h-3 rounded-full bg-white shadow absolute left-0.5 transition-all"/>
                    </div>
                    <span className="text-ink-500">Visible to customer</span>
                    <Icon name="lock" size={12} className="text-ink-400"/>
                  </label>
                  <div className="flex items-center gap-1.5">
                    <IconButton icon="attach_file" size="sm"/>
                    <Button size="sm" variant="ghost" icon="send">Post note</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── Section 5: Parties ── */}
          <div>
            <div className="text-xs uppercase font-bold text-ink-500 tracking-wider mb-3 flex items-center gap-2">
              <Icon name="group" size={14}/> Parties
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[
                { name:'Atlantic Traders', role:'Customer', icon:'group', color:'bg-teal-50 text-teal' },
                { name:'MSC Line',         role:'Ocean carrier', icon:'directions_boat', color:'bg-blue-50 text-blue-700' },
                { name:'Expeditors US',    role:'Customs broker', icon:'gavel', color:'bg-purple-50 text-purple-700' },
                { name:'FastDrop LLC',     role:'Final drayage', icon:'local_shipping', color:'bg-amber-50 text-amber-700' },
              ].map((p, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-ink-100">
                  <div className={cx('w-9 h-9 rounded-lg flex items-center justify-center', p.color)}>
                    <Icon name={p.icon} size={18}/>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-ink-900 truncate">{p.name}</div>
                    <div className="text-2xs text-ink-500">{p.role}</div>
                    {p.role === 'Ocean carrier' && (
                      <div className="text-2xs text-teal font-medium mt-0.5 flex items-center gap-1">
                        <Icon name="location_on" size={10}/> NJ local office: +1 (201) 555-0142
                      </div>
                    )}
                    {p.role === 'Final drayage' && (
                      <div className="text-2xs text-ink-400 mt-0.5 flex items-center gap-1">
                        <Icon name="location_on" size={10}/> Matched to Newark, NJ delivery address
                      </div>
                    )}
                  </div>
                  <div className="flex gap-1">
                    {p.role === 'Ocean carrier' && (
                      <Button size="sm" variant="ghost" icon="replay">Redispatch</Button>
                    )}
                    <IconButton icon="open_in_new" size="sm"/>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

Object.assign(window, { VariantB_WarRoom });
// Transport Flow — Variant C: Dispatch Console
// Left: unassigned loads. Right: available carriers. Center: matching canvas.

const DC_LOADS = [
  { id:'LD-4421', customer:'Fresh Market SA',  mode:'road',  from:'Barcelona', to:'Madrid',     pickup:'Tomorrow 08:00', weight:'12t',   type:'Reefer',   urgency:'standard', aiScore:null },
  { id:'LD-4438', customer:'Gulf Imports',     mode:'air',   from:'Frankfurt', to:'Dubai',      pickup:'Today 18:00',    weight:'2.4t',  type:'General',  urgency:'urgent',   aiScore:null, flagged:'high-value' },
  { id:'LD-4452', customer:'Atlantic Traders', mode:'road',  from:'Rotterdam', to:'Berlin',     pickup:'Apr 23 06:00',   weight:'8t',    type:'Dry',      urgency:'standard', aiScore:null },
  { id:'LD-4460', customer:'British Fresh',    mode:'road',  from:'Felixstowe',to:'London',     pickup:'Tomorrow 14:00', weight:'22t',   type:'Reefer',   urgency:'standard', aiScore:null },
  { id:'LD-4472', customer:'Iberia Gourmet',   mode:'road',  from:'Lisbon',    to:'Porto',      pickup:'Apr 24 10:00',   weight:'6t',    type:'Dry',      urgency:'flex',     aiScore:null },
];

const DC_CARRIERS = [
  { id:'C-01', name:'DB Schenker',     mode:'road',  rating:4.8, reliability:97, capacity:3, rate:'$2,100-2,400', lanes:['EU-ES','EU-DE'], active:true,  badge:'preferred' },
  { id:'C-02', name:'DHL Freight',     mode:'road',  rating:4.6, reliability:94, capacity:5, rate:'$1,900-2,200', lanes:['EU-wide'],       active:true,  badge:'preferred' },
  { id:'C-03', name:'FastDrop LLC',    mode:'road',  rating:4.2, reliability:88, capacity:2, rate:'$1,700-2,000', lanes:['UK','EU-NL'],    active:true,  badge:null },
  { id:'C-04', name:'Emirates SkyCargo',mode:'air',  rating:4.9, reliability:98, capacity:1, rate:'$8,400-9,200', lanes:['ME','APAC'],     active:true,  badge:'preferred' },
  { id:'C-05', name:'Lufthansa Cargo', mode:'air',   rating:4.7, reliability:95, capacity:2, rate:'$7,800-8,600', lanes:['EU-ME','EU-APAC'], active:true, badge:null },
  { id:'C-06', name:'Ruben Transport', mode:'road',  rating:3.9, reliability:82, capacity:1, rate:'$1,500-1,800', lanes:['IB'],            active:false, badge:'new' },
];

// Computed: suggested matches per load — for visualizing "AI assist"
const DC_MATCHES = {
  'LD-4421': [{ id:'C-01', score:94 }, { id:'C-02', score:86 }, { id:'C-06', score:71 }],
  'LD-4438': [{ id:'C-04', score:96 }, { id:'C-05', score:91 }],
  'LD-4452': [{ id:'C-02', score:92 }, { id:'C-01', score:88 }, { id:'C-03', score:74 }],
  'LD-4460': [{ id:'C-03', score:90 }, { id:'C-02', score:84 }],
  'LD-4472': [{ id:'C-01', score:82 }, { id:'C-06', score:80 }, { id:'C-02', score:77 }],
};

function DispatchLoadCard({ load, selected, onSelect, assigned }) {
  const m = FLOW_MODE_META[load.mode];
  const urgencyMap = {
    urgent:   { text:'text-neg', bg:'bg-neg/10', label:'Urgent' },
    standard: { text:'text-ink-500', bg:'bg-ink-100', label:'Std' },
    flex:     { text:'text-pos', bg:'bg-pos/10', label:'Flex' },
  };
  const u = urgencyMap[load.urgency];
  return (
    <button
      onClick={onSelect}
      className={cx(
        'w-full text-left bg-white rounded-lg border p-3 transition-all relative',
        selected ? 'border-teal ring-2 ring-teal/20 shadow-pop' :
        assigned ? 'border-pos/40 bg-pos/5 opacity-75' :
        'border-ink-100 hover:border-ink-300 hover:shadow-sm'
      )}
    >
      {assigned && (
        <div className="absolute top-2 right-2 bg-pos text-white rounded-full w-5 h-5 flex items-center justify-center">
          <Icon name="check" size={12}/>
        </div>
      )}
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="font-mono text-xs font-bold text-ink-900">{load.id}</span>
            <FlowModeChip mode={load.mode} size="xs"/>
          </div>
          <div className="text-2xs text-ink-500 truncate">{load.customer}</div>
        </div>
        <span className={cx('text-2xs font-semibold px-1.5 py-0.5 rounded', u.text, u.bg)}>
          {u.label}
        </span>
      </div>
      <div className="flex items-center gap-1 text-xs text-ink-700 font-medium mb-1.5">
        <span className="truncate">{load.from}</span>
        <Icon name="arrow_forward" size={10} className="text-ink-300"/>
        <span className="truncate">{load.to}</span>
      </div>
      <div className="flex items-center justify-between text-2xs text-ink-500">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-0.5"><Icon name="schedule" size={10}/>{load.pickup}</span>
          <span>·</span>
          <span>{load.weight}</span>
          <span>·</span>
          <span>{load.type}</span>
        </div>
      </div>
      {load.flagged && (
        <div className="mt-1.5 flex items-center gap-1 text-2xs text-warn font-semibold">
          <Icon name="local_offer" size={10}/>
          High-value — insurance required
        </div>
      )}
    </button>
  );
}

function DispatchCarrierCard({ carrier, onAssign, matchScore, selectedLoad }) {
  const m = FLOW_MODE_META[carrier.mode];
  const modeMatches = !selectedLoad || selectedLoad.mode === carrier.mode;
  const scoreColor = !matchScore ? '' :
    matchScore >= 90 ? 'text-pos bg-pos/10 ring-pos/30' :
    matchScore >= 80 ? 'text-teal bg-teal-50 ring-teal/30' :
    'text-warn bg-warn/10 ring-warn/30';

  return (
    <div className={cx(
      'bg-white rounded-lg border p-3 transition-all',
      !modeMatches && selectedLoad ? 'opacity-40' : '',
      matchScore ? 'border-teal/40 shadow-sm' : 'border-ink-100 hover:border-ink-200',
      !carrier.active && 'bg-ink-25 opacity-60'
    )}>
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 mb-0.5">
            <span className="text-xs font-bold text-ink-900 truncate">{carrier.name}</span>
            {carrier.badge === 'preferred' && (
              <span className="text-2xs font-semibold text-teal bg-teal-50 px-1 rounded ring-1 ring-teal/30">★</span>
            )}
            {carrier.badge === 'new' && (
              <span className="text-2xs font-semibold text-blue-700 bg-blue-50 px-1 rounded">NEW</span>
            )}
          </div>
          <div className="flex items-center gap-2 text-2xs text-ink-500">
            <FlowModeChip mode={carrier.mode} size="xs"/>
            <span className="flex items-center gap-0.5">
              <Icon name="star" size={10} className="text-amber-500"/>
              {carrier.rating}
            </span>
            <span>{carrier.reliability}% on-time</span>
          </div>
        </div>
        {matchScore && (
          <span className={cx('text-2xs font-bold px-1.5 py-0.5 rounded ring-1 tabular', scoreColor)}>
            {matchScore}% match
          </span>
        )}
      </div>

      <div className="space-y-1 text-2xs mb-2.5">
        <div className="flex justify-between">
          <span className="text-ink-500">Capacity today</span>
          <span className="flex items-center gap-0.5 font-medium text-ink-800">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={cx('w-1.5 h-3 rounded-sm', i < carrier.capacity ? 'bg-teal' : 'bg-ink-100')} />
            ))}
            <span className="ml-1 tabular">{carrier.capacity}/5</span>
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-ink-500">Rate range</span>
          <span className="font-medium text-ink-800 tabular">{carrier.rate}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-ink-500">Lanes</span>
          <span className="font-medium text-ink-800 truncate">{carrier.lanes.join(', ')}</span>
        </div>
      </div>

      {selectedLoad && modeMatches ? (
        <Button variant="primary" size="sm" className="w-full" icon="link" onClick={onAssign}>
          Assign to {selectedLoad.id}
        </Button>
      ) : (
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" size="sm" icon="mail" className="flex-1">RFQ</Button>
          <IconButton icon="visibility" size="sm"/>
        </div>
      )}
    </div>
  );
}

function VariantC_Dispatch() {
  const [selectedLoadId, setSelectedLoadId] = useState('LD-4421');
  const [assignments, setAssignments] = useState({});  // loadId -> carrierId
  const [modeFilter, setModeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('ai');
  const [aiAssist, setAiAssist] = useState(true);

  const selectedLoad = DC_LOADS.find(l => l.id === selectedLoadId);
  const matches = selectedLoad ? DC_MATCHES[selectedLoad.id] || [] : [];
  const matchMap = matches.reduce((a, m) => (a[m.id] = m.score, a), {});

  const filteredCarriers = DC_CARRIERS.filter(c =>
    modeFilter === 'all' ? true : c.mode === modeFilter
  );
  const sortedCarriers = [...filteredCarriers].sort((a, b) => {
    if (sortBy === 'ai' && selectedLoad && aiAssist) {
      return (matchMap[b.id] || 0) - (matchMap[a.id] || 0);
    }
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'reliability') return b.reliability - a.reliability;
    return 0;
  });

  const visibleLoads = DC_LOADS;

  function assign(carrierId) {
    setAssignments(a => ({ ...a, [selectedLoadId]: carrierId }));
    // advance to next unassigned load
    const nextIdx = visibleLoads.findIndex(l => l.id === selectedLoadId) + 1;
    for (let i = nextIdx; i < visibleLoads.length + nextIdx; i++) {
      const wrap = i % visibleLoads.length;
      const l = visibleLoads[wrap];
      if (!assignments[l.id] && l.id !== selectedLoadId) {
        setSelectedLoadId(l.id);
        break;
      }
    }
  }

  const assignedCount = Object.keys(assignments).length;
  const totalRevenue = Object.entries(assignments).reduce((a, [loadId, cId]) => {
    const l = DC_LOADS.find(x => x.id === loadId);
    return a + (l ? (l.weight.includes('t') ? parseInt(l.weight) * 200 : 2000) : 0);
  }, 0);

  return (
    <div className="bg-white rounded-xl border border-ink-100 shadow-sm overflow-hidden flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-3 border-b border-ink-100 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold text-ink-900">Dispatch Console</h2>
              <Badge tone="teal" size="xs">Matcher</Badge>
            </div>
            <p className="text-xs text-ink-500">Click a load, then assign a carrier · {visibleLoads.length - assignedCount} pending / {assignedCount} assigned</p>
          </div>
          {/* AI assist toggle */}
          <label className="flex items-center gap-2 px-3 h-9 rounded-lg bg-teal-50 border border-teal/30 cursor-pointer">
            <Icon name="auto_awesome" size={14} className="text-teal"/>
            <span className="text-xs font-semibold text-teal">AI assist</span>
            <div className={cx('w-8 h-4 rounded-full transition-colors relative', aiAssist ? 'bg-teal' : 'bg-ink-200')}
              onClick={(e) => { e.preventDefault(); setAiAssist(!aiAssist); }}>
              <div className={cx('absolute top-0.5 w-3 h-3 rounded-full bg-white shadow transition-all', aiAssist ? 'left-4' : 'left-0.5')}/>
            </div>
          </label>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="text-xs text-ink-500">Est. revenue: <span className="font-bold text-pos tabular">${totalRevenue.toLocaleString()}</span></div>
          <div className="h-4 w-px bg-ink-200"/>
          {/* Round-robin indicator */}
          <div className="flex items-center gap-1.5 text-xs text-ink-600 bg-ink-50 border border-ink-200 rounded-lg px-2.5 py-1.5">
            <Icon name="autorenew" size={14} className="text-teal"/>
            <span>Round-robin: <span className="font-semibold text-ink-800">M. Chen</span></span>
            <span className="text-ink-400">→ next</span>
            <span className="font-semibold text-ink-800">L. García</span>
          </div>
          <Button variant="ghost" size="sm" icon="filter_list">Filters</Button>
          <Button variant="primary" size="sm" icon="bolt" disabled={assignedCount === 0}>Dispatch {assignedCount}</Button>
        </div>
      </div>

      {/* 3 columns */}
      <div className="flex-1 min-h-0 grid grid-cols-[320px_1fr_340px] divide-x divide-ink-100">
        {/* LEFT — loads */}
        <div className="flex flex-col min-h-0 bg-ink-25/40">
          <div className="px-4 py-3 border-b border-ink-100 flex items-center justify-between flex-shrink-0">
            <div>
              <div className="text-xs uppercase font-semibold text-ink-500 tracking-wider">Unassigned loads</div>
              <div className="text-2xs text-ink-400 mt-0.5">{visibleLoads.filter(l=>!assignments[l.id]).length} waiting</div>
            </div>
            <IconButton icon="add" size="sm"/>
          </div>
          <div className="flex-1 overflow-y-auto scroll-thin p-3 space-y-2">
            {visibleLoads.map(l => (
              <DispatchLoadCard
                key={l.id}
                load={l}
                selected={l.id === selectedLoadId}
                onSelect={() => setSelectedLoadId(l.id)}
                assigned={!!assignments[l.id]}
              />
            ))}
          </div>
        </div>

        {/* CENTER — match canvas */}
        <div className="flex flex-col min-h-0">
          {selectedLoad ? (
            <>
              <div className="px-5 py-4 border-b border-ink-100 bg-gradient-to-r from-teal-50/50 to-transparent">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xs font-semibold uppercase tracking-wider text-ink-500">Selected load</span>
                  <span className="font-mono text-sm font-bold text-ink-900">{selectedLoad.id}</span>
                  <FlowModeChip mode={selectedLoad.mode}/>
                  {assignments[selectedLoad.id] && (
                    <Badge tone="pos" size="xs">
                      <Icon name="check_circle" size={10}/>
                      Assigned to {DC_CARRIERS.find(c => c.id === assignments[selectedLoad.id])?.name}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex-1">
                    <div className="text-2xs text-ink-500">Origin</div>
                    <div className="font-semibold text-ink-900">{selectedLoad.from}</div>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <svg viewBox="0 0 200 40" className="w-full max-w-[220px] h-10">
                      <circle cx="15" cy="20" r="4" fill="#0D9488"/>
                      <circle cx="185" cy="20" r="4" fill="#FFB454"/>
                      <path d="M15 20 Q100 5 185 20" fill="none" stroke="#0D9488" strokeWidth="1.5" strokeDasharray="3 3"/>
                      <g transform="translate(100, 12)">
                        <rect x="-18" y="-1" width="36" height="6" rx="2" fill="white" stroke="#CBD5E1"/>
                        <text x="0" y="3.5" fontSize="5" textAnchor="middle" fill="#475569" fontWeight="600">ROUTE</text>
                      </g>
                    </svg>
                  </div>
                  <div className="flex-1 text-right">
                    <div className="text-2xs text-ink-500">Destination</div>
                    <div className="font-semibold text-ink-900">{selectedLoad.to}</div>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-5 gap-3 text-xs pt-3 border-t border-ink-100">
                  <div>
                    <div className="text-2xs text-ink-500">Pickup</div>
                    <div className="font-semibold text-ink-800">{selectedLoad.pickup}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-ink-500">Weight</div>
                    <div className="font-semibold text-ink-800 tabular">{selectedLoad.weight}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-ink-500">Type</div>
                    <div className="font-semibold text-ink-800">{selectedLoad.type}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-ink-500">Customer</div>
                    <div className="font-semibold text-ink-800 truncate">{selectedLoad.customer}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-ink-500">Priority</div>
                    <div className="font-semibold text-ink-800 capitalize">{selectedLoad.urgency}</div>
                  </div>
                </div>
              </div>

              {/* AI Top suggestions */}
              {aiAssist && matches.length > 0 && (
                <div className="px-5 pt-4 pb-2">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon name="auto_awesome" size={14} className="text-teal"/>
                    <span className="text-xs uppercase font-semibold text-teal tracking-wider">Top suggestions</span>
                  </div>
                  <div className="bg-gradient-to-br from-teal-50 via-white to-white border border-teal/30 rounded-lg p-3">
                    <div className="text-2xs text-ink-600 mb-2">Ranked by lane history, on-time %, capacity and rate fit.</div>
                    <div className="space-y-2">
                      {matches.slice(0, 3).map(match => {
                        const c = DC_CARRIERS.find(x => x.id === match.id);
                        return (
                          <div key={match.id} className="flex items-center gap-3 bg-white p-2 rounded-md border border-ink-100">
                            <div className="w-8 h-8 rounded-full bg-ink-100 flex items-center justify-center flex-shrink-0">
                              <Icon name={FLOW_MODE_META[c.mode].icon} size={14} className="text-ink-600"/>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-xs font-bold text-ink-900">{c.name}</span>
                                <span className={cx(
                                  'text-2xs font-bold px-1.5 rounded tabular',
                                  match.score >= 90 ? 'bg-pos/15 text-pos' :
                                  match.score >= 80 ? 'bg-teal/15 text-teal' : 'bg-warn/15 text-warn'
                                )}>{match.score}%</span>
                              </div>
                              <div className="text-2xs text-ink-500">
                                {c.reliability}% on-time · {c.rate} · {c.capacity}/5 capacity
                              </div>
                            </div>
                            <Button size="sm" variant={match.score >= 90 ? 'primary' : 'ghost'} icon="bolt" onClick={() => assign(c.id)}>
                              Assign
                            </Button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* Why this match — inline reasoning */}
              {aiAssist && matches.length > 0 && (
                <div className="px-5 pb-4">
                  <details className="group">
                    <summary className="cursor-pointer text-2xs text-ink-500 font-semibold flex items-center gap-1 hover:text-ink-800">
                      <Icon name="expand_more" size={14} className="group-open:rotate-180 transition-transform"/>
                      Why these carriers?
                    </summary>
                    <div className="mt-2 p-3 bg-ink-25 rounded-lg text-2xs text-ink-700 space-y-1">
                      <div className="flex items-start gap-1.5"><Icon name="check" size={11} className="text-pos mt-0.5"/><span><b>{DC_CARRIERS.find(c => c.id === matches[0].id).name}</b> ran this lane 14 times in Q1 with 98% on-time.</span></div>
                      <div className="flex items-start gap-1.5"><Icon name="check" size={11} className="text-pos mt-0.5"/><span>Rate falls inside your target band ({selectedLoad.urgency === 'urgent' ? '+12% premium accepted' : 'baseline'}).</span></div>
                      <div className="flex items-start gap-1.5"><Icon name="check" size={11} className="text-pos mt-0.5"/><span>Reefer capacity confirmed for pickup window.</span></div>
                      <div className="flex items-start gap-1.5"><Icon name="info" size={11} className="text-ink-400 mt-0.5"/><span>Current fuel surcharge: +3.2% (factored in).</span></div>
                    </div>
                  </details>
                </div>
              )}
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center p-8">
              <div>
                <Icon name="swipe" size={48} className="mx-auto text-ink-300 mb-3"/>
                <div className="text-sm font-semibold text-ink-700">Select a load to begin matching</div>
                <div className="text-xs text-ink-500 mt-1">Pick a card from the left column.</div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — carriers */}
        <div className="flex flex-col min-h-0 bg-ink-25/40">
          <div className="px-4 py-3 border-b border-ink-100 flex-shrink-0">
            <div className="flex items-center justify-between mb-2">
              <div className="text-xs uppercase font-semibold text-ink-500 tracking-wider">Carriers</div>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                className="h-6 text-2xs border border-ink-200 bg-white rounded px-1.5 text-ink-700">
                <option value="ai">AI rank</option>
                <option value="rating">By rating</option>
                <option value="reliability">By reliability</option>
              </select>
            </div>
            <div className="flex items-center gap-0.5 p-0.5 bg-ink-100 rounded-md">
              {[['all','All','public'],['ocean','Ocean','directions_boat'],['air','Air','flight'],['road','Road','local_shipping']].map(([v,l,ic]) => (
                <button key={v} onClick={() => setModeFilter(v)}
                  className={cx(
                    'flex-1 h-6 rounded text-2xs font-medium inline-flex items-center justify-center gap-0.5 transition-colors',
                    modeFilter===v ? 'bg-white text-ink-900 shadow-sm' : 'text-ink-500'
                  )}>
                  <Icon name={ic} size={10}/>
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 overflow-y-auto scroll-thin p-3 space-y-2">
            {sortedCarriers.map(c => (
              <DispatchCarrierCard
                key={c.id}
                carrier={c}
                matchScore={matchMap[c.id]}
                selectedLoad={selectedLoad}
                onAssign={() => assign(c.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { VariantC_Dispatch });
// Transport Flow — Variant D: Customer Portal
// Simpler, customer-facing view. Leads with "Run a price" CTA.
// Shows: needs attention | delivering today | recent bookings
// Individual shipment: milestones (bottom-up), docs (filtered), ledger (no costs), pay-now

const PORTAL_SHIPMENTS = [
  // Needs attention
  { id:'SHP-100042', ref:'MSC-BL-2024-7821', mode:'ocean', customer:'Atlantic Traders', origin:'Antwerp', destination:'New York', eta:'Apr 23', status:'customs', attention:'Upload commercial invoice by 18:00 ET or bonded warehouse ($180/day).',  docsNeeded:['Commercial Invoice'], value:14200, paid:false  },
  { id:'SHP-100502', ref:'AWB-3812-LAX',     mode:'air',   customer:'Atlantic Traders', origin:'Frankfurt', destination:'Los Angeles', eta:'Apr 24', status:'pickup', attention:'Cargo pickup tomorrow 08:00 — confirm warehouse access.',                docsNeeded:['Pickup Authorization'], value:8600, paid:false },
  // Delivering today
  { id:'SHP-100012', ref:'CMR-902-BER',      mode:'road',  customer:'Atlantic Traders', origin:'Rotterdam', destination:'Berlin',      eta:'Today 15:30', status:'delivery', attention:null, docsNeeded:[], value:4800, paid:true  },
  { id:'SHP-100008', ref:'AWB-2211-CDG',     mode:'air',   customer:'Atlantic Traders', origin:'Mexico City', destination:'Paris',    eta:'Today 18:00', status:'delivery', attention:'POD required upon delivery.', docsNeeded:['POD'], value:6900, paid:false },
  // Recent
  { id:'SHP-099982', ref:'CMR-800-MAD',      mode:'road',  customer:'Atlantic Traders', origin:'Lisbon', destination:'Madrid',        eta:'Apr 20',      status:'delivered',attention:null, docsNeeded:[], value:2200, paid:true  },
  { id:'SHP-099968', ref:'AWB-1900-FRA',     mode:'air',   customer:'Atlantic Traders', origin:'Hong Kong', destination:'Frankfurt',  eta:'Apr 19',      status:'delivered',attention:null, docsNeeded:[], value:12800, paid:true  },
];

const PORTAL_MILESTONES = [
  { label:'Shipment delivered', done:false, current:false, date:'Expected Apr 23' },
  { label:'Final mile pickup',  done:false, current:false, date:'Scheduled Apr 22' },
  { label:'Customs clearance',  done:false, current:true,  date:'In progress · Blocked', warn:true },
  { label:'Arrived at port',    done:true,  current:false, date:'Apr 20 · 03:10' },
  { label:'Departed origin',    done:true,  current:false, date:'Apr 05 · 18:00' },
  { label:'Booking confirmed',  done:true,  current:false, date:'Apr 03 · 15:22' },
];

const PORTAL_MODE_META = {
  ocean: { icon:'directions_boat', color:'#0D9488', bg:'bg-teal-50 text-teal' },
  air:   { icon:'flight',          color:'#2563EB', bg:'bg-blue-50 text-blue-700' },
  road:  { icon:'local_shipping',  color:'#7C3AED', bg:'bg-purple-50 text-purple-700' },
};

function PortalShipmentRow({ s, onOpen }) {
  const m = PORTAL_MODE_META[s.mode];
  return (
    <button onClick={() => onOpen(s)} className="w-full text-left bg-white rounded-xl border border-ink-100 p-4 hover:border-ink-200 hover:shadow-sm transition-all group">
      <div className="flex items-start gap-3">
        <div className={cx('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', m.bg)}>
          <Icon name={m.icon} size={18}/>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className="font-mono text-sm font-bold text-ink-900">{s.id}</span>
            <span className="text-2xs text-ink-400 font-mono">{s.ref}</span>
            {s.attention && <span className="text-2xs font-semibold text-neg bg-neg/10 px-1.5 py-0.5 rounded ring-1 ring-neg/20">Action required</span>}
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-700 mb-1.5">
            <span>{s.origin}</span>
            <Icon name="arrow_forward" size={12} className="text-ink-300"/>
            <span>{s.destination}</span>
            <span className="text-ink-400">·</span>
            <span className="font-medium">ETA {s.eta}</span>
          </div>
          {s.attention && (
            <div className="flex items-start gap-1.5 text-2xs text-neg">
              <Icon name="warning_amber" size={12} className="flex-shrink-0 mt-0.5"/>
              <span>{s.attention}</span>
            </div>
          )}
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span className="text-sm font-semibold text-ink-800 tabular">${s.value.toLocaleString()}</span>
          {!s.paid && s.status !== 'delivery' && s.status !== 'customs' && (
            <Button size="sm" variant="primary" icon="credit_card">Pay now</Button>
          )}
          {s.docsNeeded.length > 0 && (
            <Button size="sm" variant="secondary" icon="upload_file">Upload docs</Button>
          )}
          {s.status === 'delivered' && s.paid && (
            <Badge tone="pos" size="xs"><Icon name="check" size={10}/>Paid</Badge>
          )}
        </div>
      </div>
    </button>
  );
}

function PortalShipmentDetail({ s, onClose }) {
  const [activeView, setActiveView] = useState('tracking');
  if (!s) return null;
  const m = PORTAL_MODE_META[s.mode];
  const ledger = [
    { label:'Ocean freight',        amount:8900 },
    { label:'Origin handling',      amount:1200 },
    { label:'Customs brokerage',    amount:1100 },
    { label:'Destination trucking', amount:1800 },
    { label:'Documentation',        amount:240 },
    { label:'Service fee',          amount:960 },
  ];
  const total = ledger.reduce((a, r) => a + r.amount, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      style={{background:'rgba(15,18,38,0.5)', backdropFilter:'blur(4px)'}}
      onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-pop w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="px-5 py-4 border-b border-ink-100 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-base font-bold text-ink-900">{s.id}</span>
              <div className={cx('flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded', m.bg)}>
                <Icon name={m.icon} size={13}/> {s.mode.charAt(0).toUpperCase()+s.mode.slice(1)}
              </div>
              {s.attention && <Badge tone="neg" size="xs"><Icon name="priority_high" size={10}/>Action needed</Badge>}
            </div>
            <div className="text-xs text-ink-500">{s.origin} → {s.destination} · ETA {s.eta}</div>
          </div>
          <div className="flex items-center gap-1.5">
            {!s.paid && <Button size="sm" variant="primary" icon="credit_card">Pay ${s.value.toLocaleString()}</Button>}
            {s.docsNeeded.length > 0 && <Button size="sm" variant="secondary" icon="upload_file">Upload docs</Button>}
            <IconButton icon="share" size="sm"/>
            <IconButton icon="close" size="sm" onClick={onClose}/>
          </div>
        </div>

        {/* Action banner */}
        {s.attention && (
          <div className="mx-4 mt-4 p-3 rounded-xl bg-neg/5 border border-neg/20 flex items-start gap-3">
            <Icon name="priority_high" size={18} className="text-neg flex-shrink-0 mt-0.5"/>
            <div className="flex-1">
              <div className="text-sm font-semibold text-neg mb-1">Action required</div>
              <p className="text-xs text-ink-700">{s.attention}</p>
              {s.docsNeeded.map(d => (
                <div key={d} className="mt-2">
                  <Button size="sm" variant="primary" icon="upload_file">Upload {d}</Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* View toggle */}
        <div className="px-4 pt-3 border-b border-ink-100 flex items-center gap-0.5">
          {[['tracking','Tracking','timeline'], ['docs','Documents','folder'], ['ledger','Invoice','receipt_long']].map(([v,l,ic]) => (
            <button key={v} onClick={() => setActiveView(v)}
              className={cx('px-3 h-9 text-sm font-semibold inline-flex items-center gap-1.5 border-b-2 -mb-px transition-colors',
                activeView===v ? 'border-teal text-teal' : 'border-transparent text-ink-500 hover:text-ink-800')}>
              <Icon name={ic} size={14}/>{l}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto scroll-thin p-5">
          {/* Tracking — bottom-up milestones (UPS style) */}
          {activeView === 'tracking' && (
            <div>
              <div className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-4">
                Shipment progress
              </div>
              {/* Progress bar */}
              <div className="mb-5">
                <div className="flex items-center justify-between text-2xs text-ink-500 mb-1.5">
                  <span>Booking confirmed</span><span>Delivered</span>
                </div>
                <div className="h-2 bg-ink-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-teal to-warn" style={{width:'62%'}}/>
                </div>
                <div className="text-center mt-1 text-2xs font-semibold text-teal">62% complete</div>
              </div>
              <div className="space-y-0">
                {PORTAL_MILESTONES.map((m, i) => (
                  <div key={i} className="relative flex items-start gap-3 pb-4 last:pb-0">
                    {i < PORTAL_MILESTONES.length - 1 && (
                      <div className="absolute left-4 top-8 bottom-0 w-0.5 bg-ink-200"/>
                    )}
                    <div className={cx(
                      'relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ring-4 ring-white',
                      m.warn    ? 'bg-neg text-white' :
                      m.current ? 'bg-teal text-white' :
                      m.done    ? 'bg-pos text-white' : 'bg-ink-100 text-ink-400'
                    )}>
                      <Icon name={m.warn ? 'warning_amber' : m.done || m.current ? 'check' : 'radio_button_unchecked'} size={16}/>
                    </div>
                    <div className="flex-1 pt-1">
                      <div className={cx('text-sm font-semibold', m.warn ? 'text-neg' : m.current ? 'text-teal' : m.done ? 'text-ink-900' : 'text-ink-500')}>{m.label}</div>
                      <div className="text-xs text-ink-500 mt-0.5">{m.date}</div>
                      {m.warn && (
                        <div className="mt-2">
                          <Button size="sm" variant="primary" icon="upload_file">Upload invoice</Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 p-3 bg-ink-25 rounded-lg border border-ink-100">
                <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-ink-700">
                  <Icon name="support_agent" size={14}/> Carrier contact
                </div>
                <div className="text-xs text-ink-700"><strong>MSC — NJ local office</strong></div>
                <div className="text-xs text-ink-500">+1 (201) 555-0142 · msc-newjersey@msc.com</div>
                <div className="flex items-center gap-1.5 mt-2">
                  <Button size="sm" variant="ghost" icon="call">Call</Button>
                  <Button size="sm" variant="ghost" icon="mail">Email</Button>
                </div>
              </div>
            </div>
          )}

          {/* Documents */}
          {activeView === 'docs' && (
            <div>
              <div className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3">Documents</div>
              <div className="space-y-2">
                {[
                  { name:'Bill of Lading', status:'available', size:'1.2 MB' },
                  { name:'Packing List', status:'available', size:'84 KB' },
                  { name:'Certificate of Origin', status:'available', size:'240 KB' },
                  { name:'Commercial Invoice', status:'missing', size:'Required by customs' },
                  { name:'Insurance Certificate', status:'available', size:'120 KB' },
                ].map((d, i) => {
                  const missing = d.status === 'missing';
                  return (
                    <div key={i} className={cx('flex items-center gap-3 p-3 rounded-lg border', missing ? 'bg-neg/5 border-neg/30' : 'bg-white border-ink-100')}>
                      <Icon name={missing ? 'upload_file' : 'description'} size={18} className={missing ? 'text-neg' : 'text-ink-500'}/>
                      <div className="flex-1 min-w-0">
                        <div className={cx('text-sm font-medium', missing ? 'text-neg' : 'text-ink-800')}>{d.name}</div>
                        <div className="text-2xs text-ink-500">{d.size}</div>
                      </div>
                      {missing ? (
                        <Button size="sm" variant="primary" icon="upload">Upload</Button>
                      ) : (
                        <Button size="sm" variant="ghost" icon="download">Download</Button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Notes published to portal (public only) */}
              <div className="mt-5">
                <div className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-2">Updates from ops team</div>
                <div className="space-y-2">
                  <div className="p-3 bg-white rounded-lg border border-ink-100">
                    <div className="text-xs font-semibold text-ink-800 mb-0.5">J. Doe · 2h ago</div>
                    <div className="text-xs text-ink-700">Customs hold in progress. Commercial invoice has been requested from your team — please upload as soon as possible to avoid storage fees.</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Invoice / ledger (customer-facing, no supplier costs) */}
          {activeView === 'ledger' && (
            <div>
              <div className="text-xs font-semibold text-ink-500 uppercase tracking-wider mb-3">Invoice</div>
              {!s.paid && (
                <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-amber-800">Invoice due</div>
                    <div className="text-xs text-amber-700">INV-2024-1882 · Issued Apr 21</div>
                  </div>
                  <Button variant="primary" size="md" icon="credit_card">Pay ${total.toLocaleString()} now</Button>
                </div>
              )}
              <div className="bg-white rounded-xl border border-ink-100 overflow-hidden">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-ink-25 border-b border-ink-100">
                      <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Service</th>
                      <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink-100">
                    {ledger.map((row, i) => (
                      <tr key={i} className="hover:bg-ink-25/50">
                        <td className="px-4 py-2.5 text-ink-800">{row.label}</td>
                        <td className="px-4 py-2.5 text-right tabular font-medium text-ink-900">${row.amount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-ink-200 bg-ink-25">
                      <td className="px-4 py-3 text-sm font-bold text-ink-900">Total</td>
                      <td className="px-4 py-3 text-right tabular text-sm font-bold text-ink-900">${total.toLocaleString()} USD</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              {!s.paid && (
                <div className="mt-3">
                  <Button variant="primary" size="lg" icon="credit_card" className="w-full justify-center">
                    Pay ${total.toLocaleString()} with card
                  </Button>
                  <p className="text-2xs text-ink-400 text-center mt-1.5">Secured by Stripe · Terms accepted Apr 3, 2026</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function VariantD_Portal() {
  const [showQuote, setShowQuote] = useState(false);
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [quoteOrigin, setQuoteOrigin] = useState('');
  const [quoteDest, setQuoteDest]   = useState('');

  const attention  = PORTAL_SHIPMENTS.filter(s => s.attention);
  const delivering = PORTAL_SHIPMENTS.filter(s => s.eta.startsWith('Today'));
  const recent     = PORTAL_SHIPMENTS.filter(s => s.status === 'delivered');

  return (
    <div className="bg-gradient-to-br from-navy via-navy-700 to-[#0F2040] rounded-xl overflow-hidden flex flex-col h-full">
      {/* Portal topbar */}
      <div className="px-6 py-4 flex items-center justify-between border-b border-white/8">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 288.07 288.07" className="w-8 h-8">
            <path fill="#ffffff" fillRule="evenodd" d="M144.04,0C64.49,0,0,64.49,0,144.04s64.49,144.04,144.04,144.04,144.04-64.49,144.04-144.04S223.58,0,144.04,0Z"/>
            <circle cx="144.04" cy="144.04" r="16.76" fill="#3b82f6"/>
          </svg>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-white tracking-tight">exfresso</div>
            <div className="text-2xs text-white/40 uppercase tracking-wider">Customer Portal</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative text-white/70 hover:text-white transition-colors">
            <Icon name="notifications" size={20}/>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-neg ring-2 ring-navy"/>
          </button>
          <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center text-white text-xs font-bold">AT</div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto scroll-thin">
        {/* Run a price — hero CTA */}
        {!showQuote ? (
          <div className="px-6 pt-8 pb-6">
            <div className="text-white/60 text-sm mb-1">Good morning, Atlantic Traders</div>
            <h1 className="text-2xl font-bold text-white tracking-tight mb-4">Ship something today?</h1>
            <button
              onClick={() => setShowQuote(true)}
              className="w-full py-5 rounded-2xl bg-gradient-to-br from-teal to-teal/80 text-white font-bold text-lg hover:from-teal/90 hover:to-teal/70 transition-all shadow-xl shadow-teal/30 flex items-center justify-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon name="request_quote" size={22}/>
              </div>
              Run a price
              <Icon name="arrow_forward" size={20} className="group-hover:translate-x-1 transition-transform"/>
            </button>
          </div>
        ) : (
          <div className="px-6 pt-6 pb-4">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-4 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold">Get a quote</h2>
                <button onClick={() => setShowQuote(false)} className="text-white/50 hover:text-white"><Icon name="close" size={18}/></button>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <input value={quoteOrigin} onChange={e => setQuoteOrigin(e.target.value)} placeholder="Origin city or port code"
                  className="flex-1 h-10 px-3 text-sm bg-white/10 border border-white/15 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-teal/60 focus:ring-1 focus:ring-teal/40"/>
                <button className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center hover:bg-white/15">
                  <Icon name="swap_horiz" size={18} className="text-white/70"/>
                </button>
                <input value={quoteDest} onChange={e => setQuoteDest(e.target.value)} placeholder="Destination city or port code"
                  className="flex-1 h-10 px-3 text-sm bg-white/10 border border-white/15 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-teal/60 focus:ring-1 focus:ring-teal/40"/>
              </div>
              <button className="w-full h-10 bg-teal rounded-lg text-white font-bold text-sm hover:bg-teal/90 transition-colors flex items-center justify-center gap-2">
                <Icon name="search" size={18}/>Search routes
              </button>
            </div>
          </div>
        )}

        <div className="px-6 pb-8 space-y-6">
          {/* Needs attention */}
          {attention.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Icon name="priority_high" size={16} className="text-neg"/>
                <h2 className="text-sm font-bold text-white">Needs your attention</h2>
                <span className="text-2xs bg-neg/20 text-neg-100 px-1.5 py-0.5 rounded font-semibold">{attention.length}</span>
              </div>
              <div className="space-y-2">
                {attention.map(s => <PortalShipmentRow key={s.id} s={s} onOpen={setSelectedShipment}/>)}
              </div>
            </div>
          )}

          {/* Delivering today */}
          {delivering.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Icon name="local_shipping" size={16} className="text-teal-300"/>
                <h2 className="text-sm font-bold text-white">Delivering today</h2>
                <span className="text-2xs bg-teal/20 text-teal-200 px-1.5 py-0.5 rounded font-semibold">{delivering.length}</span>
              </div>
              <div className="space-y-2">
                {delivering.map(s => <PortalShipmentRow key={s.id} s={s} onOpen={setSelectedShipment}/>)}
              </div>
            </div>
          )}

          {/* Recent bookings */}
          {recent.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Icon name="history" size={16} className="text-white/50"/>
                  <h2 className="text-sm font-bold text-white">Recent</h2>
                </div>
                <button className="text-xs text-teal-300 hover:text-teal-200 font-medium">View all →</button>
              </div>
              <div className="space-y-2">
                {recent.map(s => <PortalShipmentRow key={s.id} s={s} onOpen={setSelectedShipment}/>)}
              </div>
            </div>
          )}

          {/* Shareable tracking link note */}
          <div className="p-3 rounded-xl bg-white/5 border border-white/8 flex items-center gap-3">
            <Icon name="link" size={18} className="text-teal-300 flex-shrink-0"/>
            <div className="flex-1">
              <div className="text-xs font-semibold text-white">Shareable tracking links</div>
              <div className="text-2xs text-white/50 mt-0.5">Share a live link for any shipment — no login required. Not recommended for high-risk routes.</div>
            </div>
            <Button size="sm" variant="ghost" className="!text-teal-300 !hover:bg-white/10">Generate link</Button>
          </div>
        </div>
      </div>

      {selectedShipment && (
        <PortalShipmentDetail s={selectedShipment} onClose={() => setSelectedShipment(null)}/>
      )}
    </div>
  );
}

Object.assign(window, { VariantD_Portal });
// Transport Flow page — wraps 3 variants in a design canvas
// (or tab-based fallback if DesignCanvas not yet available)

function TransportFlowInner() {
  const [showCanvas, setShowCanvas] = useState(false);
  const [tab, setTab] = useState('a');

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
// Finance page — 2 variants.
// Classic: standard invoices table + manual cost entry.
// Modern (Scott's vision): real-time ledger, recost engine, anti-overbilling reconciliation.

// ── Shared mock data ──────────────────────────────────────────────
const FIN_INVOICES = [
  { id:'INV-2024-1882', shipment:'SHP-100042', customer:'Atlantic Traders', issued:'Apr 21', due:'May 21', amount:14200,  currency:'USD', status:'unpaid',    method:'credit', margin:22.3 },
  { id:'INV-2024-1871', shipment:'SHP-100012', customer:'EuroCold Chain',   issued:'Apr 20', due:'May 20', amount:4800,   currency:'EUR', status:'paid',      method:'wire',   margin:24.1 },
  { id:'INV-2024-1865', shipment:'SHP-100008', customer:'Bistro Paris',     issued:'Apr 18', due:'May 18', amount:6900,   currency:'EUR', status:'unpaid',    method:'credit', margin:19.8 },
  { id:'INV-2024-1851', shipment:'SHP-099982', customer:'Iberia Gourmet',   issued:'Apr 14', due:'May 14', amount:2200,   currency:'EUR', status:'paid',      method:'wire',   margin:25.6 },
  { id:'INV-2024-1840', shipment:'SHP-099968', customer:'Asia Tech Ltd',    issued:'Apr 10', due:'May 10', amount:12800,  currency:'USD', status:'paid',      method:'credit', margin:21.5 },
  { id:'INV-2024-1832', shipment:'SHP-099941', customer:'Fresh Market SA',  issued:'Apr 08', due:'Apr 22', amount:18400,  currency:'USD', status:'overdue',   method:'wire',   margin:18.2 },
  { id:'INV-2024-1820', shipment:'SHP-099910', customer:'Gulf Imports',     issued:'Apr 03', due:'Apr 17', amount:9200,   currency:'USD', status:'overdue',   method:'credit', margin:20.1 },
];

const FIN_LEDGER = [
  { id:'SHP-100042', customer:'Atlantic Traders', mode:'ocean', supplier:11530, billed:14200, margin:18.8, status:'reconcile', recosted:true,  delta:+480 },
  { id:'SHP-100502', customer:'Atlantic Traders', mode:'air',   supplier:7100,  billed:8600,  margin:17.4, status:'ok',        recosted:false, delta:null },
  { id:'SHP-100012', customer:'EuroCold Chain',   mode:'road',  supplier:3640,  billed:4800,  margin:24.2, status:'ok',        recosted:false, delta:null },
  { id:'SHP-100008', customer:'Bistro Paris',     mode:'air',   supplier:5540,  billed:6900,  margin:19.7, status:'reconcile', recosted:true,  delta:+220 },
  { id:'SHP-099982', customer:'Iberia Gourmet',   mode:'road',  supplier:1640,  billed:2200,  margin:25.5, status:'ok',        recosted:false, delta:null },
  { id:'SHP-099968', customer:'Asia Tech Ltd',    mode:'air',   supplier:10060, billed:12800, margin:21.4, status:'ok',        recosted:false, delta:null },
  { id:'SHP-099941', customer:'Fresh Market SA',  mode:'ocean', supplier:15120, billed:18400, margin:17.8, status:'overdue',   recosted:true,  delta:-310 },
];

// ── Classic variant ───────────────────────────────────────────────
function FinanceClassic() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = FIN_INVOICES.filter(inv =>
    (statusFilter === 'all' || inv.status === statusFilter) &&
    (!search || inv.id.toLowerCase().includes(search.toLowerCase()) || inv.customer.toLowerCase().includes(search.toLowerCase()))
  );

  const statusMap = {
    paid:    'bg-pos-50 text-pos ring-pos/20',
    unpaid:  'bg-warn-50 text-warn ring-warn/20',
    overdue: 'bg-neg-50 text-neg ring-neg/20',
  };

  const totals = {
    outstanding: FIN_INVOICES.filter(i => i.status !== 'paid').reduce((a, i) => a + i.amount, 0),
    paid: FIN_INVOICES.filter(i => i.status === 'paid').reduce((a, i) => a + i.amount, 0),
    overdue: FIN_INVOICES.filter(i => i.status === 'overdue').reduce((a, i) => a + i.amount, 0),
  };

  return (
    <div className="space-y-4">
      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label:'Outstanding', value:`$${totals.outstanding.toLocaleString()}`, icon:'receipt_long', tone:'warn' },
          { label:'Paid this month', value:`$${totals.paid.toLocaleString()}`,    icon:'check_circle',  tone:'pos'  },
          { label:'Overdue',         value:`$${totals.overdue.toLocaleString()}`, icon:'warning_amber', tone:'neg'  },
          { label:'Avg. margin',     value:'22.4%',                               icon:'trending_up',   tone:'teal' },
        ].map(k => (
          <Card key={k.label} className="!p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className={cx('w-8 h-8 rounded-lg flex items-center justify-center',
                k.tone==='warn'?'bg-warn-50 text-warn': k.tone==='pos'?'bg-pos-50 text-pos': k.tone==='neg'?'bg-neg-50 text-neg':'bg-teal-50 text-teal')}>
                <Icon name={k.icon} size={16}/>
              </div>
              <span className="text-2xs text-ink-500 font-semibold uppercase tracking-wider">{k.label}</span>
            </div>
            <div className="text-xl font-bold text-ink-900 tabular">{k.value}</div>
          </Card>
        ))}
      </div>

      {/* Invoices table */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center gap-3 flex-wrap">
          <Input icon="search" placeholder="Search invoice or customer…" value={search} onChange={e => setSearch(e.target.value)} className="w-72"/>
          <Select value={statusFilter} onChange={setStatusFilter} options={[
            {value:'all', label:'All statuses'},{value:'paid',label:'Paid'},{value:'unpaid',label:'Unpaid'},{value:'overdue',label:'Overdue'}
          ]} className="w-40"/>
          <div className="ml-auto flex gap-2">
            <Button variant="secondary" size="md" icon="download">Export CSV</Button>
            <Button variant="primary"   size="md" icon="add">New invoice</Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-ink-25 border-b border-ink-100">
                {['Invoice #','Shipment','Customer','Issued','Due','Amount','Currency','Method','Status',''].map(h => (
                  <th key={h} className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {filtered.map(inv => (
                <tr key={inv.id} className="hover:bg-ink-25/50 cursor-pointer">
                  <td className="px-4 py-3 font-mono font-semibold text-ink-800">{inv.id}</td>
                  <td className="px-4 py-3 font-mono text-ink-600">{inv.shipment}</td>
                  <td className="px-4 py-3 font-medium text-ink-800">{inv.customer}</td>
                  <td className="px-4 py-3 text-ink-600 tabular">{inv.issued}</td>
                  <td className="px-4 py-3 text-ink-600 tabular">{inv.due}</td>
                  <td className="px-4 py-3 tabular font-semibold text-ink-900">${inv.amount.toLocaleString()}</td>
                  <td className="px-4 py-3 text-ink-600">{inv.currency}</td>
                  <td className="px-4 py-3">
                    <span className="text-2xs bg-ink-100 text-ink-600 px-1.5 py-0.5 rounded capitalize">{inv.method}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cx('inline-flex items-center gap-1 text-2xs font-semibold px-2 py-0.5 rounded-md ring-1 ring-inset capitalize', statusMap[inv.status])}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {inv.status !== 'paid' && <Button size="sm" variant="ghost" icon="send">Send</Button>}
                      <IconButton icon="more_vert" size="sm"/>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2.5 border-t border-ink-100 text-2xs text-ink-500 flex items-center justify-between">
          <span>{filtered.length} invoices</span>
          <span className="font-semibold text-ink-800">Total: ${filtered.reduce((a,i)=>a+i.amount,0).toLocaleString()}</span>
        </div>
      </Card>
    </div>
  );
}

// ── Modern variant (Scott's vision) ──────────────────────────────
function FinanceModern() {
  const [recosting, setRecosting] = useState(false);
  const [recosted,  setRecosted]  = useState(false);
  const [selected,  setSelected]  = useState(null);

  const runRecostAll = () => {
    setRecosting(true);
    setTimeout(() => { setRecosting(false); setRecosted(true); }, 1600);
  };

  const totalMargin  = (FIN_LEDGER.reduce((a,r)=>a+(r.billed-r.supplier),0) / FIN_LEDGER.reduce((a,r)=>a+r.billed,0) * 100).toFixed(1);
  const reconcileCount = FIN_LEDGER.filter(r=>r.status==='reconcile').length;
  const overdueCount   = FIN_LEDGER.filter(r=>r.status==='overdue').length;
  const recostedAlerts = FIN_LEDGER.filter(r=>r.recosted && r.delta && r.delta > 0).length;

  return (
    <div className="space-y-5">
      {/* Header KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label:'Active margin',          value:totalMargin+'%',      delta:'+1.2pp vs last month', tone:'teal', icon:'percent' },
          { label:'Pending reconciliation', value:reconcileCount,       delta:'Needs attention',       tone:'warn', icon:'balance' },
          { label:'Overdue invoices',        value:overdueCount,         delta:'$27,600 outstanding',   tone:'neg',  icon:'receipt_long' },
          { label:'Recost alerts',           value:recostedAlerts,       delta:'Rates above quoted',    tone:'warn', icon:'currency_exchange' },
        ].map(k => (
          <Card key={k.label} className="!p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={cx('w-9 h-9 rounded-lg flex items-center justify-center',
                k.tone==='teal'?'bg-teal-50 text-teal': k.tone==='warn'?'bg-warn-50 text-warn':'bg-neg-50 text-neg')}>
                <Icon name={k.icon} size={20}/>
              </div>
            </div>
            <div className="text-2xl font-bold text-ink-900 tabular">{k.value}</div>
            <div className="text-xs text-ink-500 mt-0.5">{k.label}</div>
            <div className={cx('text-2xs font-semibold mt-1',
              k.tone==='teal'?'text-teal': k.tone==='warn'?'text-warn':'text-neg')}>{k.delta}</div>
          </Card>
        ))}
      </div>

      {/* Real-time ledger */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between flex-wrap gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-ink-900">Real-time ledger</h2>
              <Badge tone="teal" size="xs">Live</Badge>
            </div>
            <p className="text-xs text-ink-500 mt-0.5">Supplier cost vs. customer charge per shipment. Margins auto-applied at quote time.</p>
          </div>
          <div className="flex items-center gap-2">
            {recosted && recostedAlerts > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-warn font-semibold bg-warn/10 px-3 py-1.5 rounded-lg">
                <Icon name="trending_up" size={14}/>
                {recostedAlerts} shipments above market rate
              </div>
            )}
            <Button
              variant={recosted ? 'secondary' : 'ghost'}
              size="md"
              icon={recosting ? 'sync' : 'currency_exchange'}
              onClick={runRecostAll}
              disabled={recosting}
            >
              {recosting ? 'Running recost…' : recosted ? 'Recost again' : 'Recost all'}
            </Button>
            <Button variant="primary" size="md" icon="receipt_long">Generate invoices</Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-ink-25 border-b border-ink-100">
                <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Shipment</th>
                <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Customer</th>
                <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Mode</th>
                <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Supplier cost</th>
                <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Customer billed</th>
                <th className="px-4 py-2.5 text-right text-2xs font-semibold text-ink-500 uppercase tracking-wider">Margin</th>
                {recosted && <th className="px-4 py-2.5 text-right text-2xs font-semibold text-warn uppercase tracking-wider">Market rate</th>}
                <th className="px-4 py-2.5 text-left text-2xs font-semibold text-ink-500 uppercase tracking-wider">Status</th>
                <th className="px-4 py-2.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {FIN_LEDGER.map(row => {
                const m = row.billed - row.supplier;
                const mPct = ((m / row.billed) * 100).toFixed(1);
                const marketRate = recosted && row.delta ? row.supplier + row.delta : null;
                const isAlert = recosted && row.delta && row.delta > 0;
                return (
                  <tr key={row.id} className={cx('hover:bg-ink-25/50 cursor-pointer', isAlert && 'bg-warn/5')}
                    onClick={() => setSelected(selected===row.id ? null : row.id)}>
                    <td className="px-4 py-3 font-mono font-semibold text-ink-800">{row.id}</td>
                    <td className="px-4 py-3 text-ink-700">{row.customer}</td>
                    <td className="px-4 py-3">
                      <span className="text-2xs bg-ink-100 text-ink-600 px-1.5 py-0.5 rounded capitalize">{row.mode}</span>
                    </td>
                    <td className="px-4 py-3 text-right tabular text-ink-800">${row.supplier.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right tabular font-semibold text-ink-900">${row.billed.toLocaleString()}</td>
                    <td className="px-4 py-3 text-right tabular font-bold text-pos">+{mPct}%</td>
                    {recosted && (
                      <td className={cx('px-4 py-3 text-right tabular font-semibold', isAlert ? 'text-warn' : 'text-pos')}>
                        {marketRate ? '$'+marketRate.toLocaleString() : '—'}
                        {isAlert && <Icon name="arrow_upward" size={11} className="ml-0.5 text-warn"/>}
                      </td>
                    )}
                    <td className="px-4 py-3">
                      {row.status === 'reconcile' ? (
                        <Badge tone="warn" size="xs"><Icon name="balance" size={10}/>Reconcile</Badge>
                      ) : row.status === 'overdue' ? (
                        <Badge tone="neg" size="xs"><Icon name="schedule" size={10}/>Overdue</Badge>
                      ) : (
                        <Badge tone="pos" size="xs"><Icon name="check" size={10}/>OK</Badge>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {row.status === 'reconcile' && <Button size="sm" variant="secondary" icon="balance">Reconcile</Button>}
                        {row.status === 'overdue'   && <Button size="sm" variant="primary"   icon="send">Send invoice</Button>}
                        <IconButton icon="receipt_long" size="sm"/>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-ink-25 border-t-2 border-ink-200">
                <td colSpan={3} className="px-4 py-3 text-xs font-bold text-ink-900">Totals</td>
                <td className="px-4 py-3 text-right tabular font-bold text-ink-900">${FIN_LEDGER.reduce((a,r)=>a+r.supplier,0).toLocaleString()}</td>
                <td className="px-4 py-3 text-right tabular font-bold text-ink-900">${FIN_LEDGER.reduce((a,r)=>a+r.billed,0).toLocaleString()}</td>
                <td className="px-4 py-3 text-right tabular font-bold text-pos">+{totalMargin}%</td>
                {recosted && <td className="px-4 py-3 text-right tabular font-bold text-warn">
                  ${FIN_LEDGER.reduce((a,r)=>a+r.supplier+(r.delta||0),0).toLocaleString()}
                </td>}
                <td colSpan={2}/>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Anti-overbilling callout — direct quote from transcript */}
        <div className="mx-4 mb-4 mt-3 p-3 rounded-lg bg-ink-25 border border-ink-200 flex items-start gap-2.5">
          <Icon name="info" size={16} className="text-ink-500 flex-shrink-0 mt-0.5"/>
          <p className="text-2xs text-ink-600 leading-relaxed">
            <strong>Cost finalization:</strong> Reconcile the quoted amount against the actual carrier invoice before paying.
            "Overbilling after goods are on the boat is one of the biggest scams in freight." — Scott
          </p>
        </div>
      </Card>

      {/* Invoice queue */}
      <Card padded={false}>
        <div className="px-5 py-4 border-b border-ink-100 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-ink-900">Invoice queue</h2>
            <p className="text-xs text-ink-500 mt-0.5">PDF → customer accounting address. Credit card customers see pay-now link in portal.</p>
          </div>
          <Button variant="primary" size="md" icon="receipt_long">Generate all pending</Button>
        </div>
        <div className="divide-y divide-ink-100">
          {FIN_INVOICES.filter(i=>i.status!=='paid').map(inv => (
            <div key={inv.id} className="px-5 py-3 flex items-center gap-4 hover:bg-ink-25 transition-colors">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-xs font-semibold text-ink-800">{inv.id}</span>
                  <span className="text-2xs text-ink-400">·</span>
                  <span className="text-xs text-ink-600">{inv.customer}</span>
                  {inv.status === 'overdue' && <Badge tone="neg" size="xs">Overdue</Badge>}
                </div>
                <div className="text-2xs text-ink-500">Due {inv.due} · {inv.currency} · {inv.method}</div>
              </div>
              <div className="text-sm font-bold text-ink-900 tabular">${inv.amount.toLocaleString()}</div>
              <div className="flex gap-1.5">
                {inv.method === 'credit' && <Button size="sm" variant="secondary" icon="credit_card">CC link</Button>}
                <Button size="sm" variant="ghost" icon="picture_as_pdf">PDF</Button>
                <Button size="sm" variant="ghost" icon="send">Send</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FinancePage() {
  return (
    <TwoVariantPage
      classicDesc="Standard invoices table with manual cost entry, CSV export. Familiar to any accountant."
      modernDesc="Real-time ledger per shipment with auto-margins, Recost engine to re-run pricing at current market rates, anti-overbilling reconciliation, and CC pay-now links."
      modernLabel="Scott's vision"
      ClassicView={FinanceClassic}
      ModernView={FinanceModern}
    />
  );
}

Object.assign(window, { FinancePage });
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
// App entry — hash routing for all sections.

function App() {
  const [route, setRoute] = useState(() => {
    const h = (window.location.hash || '#findings').replace('#','');
    return h || 'findings';
  });

  useEffect(() => {
    const onHash = () => {
      const h = (window.location.hash || '#findings').replace('#','');
      setRoute(h || 'findings');
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = (id) => {
    window.location.hash = '#' + id;
    setRoute(id);
    window.scrollTo({top:0});
  };

  const pageMeta = {
    findings: { title:'Improvement areas',   subtitle:'UX audit + requirements coverage', breadcrumb:['Audit'],                           Page: FindingsPage },
    dashboard:{ title:'Dashboard',           subtitle:"Today's operations",               breadcrumb:['Operations','Dashboard'],           Page: DashboardPage },
    flow:     { title:'Transport Flow',      subtitle:'4 design concepts · Ocean/Air/Road',breadcrumb:['Operations','Transport Flow'],      Page: TransportFlowPage },
    shipments:{ title:'Shipments',           subtitle:null,                               breadcrumb:['Operations','Shipments'],           Page: ShipmentsPage },
    routes:   { title:'Route search',        subtitle:'Find and compare multimodal routes',breadcrumb:['Operations','Route search'],        Page: RouteSearchPage },
    tracking: { title:'Live Tracking',       subtitle:'Globe view · active shipments',    breadcrumb:['Operations','Live Tracking'],        Page: TrackingPage },
    rates:    { title:'Rate Cards',          subtitle:'Carrier pricing',                  breadcrumb:['Commercial','Rate Cards'],          Page: RateCardsPage },
    quotes:   { title:'Quotes',              subtitle:'Customer quote pipeline',          breadcrumb:['Commercial','Quotes'],              Page: QuotesPage },
    contacts: { title:'Customers',           subtitle:'Config cascade & portal settings', breadcrumb:['Commercial','Customers'],           Page: CustomersPage },
    network:  { title:'Partners',            subtitle:'Carrier directory & local offices',breadcrumb:['Commercial','Partners'],            Page: NetworkPage },
    docs:     { title:'Documents',           subtitle:'Auto-generated & customer uploads',breadcrumb:['Back office','Documents'],          Page: DocumentsPage },
    finance:  { title:'Finance',             subtitle:'Ledger · Recost · Invoicing',      breadcrumb:['Back office','Finance'],            Page: FinancePage },
    reports:  { title:'Reports',             subtitle:'Funnel · Ops metrics',             breadcrumb:['Back office','Reports'],            Page: ReportsPage },
  };

  const m = pageMeta[route] || pageMeta.findings;

  const headerActions =
    route === 'shipments' || route === 'dashboard' ? <Button variant="primary" icon="add">New shipment</Button> :
    route === 'flow'      ? <Button variant="secondary" icon="download">Export concepts</Button> :
    route === 'quotes'    ? <Button variant="primary" icon="add">New quote</Button> :
    route === 'contacts'  ? <Button variant="primary" icon="add">New customer</Button> :
    null;

  return (
    <PageShell active={route} onNavigate={navigate} title={m.title} subtitle={m.subtitle}
      breadcrumb={m.breadcrumb} actions={headerActions}>
      <m.Page onNavigate={navigate} />
    </PageShell>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
