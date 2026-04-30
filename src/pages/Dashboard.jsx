import { athletes, alerts, nilContracts } from '../data';
import { MetricsGrid, Card, CardHeader, Badge, Avatar, statusBadgeType } from '../components/UI';

const schoolTotal = nilContracts.filter(c => c.source === 'school').reduce((s, c) => s + c.value, 0);
const brandTotal = nilContracts.filter(c => c.source === 'brand').reduce((s, c) => s + c.value, 0);

const alertDot = { danger: '#E24B4A', warning: '#EF9F27', info: '#378ADD' };

export default function Dashboard({ onNavigate }) {
  return (
    <div>
      <MetricsGrid metrics={[
        { label: 'Active athletes', value: '127', sub: '↑ 3 from last semester' },
        { label: 'NIL committed', value: '$3.2M', sub: '52 total contracts' },
        { label: 'Avg GPA', value: '3.12', sub: '6 eligibility alerts' },
        { label: 'Injured / out', value: '9', sub: '2 returning this week' },
      ]} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
        <Card>
          <CardHeader title="Roster snapshot" />
          {athletes.map(a => (
            <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 0', borderBottom: '0.5px solid var(--border)' }}>
              <Avatar initials={a.initials} color={a.color} size={28} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)' }}>{a.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.pos} · {a.year}</div>
              </div>
              <Badge type={statusBadgeType(a.status)}>{a.status}</Badge>
            </div>
          ))}
          <div style={{ marginTop: 10, fontSize: 12, color: '#185FA5', cursor: 'pointer' }} onClick={() => onNavigate('roster')}>
            View full roster →
          </div>
        </Card>

        <Card>
          <CardHeader title="Alerts & flags" />
          {alerts.map((a, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, padding: '7px 0', borderBottom: i < alerts.length - 1 ? '0.5px solid var(--border)' : 'none' }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: alertDot[a.type], flexShrink: 0, marginTop: 4 }} />
              <div>
                <div style={{ fontSize: 12, color: 'var(--text-primary)', lineHeight: 1.4 }}>{a.text}</div>
                <div style={{ fontSize: 10, color: 'var(--text-subtle)', marginTop: 1 }}>{a.time}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>

      <MetricsGrid cols={3} metrics={[
        { label: 'School / institutional NIL', value: `$${(schoolTotal / 1000000).toFixed(1)}M`, sub: '14 athlete agreements' },
        { label: 'Brand endorsements', value: `$${(brandTotal / 1000000).toFixed(1)}M`, sub: '38 active deals' },
        { label: 'Payouts this month', value: '$118K', sub: '$7.9K on hold (GPA)' },
      ]} />
    </div>
  );
}
