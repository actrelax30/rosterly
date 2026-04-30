const colorMap = {
  blue:   { bg: '#E6F1FB', text: '#0C447C' },
  purple: { bg: '#EEEDFE', text: '#3C3489' },
  teal:   { bg: '#E1F5EE', text: '#085041' },
  amber:  { bg: '#FAEEDA', text: '#633806' },
  coral:  { bg: '#FAECE7', text: '#712B13' },
  green:  { bg: '#EAF3DE', text: '#27500A' },
};

export function Avatar({ initials, color = 'blue', size = 28 }) {
  const c = colorMap[color] || colorMap.blue;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: c.bg, color: c.text,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.34, fontWeight: 600, flexShrink: 0,
    }}>
      {initials}
    </div>
  );
}

const badgeStyles = {
  ok:      { bg: 'var(--bg-success)', color: 'var(--text-success)' },
  warn:    { bg: 'var(--bg-warning)', color: 'var(--text-warning)' },
  danger:  { bg: 'var(--bg-danger)',  color: 'var(--text-danger)'  },
  info:    { bg: 'var(--bg-info)',    color: 'var(--text-info)'    },
  purple:  { bg: '#EEEDFE', color: '#3C3489' },
  teal:    { bg: '#E1F5EE', color: '#085041' },
  school:  { bg: '#EEEDFE', color: '#3C3489' },
  brand:   { bg: '#E1F5EE', color: '#085041' },
};

export function Badge({ type = 'ok', children }) {
  const s = badgeStyles[type] || badgeStyles.ok;
  return (
    <span style={{
      display: 'inline-block', fontSize: 10, padding: '2px 8px',
      borderRadius: 20, fontWeight: 600, whiteSpace: 'nowrap',
      background: s.bg, color: s.color,
    }}>
      {children}
    </span>
  );
}

export function MetricCard({ label, value, sub, danger }) {
  return (
    <div style={{ background: 'var(--surface)', borderRadius: 8, padding: '11px 14px' }}>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 3 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: danger ? 'var(--text-danger)' : 'var(--text-primary)' }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text-subtle)', marginTop: 1 }}>{sub}</div>}
    </div>
  );
}

export function Card({ children, style }) {
  return (
    <div style={{
      background: 'var(--card)', border: '0.5px solid var(--border)',
      borderRadius: 12, padding: '14px 16px', marginBottom: 13, ...style
    }}>
      {children}
    </div>
  );
}

export function CardHeader({ title, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</div>
      {action}
    </div>
  );
}

export function Btn({ children, primary, onClick, small }) {
  return (
    <button onClick={onClick} style={{
      background: primary ? '#185FA5' : 'var(--card)',
      color: primary ? '#E6F1FB' : 'var(--text-primary)',
      border: primary ? 'none' : '0.5px solid var(--border-strong)',
      padding: small ? '4px 10px' : '6px 13px',
      borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: 'pointer',
      fontFamily: 'inherit',
    }}>
      {children}
    </button>
  );
}

export function ProgressBar({ pct, color = '#1D9E75' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 52, height: 4, background: 'var(--surface)', borderRadius: 3, overflow: 'hidden', flexShrink: 0 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 3 }} />
      </div>
      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{pct}%</span>
    </div>
  );
}

export function Table({ cols, rows, onRowClick, expandedRow, expandContent }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
        <thead>
          <tr>
            {cols.map((c, i) => (
              <th key={i} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11, whiteSpace: 'nowrap', width: c.width }}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <>
              <tr key={i}
                onClick={() => onRowClick && onRowClick(i)}
                style={{ cursor: onRowClick ? 'pointer' : 'default' }}
                onMouseEnter={e => { if (onRowClick) e.currentTarget.style.background = 'var(--surface)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = ''; }}
              >
                {row.map((cell, j) => (
                  <td key={j} style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                    {cell}
                  </td>
                ))}
              </tr>
              {expandedRow === i && expandContent && (
                <tr key={`exp-${i}`}>
                  <td colSpan={cols.length} style={{ padding: 0, borderBottom: '0.5px solid var(--border)' }}>
                    <div style={{ background: 'var(--surface)', padding: '14px 16px' }}>
                      {expandContent(i)}
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Tabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', borderBottom: '0.5px solid var(--border)', marginBottom: 14 }}>
      {tabs.map(t => (
        <div key={t.id} onClick={() => onChange(t.id)} style={{
          fontSize: 12, padding: '8px 14px', cursor: 'pointer',
          color: active === t.id ? '#185FA5' : 'var(--text-muted)',
          borderBottom: active === t.id ? '2px solid #185FA5' : '2px solid transparent',
          marginBottom: -0.5, fontWeight: active === t.id ? 600 : 400,
        }}>
          {t.label}
        </div>
      ))}
    </div>
  );
}

export function MetricsGrid({ metrics, cols = 4 }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 10, marginBottom: 16 }}>
      {metrics.map((m, i) => <MetricCard key={i} {...m} />)}
    </div>
  );
}

export function AvatarName({ initials, color, name, sub }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
      <Avatar initials={initials} color={color} size={26} />
      <div>
        <div style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{name}</div>
        {sub && <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{sub}</div>}
      </div>
    </div>
  );
}

export function statusBadgeType(status) {
  if (!status) return 'ok';
  const s = status.toLowerCase();
  if (s.includes('active') || s.includes('eligible') || s.includes('cleared') || s.includes('done') || s.includes('filed') || s.includes('good')) return 'ok';
  if (s.includes('warn') || s.includes('watch') || s.includes('expir') || s.includes('partial') || s.includes('limited') || s.includes('protocol') || s.includes('pending') || s.includes('review')) return 'warn';
  if (s.includes('danger') || s.includes('risk') || s.includes('hold') || s.includes('injured') || s.includes('out') || s.includes('breach') || s.includes('cancel')) return 'danger';
  if (s.includes('info') || s.includes('scheduled')) return 'info';
  return 'ok';
}
