import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import Roster from './pages/Roster';
import NIL from './pages/NIL';
import { Academics, Health, Nutrition, Workouts, Compliance, AthleteProfile } from './pages/Pages';

const navItems = [
  { section: 'Overview', items: [{ id: 'dashboard', label: 'Dashboard' }, { id: 'roster', label: 'Roster' }] },
  { section: 'Athlete', items: [{ id: 'nil', label: 'NIL & Contracts' }, { id: 'academics', label: 'Academics' }, { id: 'health', label: 'Health & Medical' }, { id: 'nutrition', label: 'Nutrition' }, { id: 'workouts', label: 'Workouts' }] },
  { section: 'Compliance', items: [{ id: 'compliance', label: 'Eligibility' }, { id: 'reports', label: 'Reports' }] },
];

const pageTitles = { dashboard: 'Dashboard', roster: 'Roster', nil: 'NIL & Contracts', academics: 'Academics', health: 'Health & Medical', nutrition: 'Nutrition', workouts: 'Workouts', compliance: 'Eligibility', reports: 'Reports', profile: 'Athlete Profile' };

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [selectedAthlete, setSelectedAthlete] = useState(null);

  const navigate = (id) => { setPage(id); setSelectedAthlete(null); };
  const selectAthlete = (id) => { setSelectedAthlete(id); setPage('profile'); };

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard onNavigate={navigate} />;
      case 'roster': return <Roster onSelectAthlete={selectAthlete} />;
      case 'nil': return <NIL />;
      case 'academics': return <Academics />;
      case 'health': return <Health />;
      case 'nutrition': return <Nutrition />;
      case 'workouts': return <Workouts />;
      case 'compliance': return <Compliance />;
      case 'profile': return <AthleteProfile athleteId={selectedAthlete} onBack={() => setPage('roster')} />;
      default: return <div style={{ padding: 40, color: 'var(--text-muted)', fontSize: 14 }}>Coming soon.</div>;
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: 'var(--bg)', overflow: 'hidden' }}>
      <div style={{ width: 200, background: 'var(--card)', borderRight: '0.5px solid var(--border)', display: 'flex', flexDirection: 'column', flexShrink: 0, overflowY: 'auto' }}>
        <div style={{ padding: '16px 16px 14px', borderBottom: '0.5px solid var(--border)' }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>Apex Athletics</div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>University of California</div>
        </div>
        {navItems.map(({ section, items }) => (
          <div key={section}>
            <div style={{ padding: '12px 8px 3px 14px', fontSize: 10, color: 'var(--text-subtle)', letterSpacing: '0.07em', textTransform: 'uppercase', fontWeight: 600 }}>{section}</div>
            {items.map(item => (
              <div key={item.id} onClick={() => navigate(item.id)} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '7px 10px', fontSize: 13, cursor: 'pointer',
                borderRadius: 7, margin: '1px 6px',
                background: page === item.id ? 'var(--surface)' : 'transparent',
                color: page === item.id ? 'var(--text-primary)' : 'var(--text-muted)',
                fontWeight: page === item.id ? 600 : 400,
              }}
                onMouseEnter={e => { if (page !== item.id) e.currentTarget.style.background = 'var(--surface)'; }}
                onMouseLeave={e => { if (page !== item.id) e.currentTarget.style.background = 'transparent'; }}
              >
                <div style={{ width: 6, height: 6, borderRadius: 2, background: page === item.id ? '#185FA5' : 'var(--border-strong)', flexShrink: 0 }} />
                {item.label}
              </div>
            ))}
          </div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ padding: '12px 16px', borderTop: '0.5px solid var(--border)', fontSize: 11, color: 'var(--text-subtle)' }}>
          Spring 2026 · Football
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minWidth: 0 }}>
        <div style={{ padding: '12px 20px', background: 'var(--card)', borderBottom: '0.5px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)' }}>{pageTitles[page] || 'Dashboard'}</div>
          <button style={{ background: '#185FA5', color: '#E6F1FB', border: 'none', padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
            + Add athlete
          </button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
          {renderPage()}
        </div>
      </div>
    </div>
  );
}
