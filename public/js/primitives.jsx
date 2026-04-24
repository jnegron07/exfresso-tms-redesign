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
