import { useState } from 'react';
import { athletes, injuries, workouts, courses, nilContracts } from '../data';
import { MetricsGrid, Card, CardHeader, Badge, Avatar, ProgressBar, Tabs, AvatarName, statusBadgeType, Btn } from '../components/UI';

export function Academics() {
  return (
    <div>
      <MetricsGrid cols={3} metrics={[
        { label: 'Team avg GPA', value: '3.12', sub: '↑ 0.08 from fall' },
        { label: 'Eligibility flags', value: '6', sub: 'Need immediate action', danger: true },
        { label: 'On academic probation', value: '2', sub: 'Tutoring assigned' },
      ]} />
      <Card>
        <CardHeader title="Academic standing — all athletes" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead><tr>{['Athlete','GPA','Credit hrs','Standing','NIL impact','Tutor'].map(h => (
            <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
          ))}</tr></thead>
          <tbody>
            {athletes.map(a => {
              const atRisk = a.gpa < 2.0;
              const nilImpact = atRisk ? 'NIL on hold' : 'No impact';
              return (
                <tr key={a.id} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><AvatarName initials={a.initials} color={a.color} name={a.name} /></td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: atRisk ? '#E24B4A' : 'var(--text-primary)', fontWeight: atRisk ? 700 : 400 }}>{a.gpa}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>12–16</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={atRisk ? 'danger' : 'ok'}>{atRisk ? 'At risk' : 'Good'}</Badge></td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={atRisk ? 'danger' : 'ok'}>{nilImpact}</Badge></td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: atRisk ? '#185FA5' : 'var(--text-muted)' }}>{atRisk ? 'Assigned' : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

export function Health() {
  return (
    <div>
      <MetricsGrid cols={4} metrics={[
        { label: 'Cleared to play', value: '118', sub: 'of 127 athletes' },
        { label: 'Active injuries', value: '9', sub: '3 game-time decisions', danger: true },
        { label: 'Clearances due', value: '14', sub: 'Due in 7 days' },
        { label: 'Return to play', value: '2', sub: 'Expected this week' },
      ]} />
      <Card>
        <CardHeader title="Injury & medical log" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead><tr>{['Athlete','Injury','Date','Est. return','Cleared by','NIL impact','Status'].map(h => (
            <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
          ))}</tr></thead>
          <tbody>
            {injuries.map((inj, i) => (
              <tr key={i} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><AvatarName initials={inj.initials} color={inj.color} name={inj.athlete} /></td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{inj.injury}</td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{inj.date}</td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{inj.estReturn}</td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{inj.clearedBy}</td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(inj.nilImpact)}>{inj.nilImpact}</Badge></td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(inj.status)}>{inj.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

export function Nutrition() {
  return (
    <div>
      <MetricsGrid cols={3} metrics={[
        { label: 'Avg daily calories', value: '3,840', sub: 'Team target: 3,900' },
        { label: 'Dietary restrictions', value: '18', sub: 'Athletes with flags' },
        { label: 'Weigh-ins overdue', value: '3', sub: 'This week', danger: true },
      ]} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Card>
          <CardHeader title="Weight tracking — recent" />
          {athletes.map(a => {
            const diff = a.weight - a.targetWeight;
            const status = Math.abs(diff) <= 1 ? 'On target' : diff > 0 ? `+${diff} lbs` : `${diff} lbs`;
            const badgeType = Math.abs(diff) <= 1 ? 'ok' : 'warn';
            return (
              <div key={a.id} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 0', borderBottom: '0.5px solid var(--border)' }}>
                <Avatar initials={a.initials} color={a.color} size={28} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)' }}>{a.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{a.weight} lbs · Target: {a.targetWeight}</div>
                </div>
                <Badge type={a.medical === 'Injured' ? 'danger' : badgeType}>
                  {a.medical === 'Injured' ? 'No check-in' : status}
                </Badge>
              </div>
            );
          })}
        </Card>
        <Card>
          <CardHeader title="Dietary flags" />
          {athletes.filter(a => a.allergies.length > 0 || a.dietary !== 'No restrictions').map(a => (
            <div key={a.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, padding: '7px 0', borderBottom: '0.5px solid var(--border)' }}>
              <Avatar initials={a.initials} color={a.color} size={28} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)' }}>{a.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{a.dietary}</div>
                {a.allergies.map(al => (
                  <div key={al} style={{ marginTop: 2 }}>
                    <Badge type={al.includes('severe') ? 'danger' : 'warn'}>{al}</Badge>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

export function Workouts() {
  return (
    <div>
      <MetricsGrid cols={3} metrics={[
        { label: 'Logged today', value: '89', sub: 'of 118 eligible' },
        { label: 'Avg load this week', value: '74%', sub: '↓ taper week' },
        { label: 'Missed sessions', value: '7', sub: 'Unexcused this week', danger: true },
      ]} />
      <Card>
        <CardHeader title="Session log — this week" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead><tr>{['Athlete','Session','Duration','Load','Status','Notes'].map(h => (
            <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
          ))}</tr></thead>
          <tbody>
            {workouts.map((w, i) => {
              const barColor = w.load >= 80 ? '#1D9E75' : w.load >= 60 ? '#EF9F27' : '#E24B4A';
              return (
                <tr key={i} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><AvatarName initials={w.initials} color={w.color} name={w.athlete} /></td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{w.session}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{w.duration}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><ProgressBar pct={w.load} color={barColor} /></td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(w.status)}>{w.status}</Badge></td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{w.notes}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

export function Compliance() {
  return (
    <div>
      <MetricsGrid cols={3} metrics={[
        { label: 'Eligible athletes', value: '121', sub: 'of 127 total' },
        { label: 'NIL conflicts flagged', value: '1', sub: 'Pending review', danger: true },
        { label: 'Documents missing', value: '8', sub: 'Medical forms, waivers' },
      ]} />
      <Card>
        <CardHeader title="Eligibility checklist — flagged athletes" />
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
          <thead><tr>{['Athlete','GPA','Credit hrs','NIL clear','Medical','Overall'].map(h => (
            <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
          ))}</tr></thead>
          <tbody>
            {[
              { initials: 'DS', color: 'amber', name: 'Devon Smith', gpa: '1.9', gpaT: 'danger', credits: '13 hrs', creditsT: 'ok', nil: 'On hold', nilT: 'danger', med: 'Clear', medT: 'ok', overall: 'At risk', overallT: 'danger' },
              { initials: 'AR', color: 'blue', name: 'Andre Robinson', gpa: '3.0', gpaT: 'ok', credits: '16 hrs', creditsT: 'ok', nil: 'Clear', nilT: 'ok', med: 'Pending', medT: 'warn', overall: 'Pending', overallT: 'warn' },
              { initials: 'KW', color: 'coral', name: 'Kyle Williams', gpa: '2.9', gpaT: 'ok', credits: '12 hrs', creditsT: 'ok', nil: 'Review', nilT: 'warn', med: 'Injured', medT: 'danger', overall: 'Out', overallT: 'danger' },
            ].map((r, i) => (
              <tr key={i} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><AvatarName initials={r.initials} color={r.color} name={r.name} /></td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={r.gpaT}>{r.gpa}</Badge></td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={r.creditsT}>{r.credits}</Badge></td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={r.nilT}>{r.nil}</Badge></td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={r.medT}>{r.med}</Badge></td>
                <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={r.overallT}>{r.overall}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

export function AthleteProfile({ athleteId, onBack }) {
  const [tab, setTab] = useState('overview');
  const a = athletes.find(x => x.id === athleteId) || athletes[1];
  const contracts = nilContracts.filter(c => c.athleteId === a.id);
  const schoolDeals = contracts.filter(c => c.source === 'school');
  const brandDeals = contracts.filter(c => c.source === 'brand');
  const totalNIL = contracts.reduce((s, c) => s + c.value, 0);
  const athleteCourses = courses[a.id] || [];

  const fmt = (n) => `$${n.toLocaleString()}`;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14, padding: 14, background: 'var(--surface)', borderRadius: 12 }}>
        <Avatar initials={a.initials} color={a.color} size={52} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{a.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{a.pos} · #{a.number} · {a.year} · {a.city}</div>
          <div style={{ display: 'flex', gap: 5, marginTop: 6, flexWrap: 'wrap' }}>
            <Badge type={statusBadgeType(a.status)}>{a.status}</Badge>
            <Badge type={statusBadgeType(a.medical)}>{a.medical === 'Cleared' ? 'Medically cleared' : a.medical}</Badge>
            {contracts.length > 0 && <Badge type="purple">{contracts.length} NIL deals · {fmt(totalNIL)}</Badge>}
          </div>
        </div>
        <Btn onClick={onBack}>← Back to roster</Btn>
      </div>

      <Tabs
        tabs={[{ id: 'overview', label: 'Overview' }, { id: 'nil', label: 'NIL & Contracts' }, { id: 'grades', label: 'Academics' }, { id: 'health', label: 'Medical' }, { id: 'nutrition', label: 'Nutrition' }]}
        active={tab} onChange={setTab}
      />

      {tab === 'overview' && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 12 }}>
            {[['GPA', a.gpa], ['Weight', `${a.weight} lbs`], ['Total NIL', contracts.length > 0 ? fmt(totalNIL) : '—']].map(([l, v]) => (
              <div key={l} style={{ background: 'var(--surface)', borderRadius: 8, padding: '10px 12px' }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>{l}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{v}</div>
              </div>
            ))}
          </div>
          {contracts.length > 0 && (
            <Card>
              <CardHeader title="NIL contracts — summary" />
              {contracts.map((c, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '7px 0', borderBottom: i < contracts.length - 1 ? '0.5px solid var(--border)' : 'none' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)' }}>{c.party} — {c.type}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{c.source === 'school' ? 'School' : 'Brand'} · {fmt(c.value)} · {c.installmentPeriod} · Expires {c.expires}</div>
                  </div>
                  <Badge type={statusBadgeType(c.status)}>{c.status}</Badge>
                </div>
              ))}
            </Card>
          )}
        </>
      )}

      {tab === 'nil' && (
        <>
          <Card>
            <CardHeader title="Contract details & payouts" action={<Btn primary small>+ Add deal</Btn>} />
            {contracts.length === 0 ? (
              <div style={{ fontSize: 12, color: 'var(--text-muted)', padding: '20px 0', textAlign: 'center' }}>No NIL contracts on file.</div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
                <thead><tr>{['Deal','Source','Value','Installment','Paid to date','Expires','Status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
                ))}</tr></thead>
                <tbody>
                  {contracts.map((c, i) => (
                    <tr key={i} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                      <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', fontWeight: 500, color: 'var(--text-primary)' }}>{c.party}</td>
                      <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={c.source === 'school' ? 'school' : 'brand'}>{c.source === 'school' ? 'School' : 'Brand'}</Badge></td>
                      <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', fontWeight: 600 }}>{fmt(c.value)}</td>
                      <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.installment ? `${fmt(c.installment)}/${c.installmentPeriod==='Monthly'?'mo':'qtr'}` : c.installmentPeriod}</td>
                      <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{fmt(c.paidToDate)}</td>
                      <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.expires}</td>
                      <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(c.status)}>{c.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </Card>
          {schoolDeals.map((c, i) => c.conditions && (
            <Card key={i}>
              <CardHeader title={`School deal conditions — ${c.party}`} />
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {c.conditions.map((cond, j) => (
                  <Badge key={j} type={cond.toLowerCase().includes('breach') ? 'danger' : cond.includes('of 2') ? 'warn' : 'ok'}>{cond}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </>
      )}

      {tab === 'grades' && (
        <Card>
          <CardHeader title="Current semester grades" />
          {athleteCourses.length === 0 ? (
            <div style={{ fontSize: 12, color: 'var(--text-muted)', padding: '20px 0', textAlign: 'center' }}>No course data on file.</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead><tr>{['Course','Credits','Grade','Professor'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
              ))}</tr></thead>
              <tbody>
                {athleteCourses.map((c, i) => (
                  <tr key={i} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{c.course}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.credits}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', fontWeight: 600, color: 'var(--text-primary)' }}>{c.grade}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.professor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      )}

      {tab === 'health' && (
        <Card>
          <CardHeader title="Medical record" />
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead><tr>{['Date','Type','Notes','Cleared by','Status'].map(h => (
              <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
            ))}</tr></thead>
            <tbody>
              {[
                { date: 'Apr 2026', type: 'Annual physical', notes: 'All clear', clearedBy: 'Dr. Patel', status: 'Cleared' },
                { date: 'Nov 2025', type: 'Ankle sprain', notes: 'Grade 1, 2 weeks rest', clearedBy: 'Dr. Nguyen', status: 'Resolved' },
              ].map((r, i) => (
                <tr key={i} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{r.date}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{r.type}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{r.notes}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{r.clearedBy}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type="ok">{r.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'nutrition' && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 12 }}>
            {[['Current weight', `${a.weight} lbs`], ['Target weight', `${a.targetWeight} lbs`], ['Daily calorie target', a.calories.toLocaleString()]].map(([l, v]) => (
              <div key={l} style={{ background: 'var(--surface)', borderRadius: 8, padding: '10px 12px' }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 3 }}>{l}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)' }}>{v}</div>
              </div>
            ))}
          </div>
          <Card>
            <CardHeader title="Dietary notes" />
            <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.7 }}>{a.dietary}.</div>
            {a.allergies.length > 0 && (
              <div style={{ marginTop: 10 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 5 }}>Allergies / flags</div>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {a.allergies.map(al => <Badge key={al} type={al.includes('severe') ? 'danger' : 'warn'}>{al}</Badge>)}
                </div>
              </div>
            )}
          </Card>
        </>
      )}
    </div>
  );
}
