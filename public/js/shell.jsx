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
