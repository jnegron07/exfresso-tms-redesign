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
