// App entry — hash routing for all sections.

function App() {
  const [route, setRoute] = useState(() => {
    const h = (window.location.hash || '#dashboard').replace('#','');
    return h || 'dashboard';
  });

  useEffect(() => {
    const onHash = () => {
      const h = (window.location.hash || '#dashboard').replace('#','');
      setRoute(h || 'dashboard');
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

  const m = pageMeta[route] || pageMeta.dashboard;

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
