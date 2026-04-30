import { useState } from 'react';
import { athletes, nilContracts } from '../data';
import { Card, Badge, Avatar, statusBadgeType, AvatarName } from '../components/UI';

export default function Roster({ onSelectAthlete }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Offense', 'Defense', 'Eligible', 'Flagged'];
  const offensePos = ['QB', 'WR', 'RB', 'TE', 'OL'];
  const defensePos = ['LB', 'CB', 'S', 'DL', 'DE'];

  const filtered = athletes.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.pos.toLowerCase().includes(search.toLowerCase());
    if (filter === 'All') return matchSearch;
    if (filter === 'Offense') return matchSearch && offensePos.includes(a.pos);
    if (filter === 'Defense') return matchSearch && defensePos.includes(a.pos);
    if (filter === 'Eligible') return matchSearch && a.status === 'Eligible';
    if (filter === 'Flagged') return matchSearch && a.status !== 'Eligible';
    return matchSearch;
  });

  const dealCount = (id) => nilContracts.filter(c => c.athleteId === id).length;

  return (
    <div>
      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search athletes by name, position, class..."
        style={{ width: '100%', padding: '7px 11px', border: '0.5px solid var(--border)', borderRadius: 8, fontSize: 12, background: 'var(--surface)', color: 'var(--text-primary)', marginBottom: 10, fontFamily: 'inherit' }}
      />
      <div style={{ display: 'flex', gap: 6, marginBottom: 12, flexWrap: 'wrap' }}>
        {filters.map(f => (
          <span key={f} onClick={() => setFilter(f)} style={{
            fontSize: 11, padding: '3px 10px', border: '0.5px solid var(--border)',
            borderRadius: 20, cursor: 'pointer',
            background: filter === f ? '#E6F1FB' : 'var(--card)',
            color: filter === f ? '#0C447C' : 'var(--text-muted)',
            borderColor: filter === f ? '#85B7EB' : 'var(--border)',
          }}>{f}</span>
        ))}
      </div>
      <Card>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr>
                {['Athlete', 'Pos', 'Year', 'GPA', 'Weight', 'NIL deals', 'Medical', 'Status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '7px 9px', color: 'var(--text-muted)', borderBottom: '0.5px solid var(--border)', fontWeight: 500, fontSize: 11 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id}
                  onClick={() => onSelectAthlete(a.id)}
                  style={{ cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--surface)'}
                  onMouseLeave={e => e.currentTarget.style.background = ''}
                >
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}>
                    <AvatarName initials={a.initials} color={a.color} name={a.name} />
                  </td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{a.pos}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{a.year}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: a.gpa < 2.0 ? '#E24B4A' : 'var(--text-primary)', fontWeight: a.gpa < 2.0 ? 600 : 400 }}>{a.gpa}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: 'var(--text-primary)' }}>{a.weight} lbs</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)', color: dealCount(a.id) > 0 ? '#185FA5' : 'var(--text-muted)' }}>{dealCount(a.id) > 0 ? `${dealCount(a.id)} deals` : '—'}</td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(a.medical)}>{a.medical}</Badge></td>
                  <td style={{ padding: '8px 9px', borderBottom: '0.5px solid var(--border)' }}><Badge type={statusBadgeType(a.status)}>{a.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
