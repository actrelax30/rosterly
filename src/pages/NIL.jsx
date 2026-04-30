import { useState } from 'react';
import { nilContracts, payouts } from '../data';
import { MetricsGrid, Card, CardHeader, Badge, Btn, Tabs, ProgressBar, AvatarName, statusBadgeType } from '../components/UI';

const fmt = (n) => n >= 1000000 ? `$${(n/1000000).toFixed(1)}M` : `$${n.toLocaleString()}`;

function ExpandedDeal({ contract }) {
  const paid = Math.round((contract.paidToDate / contract.value) * 100);
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 9, marginBottom: 12 }}>
        {[['Contract value', fmt(contract.value)], ['Paid to date', fmt(contract.paidToDate)], ['Remaining', fmt(contract.value - contract.paidToDate)]].map(([l, v]) => (
          <div key={l} style={{ background: 'var(--card)', borderRadius: 8, padding: '9px 11px', border: '0.5px solid var(--border)' }}>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>{l}</div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{v}</div>
          </div>
        ))}
      </div>
      {contract.terms && (
        <>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 5 }}>Terms</div>
          <div style={{ fontSize: 12, color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: 12 }}>{contract.terms}</div>
        </>
      )}
      {contract.conditions && (
        <>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>Contract conditions</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {contract.conditions.map((c, i) => (
              <Badge key={i} type={c.toLowerCase().includes('breach') || c.toLowerCase().includes('breached') ? 'danger' : c.toLowerCase().includes('of 2') ? 'warn' : 'ok'}>{c}</Badge>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function NIL() {
  const [tab, setTab] = useState('all');
  const [expanded, setExpanded] = useState(null);

  const schoolContracts = nilContracts.filter(c => c.source === 'school');
  const brandContracts = nilContracts.filter(c => c.source === 'brand');
  const totalNIL = nilContracts.reduce((s, c) => s + c.value, 0);
  const schoolTotal = schoolContracts.reduce((s, c) => s + c.value, 0);
  const brandTotal = brandContracts.reduce((s, c) => s + c.value, 0);

  const toggleExpand = (i) => setExpanded(expanded === i ? null : i);

  const renderSourceBadge = (source) => (
    <Badge type={source === 'school' ? 'school' : 'brand'}>{source === 'school' ? 'School' : 'Brand'}</Badge>
  );

  return (
    <div>
      <MetricsGrid cols={4} metrics={[
        { label: 'Total NIL committed', value: fmt(totalNIL), sub: 'This academic year' },
        { label: 'School / institutional', value: fmt(schoolTotal), sub: `${schoolContracts.length} athlete agreements` },
        { label: 'Brand endorsements', value: fmt(brandTotal), sub: `${brandContracts.length} active deals` },
        { label: 'Pending compliance', value: '5', sub: 'Awaiting review' },
      ]} />

      <Tabs
        tabs={[{ id: 'all', label: 'All contracts' }, { id: 'school', label: 'School / institutional' }, { id: 'brand', label: 'Brand endorsements' }, { id: 'payouts', label: 'Payout schedule' }]}
        active={tab} onChange={setTab}
      />

      {tab === 'all' && (
        <Card>
          <CardHeader title="All active contracts" action={<Btn primary>+ New contract</Btn>} />
          <div style={{ display: 'flex', gap: 12, marginBottom: 10, alignItems: 'center' }}>
            {[['#7F77DD', 'School / institutional'], ['#1D9E75', 'Brand endorsement']].map(([c, l]) => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <div style={{ width: 9, height: 9, borderRadius: '50%', background: c }} />
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{l}</span>
              </div>
            ))}
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr>
                  {['Athlete','Source','Party','Type','Value','Installment','Progress','Expires','Status'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11, whiteSpace: 'nowrap' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {nilContracts.map((c, i) => {
                  const pct = Math.round((c.paidToDate / c.value) * 100);
                  const isExp = expanded === i;
                  return (
                    <>
                      <tr key={i}
                        onClick={() => c.source === 'school' ? toggleExpand(i) : null}
                        style={{ cursor: c.source === 'school' ? 'pointer' : 'default', background: isExp ? 'var(--surface)' : '' }}
                        onMouseEnter={e => { if(c.source==='school') e.currentTarget.style.background = 'var(--surface)'; }}
                        onMouseLeave={e => { if(!isExp) e.currentTarget.style.background = ''; }}
                      >
                        <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}>
                          <AvatarName initials={c.initials} color={c.color} name={c.athlete} />
                        </td>
                        <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}>{renderSourceBadge(c.source)}</td>
                        <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{c.party}</td>
                        <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{c.type}</td>
                        <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)', fontWeight: 500 }}>{fmt(c.value)}</td>
                        <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>
                          {c.installment ? `${fmt(c.installment)}/${c.installmentPeriod === 'Monthly' ? 'mo' : 'qtr'}` : c.installmentPeriod}
                        </td>
                        <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}>
                          <ProgressBar pct={pct} color={c.status === 'On Hold' ? '#E24B4A' : c.source === 'school' ? '#1D9E75' : '#5DCAA5'} />
                        </td>
                        <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.expires}</td>
                        <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(c.status)}>{c.status}</Badge></td>
                      </tr>
                      {isExp && (
                        <tr key={`exp-${i}`}>
                          <td colSpan={9} style={{ padding: 0, borderBottom: '0.5px solid var(--border)' }}>
                            <div style={{ background: 'var(--surface)', padding: '14px 16px' }}>
                              <ExpandedDeal contract={c} />
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-subtle)', marginTop: 9 }}>Click any school deal row to expand terms and payout schedule.</div>
        </Card>
      )}

      {tab === 'school' && (
        <>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 12, lineHeight: 1.5, padding: '10px 12px', background: 'var(--surface)', borderRadius: 8 }}>
            School deals are institutional NIL agreements — the university, athletic department, or booster collective pays the athlete directly. These function like employment contracts with conditions tied to enrollment, eligibility, and participation.
          </div>
          <Card>
            <CardHeader title="School & collective agreements" action={<Btn primary>+ New school deal</Btn>} />
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr>{['Athlete','Paying party','Deal type','Total value','Installment','Conditions','Term','Status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {schoolContracts.map((c, i) => (
                  <tr key={i} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><AvatarName initials={c.initials} color={c.color} name={c.athlete} /></td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{c.party}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{c.type}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', fontWeight: 500, color: 'var(--text-primary)' }}>{fmt(c.value)}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.installment ? `${fmt(c.installment)}/${c.installmentPeriod === 'Monthly' ? 'mo' : 'qtr'}` : '—'}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}>
                      <Badge type={c.conditions?.some(x => x.toLowerCase().includes('breach')) ? 'danger' : c.conditions?.some(x => x.includes('of 2')) ? 'warn' : 'ok'}>
                        {c.conditions?.some(x => x.toLowerCase().includes('breach')) ? 'GPA breach' : c.conditions?.some(x => x.includes('of 2')) ? 'Partial' : 'All met'}
                      </Badge>
                    </td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>1 yr</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(c.status)}>{c.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <Card>
            <CardHeader title="Common contract conditions" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
              {[['Academic eligibility','Minimum GPA, credit hours, satisfactory academic progress'],['Team participation','Practice attendance, travel compliance, conduct standards'],['Enrollment status','Full-time student required; contract voids on withdrawal'],['Community duties','Appearances, alumni events, school-branded social content']].map(([t, d]) => (
                <div key={t} style={{ padding: '9px 11px', border: '0.5px solid var(--border)', borderRadius: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 3 }}>{t}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{d}</div>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}

      {tab === 'brand' && (
        <Card>
          <CardHeader title="Brand & third-party endorsements" action={<Btn primary>+ Log new deal</Btn>} />
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr>{['Athlete','Brand','Category','Deliverable','Value','Structure','Expires','Compliance'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {brandContracts.map((c, i) => (
                <tr key={i} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><AvatarName initials={c.initials} color={c.color} name={c.athlete} /></td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)', fontWeight: 500 }}>{c.party}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.type}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.deliverable}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', fontWeight: 500, color: 'var(--text-primary)' }}>{fmt(c.value)}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.installmentPeriod}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{c.expires}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(c.compliance)}>{c.compliance}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {tab === 'payouts' && (
        <>
          <Card>
            <CardHeader title="Upcoming payout schedule" />
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr>{['Due date','Athlete','Source','Party','Amount','Method','Status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
                ))}</tr>
              </thead>
              <tbody>
                {payouts.map((p, i) => (
                  <tr key={i} onMouseEnter={e => e.currentTarget.style.background='var(--surface)'} onMouseLeave={e => e.currentTarget.style.background=''}>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{p.date}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><AvatarName initials={p.initials} color={p.color} name={p.athlete} /></td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={p.source === 'school' ? 'school' : 'brand'}>{p.source === 'school' ? 'School' : 'Brand'}</Badge></td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{p.party}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', fontWeight: 600, color: 'var(--text-primary)' }}>${p.amount.toLocaleString()}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-muted)' }}>{p.method}</td>
                    <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(p.status)}>{p.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <MetricsGrid cols={3} metrics={[
            { label: 'Due this month', value: '$118,251', sub: '5 disbursements' },
            { label: 'On hold', value: '$7,917', sub: 'GPA condition breach', danger: true },
            { label: 'Next 90 days', value: '$312,000', sub: 'All contracts combined' },
          ]} />
        </>
      )}
    </div>
  );
}
