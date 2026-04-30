import { useState } from 'react';

const styles = `
  .v2 * { box-sizing: border-box; margin: 0; padding: 0; }
  .v2 { font-family: 'Sora', -apple-system, BlinkMacSystemFont, sans-serif; background: #F7F6F3; color: #111110; font-size: 13px; height: 100vh; overflow: hidden; }
  .v2 .app { display: flex; height: 100vh; overflow: hidden; }
  .v2 .sidebar { width: 210px; background: #fff; border-right: 1px solid rgba(0,0,0,0.08); display: flex; flex-direction: column; flex-shrink: 0; overflow-y: auto; }
  .v2 .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; min-width: 0; }
  .v2 .topbar { padding: 12px 20px; background: #fff; border-bottom: 1px solid rgba(0,0,0,0.08); display: flex; align-items: center; justify-content: space-between; flex-shrink: 0; }
  .v2 .content { flex: 1; overflow-y: auto; padding: 18px 20px; }
  .v2 .sb-logo { padding: 16px; border-bottom: 1px solid rgba(0,0,0,0.08); }
  .v2 .sb-logo-text { font-size: 16px; font-weight: 800; color: #111110; letter-spacing: -.03em; }
  .v2 .sb-logo-text span { color: #1A5CA8; }
  .v2 .sb-logo-sub { font-size: 10px; color: #9B9A96; margin-top: 2px; }
  .v2 .sb-section { padding: 12px 8px 3px 14px; font-size: 9px; color: #9B9A96; letter-spacing: .09em; text-transform: uppercase; font-weight: 600; }
  .v2 .ni { display: flex; align-items: center; gap: 8px; padding: 7px 10px; font-size: 12px; cursor: pointer; border-radius: 8px; margin: 1px 5px; color: #6B6A66; font-weight: 400; transition: all .12s; }
  .v2 .ni:hover { background: #F0EFEB; color: #111110; }
  .v2 .ni.on { background: #E8F1FB; color: #1A5CA8; font-weight: 600; }
  .v2 .ni-dot { width: 5px; height: 5px; border-radius: 50%; background: rgba(0,0,0,0.15); flex-shrink: 0; }
  .v2 .ni.on .ni-dot { background: #1A5CA8; }
  .v2 .sb-footer { padding: 12px 14px; border-top: 1px solid rgba(0,0,0,0.08); font-size: 10px; color: #9B9A96; margin-top: auto; }
  .v2 .tb-title { font-size: 15px; font-weight: 700; color: #111110; letter-spacing: -.02em; }
  .v2 .tb-right { display: flex; align-items: center; gap: 8px; }
  .v2 .btn-p { background: #1A5CA8; color: white; border: none; padding: 7px 14px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: inherit; }
  .v2 .btn-g { background: #fff; color: #111110; border: 1px solid rgba(0,0,0,0.15); padding: 6px 12px; border-radius: 8px; font-size: 12px; cursor: pointer; font-family: inherit; }
  .v2 .metrics { display: grid; gap: 10px; margin-bottom: 16px; }
  .v2 .m4 { grid-template-columns: repeat(4,1fr); }
  .v2 .m3 { grid-template-columns: repeat(3,1fr); }
  .v2 .m2 { grid-template-columns: repeat(2,1fr); }
  .v2 .met { background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 10px; padding: 12px 14px; }
  .v2 .met-lbl { font-size: 10px; color: #6B6A66; margin-bottom: 4px; font-weight: 500; }
  .v2 .met-val { font-size: 21px; font-weight: 700; color: #111110; letter-spacing: -.02em; }
  .v2 .met-sub { font-size: 10px; color: #9B9A96; margin-top: 2px; }
  .v2 .card { background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; padding: 14px 16px; margin-bottom: 12px; }
  .v2 .card-hdr { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  .v2 .card-title { font-size: 10px; font-weight: 700; color: #6B6A66; text-transform: uppercase; letter-spacing: .07em; }
  .v2 .row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
  .v2 .badge { display: inline-block; font-size: 10px; padding: 2px 8px; border-radius: 20px; font-weight: 600; white-space: nowrap; }
  .v2 .b-ok { background: #E2F5EE; color: #1B8F5E; }
  .v2 .b-warn { background: #FEF3C7; color: #D97706; }
  .v2 .b-danger { background: #FEE2E2; color: #DC2626; }
  .v2 .b-info { background: #E8F1FB; color: #1A5CA8; }
  .v2 .b-purple { background: #EDE9FE; color: #6D28D9; }
  .v2 .b-school { background: #EDE9FE; color: #6D28D9; }
  .v2 .b-brand { background: #E2F5EE; color: #1B8F5E; }
  .v2 .b-ai { background: linear-gradient(135deg,#EDE9FE,#E8F1FB); color: #6D28D9; border: 1px solid rgba(109,40,217,.15); }
  .v2 table { width: 100%; border-collapse: collapse; font-size: 12px; }
  .v2 th { text-align: left; padding: 7px 9px; color: #6B6A66; border-bottom: 1px solid rgba(0,0,0,0.08); font-weight: 600; font-size: 10px; letter-spacing: .04em; text-transform: uppercase; }
  .v2 td { padding: 8px 9px; border-bottom: 1px solid rgba(0,0,0,0.08); color: #111110; }
  .v2 tr:last-child td { border-bottom: none; }
  .v2 tr.click:hover td { background: #F0EFEB; cursor: pointer; }
  .v2 .av { width: 26px; height: 26px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; flex-shrink: 0; }
  .v2 .av-b { background: #E6F1FB; color: #0C447C; }
  .v2 .av-p { background: #EDE9FE; color: #4C1D95; }
  .v2 .av-t { background: #D1FAE5; color: #065F46; }
  .v2 .av-a { background: #FEF3C7; color: #92400E; }
  .v2 .av-c { background: #FEE2E2; color: #991B1B; }
  .v2 .av-lg { width: 50px; height: 50px; border-radius: 50%; font-size: 15px; font-weight: 700; display: flex; align-items: center; justify-content: center; }
  .v2 .anrow { display: flex; align-items: center; gap: 7px; }
  .v2 .tabs { display: flex; border-bottom: 1px solid rgba(0,0,0,0.08); margin-bottom: 14px; }
  .v2 .tab { font-size: 12px; padding: 8px 14px; cursor: pointer; color: #6B6A66; border-bottom: 2px solid transparent; margin-bottom: -1px; font-weight: 400; }
  .v2 .tab.on { color: #1A5CA8; border-bottom-color: #1A5CA8; font-weight: 600; }
  .v2 .arow { display: flex; align-items: center; gap: 9px; padding: 7px 0; border-bottom: 1px solid rgba(0,0,0,0.08); }
  .v2 .arow:last-child { border-bottom: none; }
  .v2 .ainfo { flex: 1; min-width: 0; }
  .v2 .aname { font-size: 12px; font-weight: 600; color: #111110; }
  .v2 .adet { font-size: 11px; color: #6B6A66; }
  .v2 .alrt { display: flex; align-items: flex-start; gap: 9px; padding: 8px 0; border-bottom: 1px solid rgba(0,0,0,0.08); }
  .v2 .alrt:last-child { border-bottom: none; }
  .v2 .adot { width: 7px; height: 7px; border-radius: 50%; flex-shrink: 0; margin-top: 4px; }
  .v2 .d-red { background: #DC2626; } .v2 .d-amber { background: #D97706; } .v2 .d-blue { background: #1A5CA8; } .v2 .d-purple { background: #6D28D9; }
  .v2 .prog-wrap { display: flex; align-items: center; gap: 5px; }
  .v2 .prog-bar { height: 4px; background: #F0EFEB; border-radius: 3px; overflow: hidden; width: 48px; flex-shrink: 0; }
  .v2 .prog-fill { height: 100%; border-radius: 3px; }
  .v2 .ai-card { background: linear-gradient(135deg,#F5F3FF,#EFF6FF); border: 1px solid rgba(109,40,217,.12); border-radius: 12px; padding: 14px 16px; margin-bottom: 12px; }
  .v2 .ai-alert { display: flex; align-items: flex-start; gap: 10px; padding: 10px 12px; background: white; border-radius: 8px; margin-bottom: 8px; border: 1px solid rgba(109,40,217,.1); }
  .v2 .ai-alert:last-child { margin-bottom: 0; }
  .v2 .ai-icon { font-size: 16px; flex-shrink: 0; }
  .v2 .ai-text { font-size: 12px; color: #111110; line-height: 1.5; }
  .v2 .ai-sub { font-size: 11px; color: #6B6A66; margin-top: 2px; }
  .v2 .p-hero { display: flex; align-items: center; gap: 14px; margin-bottom: 14px; padding: 14px; background: #F0EFEB; border-radius: 12px; }
  .v2 .p-name { font-size: 16px; font-weight: 800; color: #111110; letter-spacing: -.03em; }
  .v2 .p-det { font-size: 12px; color: #6B6A66; margin-top: 2px; }
  .v2 .p-tags { display: flex; gap: 5px; margin-top: 7px; flex-wrap: wrap; }
  .v2 .g3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 10px; margin-bottom: 12px; }
  .v2 .sc { background: #F0EFEB; border-radius: 8px; padding: 10px 12px; }
  .v2 .sc-lbl { font-size: 10px; color: #6B6A66; margin-bottom: 3px; font-weight: 500; }
  .v2 .sc-val { font-size: 17px; font-weight: 700; color: #111110; }
  .v2 .wearable-row { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px solid rgba(0,0,0,0.08); }
  .v2 .wearable-row:last-child { border-bottom: none; }
  .v2 .recovery-ring { width: 36px; height: 36px; border-radius: 50%; border: 3px solid #1B8F5E; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 700; color: #1B8F5E; flex-shrink: 0; }
  .v2 .recovery-ring.warn { border-color: #D97706; color: #D97706; }
  .v2 .recovery-ring.danger { border-color: #DC2626; color: #DC2626; }
  .v2 .meal-item { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-bottom: 1px solid rgba(0,0,0,0.08); }
  .v2 .meal-item:last-child { border-bottom: none; }
  .v2 .meal-emoji { font-size: 20px; flex-shrink: 0; }
  .v2 .meal-info { flex: 1; }
  .v2 .meal-name { font-size: 12px; font-weight: 600; color: #111110; }
  .v2 .meal-cals { font-size: 11px; color: #6B6A66; }
  .v2 .meal-tags { display: flex; gap: 4px; margin-top: 3px; flex-wrap: wrap; }
  .v2 .meal-tag { font-size: 9px; padding: 1px 6px; border-radius: 20px; background: #F0EFEB; color: #6B6A66; font-weight: 500; }
  .v2 .btn-add { font-size: 11px; padding: 4px 10px; background: #E8F1FB; color: #1A5CA8; border: none; border-radius: 6px; cursor: pointer; font-family: inherit; font-weight: 600; }
  .v2 .contract-file { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-bottom: 1px solid rgba(0,0,0,0.08); }
  .v2 .contract-file:last-child { border-bottom: none; }
  .v2 .file-icon { width: 32px; height: 32px; background: #FEE2E2; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0; }
  .v2 .file-info { flex: 1; }
  .v2 .file-name { font-size: 12px; font-weight: 600; color: #111110; }
  .v2 .file-meta { font-size: 11px; color: #6B6A66; }
  .v2 .bank-card { background: linear-gradient(135deg,#1A5CA8,#1B8F5E); border-radius: 12px; padding: 16px 18px; color: white; margin-bottom: 12px; }
  .v2 .bank-label { font-size: 10px; opacity: .7; letter-spacing: .06em; text-transform: uppercase; margin-bottom: 4px; }
  .v2 .bank-val { font-size: 14px; font-weight: 700; font-family: monospace; letter-spacing: .1em; }
  .v2 .bank-row { display: flex; gap: 24px; margin-top: 10px; }
  .v2 .cal-grid { display: grid; grid-template-columns: repeat(7,1fr); gap: 4px; margin-bottom: 12px; }
  .v2 .cal-day-label { font-size: 9px; color: #9B9A96; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; margin-bottom: 4px; text-align: center; }
  .v2 .cal-slot { min-height: 48px; border-radius: 6px; background: #F0EFEB; border: 1px solid rgba(0,0,0,0.08); padding: 4px; }
  .v2 .cal-event { font-size: 9px; font-weight: 600; padding: 2px 4px; border-radius: 4px; margin-bottom: 2px; line-height: 1.3; background: #E8F1FB; color: #1A5CA8; }
  .v2 .cal-event.green { background: #E2F5EE; color: #1B8F5E; }
  .v2 .cal-event.purple { background: #EDE9FE; color: #6D28D9; }
  .v2 .cal-event.amber { background: #FEF3C7; color: #D97706; }
  .v2 .earnings-bar { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
  .v2 .earnings-label { font-size: 11px; color: #6B6A66; width: 120px; flex-shrink: 0; }
  .v2 .earnings-track { flex: 1; height: 8px; background: #F0EFEB; border-radius: 4px; overflow: hidden; }
  .v2 .earnings-fill { height: 100%; border-radius: 4px; background: #1A5CA8; }
  .v2 .earnings-val { font-size: 11px; font-weight: 600; color: #111110; width: 70px; text-align: right; }
  .v2 .rev-sport { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-bottom: 1px solid rgba(0,0,0,0.08); }
  .v2 .rev-sport:last-child { border-bottom: none; }
  .v2 .sport-name { font-size: 12px; font-weight: 600; width: 100px; flex-shrink: 0; }
  .v2 .sport-track { flex: 1; height: 6px; background: #F0EFEB; border-radius: 3px; overflow: hidden; }
  .v2 .sport-fill { height: 100%; border-radius: 3px; }
  .v2 .sport-amt { font-size: 12px; font-weight: 700; color: #111110; width: 80px; text-align: right; }
  .v2 .nl-input { flex: 1; padding: 10px 14px; border: 1px solid #1A5CA8; border-radius: 8px; font-size: 13px; background: #fff; color: #111110; font-family: inherit; }
  .v2 .search { width: 100%; padding: 7px 11px; border: 1px solid rgba(0,0,0,0.08); border-radius: 8px; font-size: 12px; background: #F0EFEB; color: #111110; margin-bottom: 10px; font-family: inherit; }
  .v2 .chips { display: flex; gap: 6px; margin-bottom: 12px; flex-wrap: wrap; }
  .v2 .chip { font-size: 11px; padding: 3px 10px; border: 1px solid rgba(0,0,0,0.08); border-radius: 20px; cursor: pointer; background: #fff; color: #6B6A66; }
  .v2 .chip.on { background: #E8F1FB; border-color: rgba(26,92,168,.3); color: #1A5CA8; font-weight: 600; }
  .v2 .ai-badge { display: inline-flex; align-items: center; gap: 4px; font-size: 9px; padding: 2px 7px; background: linear-gradient(135deg,#6D28D9,#1A5CA8); color: white; border-radius: 20px; font-weight: 600; }
  .v2 ::-webkit-scrollbar { width: 5px; height: 5px; }
  .v2 ::-webkit-scrollbar-track { background: transparent; }
  .v2 ::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.15); border-radius: 3px; }
`;

const navItems = [
  { section: 'Overview', items: [{ id: 'dashboard', label: 'Dashboard' }, { id: 'roster', label: 'Roster' }] },
  { section: 'Athlete', items: [{ id: 'nil', label: 'NIL & Contracts' }, { id: 'revshare', label: 'Revenue Sharing' }, { id: 'financial', label: 'Direct Deposit & 1099s' }, { id: 'academics', label: 'Academics' }, { id: 'schedule', label: 'Class Schedule' }, { id: 'health', label: 'Health & Medical' }, { id: 'wearables', label: 'Wearables & Recovery' }, { id: 'nutrition', label: 'Nutrition & Weight' }, { id: 'meals', label: 'Meal Ordering' }, { id: 'workouts', label: 'Workouts' }, { id: 'workout-schedule', label: 'Practice Schedule' }] },
  { section: 'Compliance', items: [{ id: 'compliance', label: 'Eligibility' }, { id: 'contracts-vault', label: 'Contract Vault' }] },
  { section: 'AI Insights ✦', items: [{ id: 'ai', label: 'AI Dashboard' }] },
];

const titles = { dashboard: 'Dashboard', roster: 'Roster', nil: 'NIL & Contracts', revshare: 'Revenue Sharing', financial: 'Direct Deposit & 1099s', academics: 'Academics', schedule: 'Class Schedule', health: 'Health & Medical', wearables: 'Wearables & Recovery', nutrition: 'Nutrition & Weight', meals: 'Meal Ordering', workouts: 'Workouts', 'workout-schedule': 'Practice Schedule', compliance: 'Eligibility', 'contracts-vault': 'Contract Vault', ai: 'AI Insights', profile: 'Marcus Jones' };

const Av = ({ i, c, size = 26 }) => {
  const colors = { b: ['#E6F1FB','#0C447C'], p: ['#EDE9FE','#4C1D95'], t: ['#D1FAE5','#065F46'], a: ['#FEF3C7','#92400E'], c: ['#FEE2E2','#991B1B'] };
  const [bg, fg] = colors[c] || colors.b;
  return <div style={{ width: size, height: size, borderRadius: '50%', background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.34, fontWeight: 700, flexShrink: 0 }}>{i}</div>;
};

const Badge = ({ type = 'ok', children }) => <span className={`badge b-${type}`}>{children}</span>;

const Met = ({ label, value, sub }) => (
  <div className="met"><div className="met-lbl">{label}</div><div className="met-val">{value}</div>{sub && <div className="met-sub">{sub}</div>}</div>
);

const ARow = ({ av, color, name, det, right }) => (
  <div className="arow">
    <Av i={av} c={color} />
    <div className="ainfo"><div className="aname">{name}</div>{det && <div className="adet">{det}</div>}</div>
    {right}
  </div>
);

const AnRow = ({ av, color, name }) => (
  <div className="anrow"><Av i={av} c={color} />{name}</div>
);

const Prog = ({ pct, color = '#1B8F5E' }) => (
  <div className="prog-wrap">
    <div className="prog-bar"><div className="prog-fill" style={{ width: `${pct}%`, background: color }} /></div>
    <span style={{ fontSize: 11, color: '#6B6A66' }}>{pct}%</span>
  </div>
);

const Tabs = ({ tabs, active, onChange }) => (
  <div className="tabs">
    {tabs.map(t => <div key={t.id} className={`tab${active === t.id ? ' on' : ''}`} onClick={() => onChange(t.id)}>{t.label}</div>)}
  </div>
);

function Dashboard({ onNav }) {
  return (
    <div>
      <div className="metrics m4">
        <Met label="Active athletes" value="127" sub="↑ 3 from last semester" />
        <Met label="Total NIL + rev share" value="$5.8M" sub="52 contracts active" />
        <Met label="Avg GPA" value="3.12" sub="6 eligibility alerts" />
        <Met label="Injured / out" value="9" sub="2 returning this week" />
      </div>
      <div className="ai-card">
        <div className="card-hdr"><div className="card-title" style={{ color: '#6D28D9' }}>✦ AI Insights — Monday digest</div><Badge type="ai">Powered by AI</Badge></div>
        <div className="ai-alert"><div className="ai-icon">🚨</div><div><div className="ai-text"><strong>Injury risk — Tyrone Parker (LB)</strong> — Recovery 31% for 4 days + high practice load. Recommend modified practice today.</div><div className="ai-sub">Whoop + Catapult · Updated 6:02 AM</div></div></div>
        <div className="ai-alert"><div className="ai-icon">📉</div><div><div className="ai-text"><strong>Eligibility warning — Devon Smith (RB)</strong> — GPA declining 6 weeks. Currently 1.9. Projected below 1.8 by midterm. Academic advisor notified.</div><div className="ai-sub">SIS data · 6 weeks to ineligibility</div></div></div>
        <div className="ai-alert"><div className="ai-icon">📋</div><div><div className="ai-text"><strong>NIL contract flagged — Kyle Williams</strong> — Dealership contract exclusivity clause conflicts with Under Armour. Review before signing.</div><div className="ai-sub">Contract analyzer · Uploaded yesterday</div></div></div>
      </div>
      <div className="row2">
        <div className="card">
          <div className="card-hdr"><div className="card-title">Roster snapshot</div></div>
          <ARow av="MJ" color="p" name="Marcus Jones" det="QB · Senior" right={<Badge type="ok">Eligible</Badge>} />
          <ARow av="JT" color="b" name="Jordan Thomas" det="WR · Junior" right={<Badge type="ok">Eligible</Badge>} />
          <ARow av="DS" color="a" name="Devon Smith" det="RB · Sophomore" right={<Badge type="warn">GPA watch</Badge>} />
          <ARow av="KW" color="c" name="Kyle Williams" det="OL · Senior" right={<Badge type="danger">Injured</Badge>} />
          <ARow av="TP" color="t" name="Tyrone Parker" det="LB · Junior" right={<Badge type="warn">Risk flag</Badge>} />
          <div style={{ marginTop: 10, fontSize: 12, color: '#1A5CA8', cursor: 'pointer' }} onClick={() => onNav('roster')}>View full roster →</div>
        </div>
        <div className="card">
          <div className="card-hdr"><div className="card-title">Alerts & flags</div></div>
          <div className="alrt"><div className="adot d-red" /><div><div style={{ fontSize: 12 }}>Devon Smith GPA 1.9 — NIL payout on hold</div><div style={{ fontSize: 10, color: '#9B9A96', marginTop: 1 }}>Today, 8:04 AM</div></div></div>
          <div className="alrt"><div className="adot d-purple" /><div><div style={{ fontSize: 12 }}>Tyrone Parker — AI injury risk flag (Whoop)</div><div style={{ fontSize: 10, color: '#9B9A96', marginTop: 1 }}>Today, 6:02 AM</div></div></div>
          <div className="alrt"><div className="adot d-amber" /><div><div style={{ fontSize: 12 }}>2 NIL brand deals expiring in 14 days</div><div style={{ fontSize: 10, color: '#9B9A96', marginTop: 1 }}>Yesterday</div></div></div>
          <div className="alrt"><div className="adot d-blue" /><div><div style={{ fontSize: 12 }}>Revenue share Q2 disbursement due May 15</div><div style={{ fontSize: 10, color: '#9B9A96', marginTop: 1 }}>2 days ago</div></div></div>
          <div className="alrt"><div className="adot d-blue" /><div><div style={{ fontSize: 12 }}>14 spring medical clearances due in 7 days</div><div style={{ fontSize: 10, color: '#9B9A96', marginTop: 1 }}>3 days ago</div></div></div>
        </div>
      </div>
      <div className="metrics m3">
        <Met label="School NIL deals" value="$2.1M" sub="14 athletes" />
        <Met label="Revenue share pool" value="$20M" sub="Q2 disbursement pending" />
        <Met label="Brand endorsements" value="$1.1M" sub="38 active deals" />
      </div>
    </div>
  );
}

function Roster({ onProfile }) {
  return (
    <div>
      <input className="search" placeholder="Search athletes..." />
      <div className="chips">
        {['All','Offense','Defense','Eligible','Flagged'].map((f,i) => <div key={f} className={`chip${i===0?' on':''}`}>{f}</div>)}
      </div>
      <div className="card">
        <table>
          <thead><tr><th>Athlete</th><th>Pos</th><th>Year</th><th>GPA</th><th>Weight</th><th>Recovery</th><th>NIL deals</th><th>Medical</th><th>Status</th></tr></thead>
          <tbody>
            {[
              { av:'MJ',c:'p',name:'Marcus Jones',pos:'QB',yr:'Senior',gpa:'3.7',wt:'215',rec:'82%',recT:'ok',nil:'5 deals',med:'Cleared',medT:'ok',st:'Eligible',stT:'ok' },
              { av:'JT',c:'b',name:'Jordan Thomas',pos:'WR',yr:'Junior',gpa:'3.4',wt:'183',rec:'76%',recT:'ok',nil:'3 deals',med:'Cleared',medT:'ok',st:'Eligible',stT:'ok' },
              { av:'DS',c:'a',name:'Devon Smith',pos:'RB',yr:'Soph',gpa:'1.9',wt:'210',rec:'54%',recT:'warn',nil:'Hold',med:'Cleared',medT:'ok',st:'GPA watch',stT:'warn',gpaRed:true },
              { av:'KW',c:'c',name:'Kyle Williams',pos:'OL',yr:'Senior',gpa:'2.9',wt:'310',rec:'54%',recT:'warn',nil:'1 deal',med:'Injured',medT:'danger',st:'Out',stT:'danger' },
              { av:'TP',c:'t',name:'Tyrone Parker',pos:'LB',yr:'Junior',gpa:'3.1',wt:'235',rec:'31%',recT:'danger',nil:'2 deals',med:'Cleared',medT:'ok',st:'Risk flag',stT:'warn' },
            ].map(r => (
              <tr key={r.av} className="click" onClick={onProfile}>
                <td><AnRow av={r.av} color={r.c} name={r.name} /></td>
                <td>{r.pos}</td><td>{r.yr}</td>
                <td style={{ color: r.gpaRed ? '#DC2626' : undefined, fontWeight: r.gpaRed ? 700 : 400 }}>{r.gpa}</td>
                <td>{r.wt}</td>
                <td><Badge type={r.recT}>{r.rec}</Badge></td>
                <td style={{ color: r.nil === 'Hold' ? '#DC2626' : '#1A5CA8' }}>{r.nil}</td>
                <td><Badge type={r.medT}>{r.med}</Badge></td>
                <td><Badge type={r.stT}>{r.st}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function NIL() {
  const [tab, setTab] = useState('all');
  return (
    <div>
      <div className="metrics m4">
        <Met label="Total NIL value" value="$3.2M" sub="This academic year" />
        <Met label="School / institutional" value="$2.1M" sub="14 agreements" />
        <Met label="Brand endorsements" value="$1.1M" sub="38 deals" />
        <Met label="Pending review" value="5" sub="Compliance queue" />
      </div>
      <Tabs tabs={[{id:'all',label:'All contracts'},{id:'school',label:'School deals'},{id:'brand',label:'Brand deals'},{id:'payouts',label:'Payout schedule'}]} active={tab} onChange={setTab} />
      {tab==='all' && <div className="card">
        <div className="card-hdr"><div className="card-title">All active contracts</div><button className="btn-p">+ New contract</button></div>
        <table><thead><tr><th>Athlete</th><th>Source</th><th>Party</th><th>Value</th><th>Progress</th><th>Expires</th><th>Status</th></tr></thead>
        <tbody>
          <tr className="click"><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td><Badge type="school">School</Badge></td><td>SMC Athletics</td><td>$500,000</td><td><Prog pct={67} /></td><td>Aug '26</td><td><Badge type="ok">Active</Badge></td></tr>
          <tr className="click"><td><AnRow av="JT" color="b" name="Jordan Thomas" /></td><td><Badge type="school">School</Badge></td><td>SMC Athletics</td><td>$180,000</td><td><Prog pct={50} /></td><td>Aug '26</td><td><Badge type="ok">Active</Badge></td></tr>
          <tr className="click"><td><AnRow av="DS" color="a" name="Devon Smith" /></td><td><Badge type="school">School</Badge></td><td>SMC Athletics</td><td>$95,000</td><td><Prog pct={20} color="#DC2626" /></td><td>Aug '26</td><td><Badge type="danger">On hold</Badge></td></tr>
          <tr className="click"><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td><Badge type="brand">Brand</Badge></td><td>Nike</td><td>$120,000</td><td><Prog pct={58} color="#1A5CA8" /></td><td>Aug '26</td><td><Badge type="ok">Active</Badge></td></tr>
          <tr className="click"><td><AnRow av="JT" color="b" name="Jordan Thomas" /></td><td><Badge type="brand">Brand</Badge></td><td>Under Armour</td><td>$55,000</td><td><Prog pct={75} color="#1A5CA8" /></td><td>May '26</td><td><Badge type="warn">Expiring</Badge></td></tr>
        </tbody></table>
      </div>}
      {tab==='school' && <div className="card"><div className="card-hdr"><div className="card-title">School & collective agreements</div><button className="btn-p">+ New school deal</button></div>
        <table><thead><tr><th>Athlete</th><th>Party</th><th>Value</th><th>Installment</th><th>Conditions</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td>SMC Athletics</td><td>$500,000</td><td>$41,667/mo</td><td><Badge type="ok">All met</Badge></td><td><Badge type="ok">Active</Badge></td></tr>
          <tr><td><AnRow av="JT" color="b" name="Jordan Thomas" /></td><td>SMC Athletics</td><td>$180,000</td><td>$15,000/mo</td><td><Badge type="warn">1 of 2 appearances</Badge></td><td><Badge type="ok">Active</Badge></td></tr>
          <tr><td><AnRow av="DS" color="a" name="Devon Smith" /></td><td>SMC Athletics</td><td>$95,000</td><td>$7,917/mo</td><td><Badge type="danger">GPA breach</Badge></td><td><Badge type="danger">On hold</Badge></td></tr>
        </tbody></table>
      </div>}
      {tab==='brand' && <div className="card"><div className="card-hdr"><div className="card-title">Brand & third-party endorsements</div><button className="btn-p">+ Log deal</button></div>
        <table><thead><tr><th>Athlete</th><th>Brand</th><th>Type</th><th>Value</th><th>Expires</th><th>Compliance</th></tr></thead>
        <tbody>
          <tr><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td>Nike</td><td>Endorsement</td><td>$120,000</td><td>Aug '26</td><td><Badge type="ok">Filed</Badge></td></tr>
          <tr><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td>Gatorade</td><td>Social media</td><td>$45,000</td><td>Dec '26</td><td><Badge type="ok">Filed</Badge></td></tr>
          <tr><td><AnRow av="JT" color="b" name="Jordan Thomas" /></td><td>Under Armour</td><td>Apparel</td><td>$55,000</td><td>May '26</td><td><Badge type="warn">Expiring</Badge></td></tr>
        </tbody></table>
      </div>}
      {tab==='payouts' && <div className="card"><div className="card-hdr"><div className="card-title">Upcoming payouts</div></div>
        <table><thead><tr><th>Date</th><th>Athlete</th><th>Source</th><th>Amount</th><th>Method</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td>May 1</td><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td><Badge type="school">School</Badge></td><td style={{fontWeight:700}}>$41,667</td><td>Direct deposit</td><td><Badge type="info">Scheduled</Badge></td></tr>
          <tr><td>May 1</td><td><AnRow av="JT" color="b" name="Jordan Thomas" /></td><td><Badge type="school">School</Badge></td><td style={{fontWeight:700}}>$15,000</td><td>Direct deposit</td><td><Badge type="info">Scheduled</Badge></td></tr>
          <tr><td>May 1</td><td><AnRow av="DS" color="a" name="Devon Smith" /></td><td><Badge type="school">School</Badge></td><td style={{fontWeight:700}}>$7,917</td><td>Direct deposit</td><td><Badge type="danger">On hold</Badge></td></tr>
          <tr><td>May 10</td><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td><Badge type="brand">Brand</Badge></td><td style={{fontWeight:700}}>$10,000</td><td>Wire</td><td><Badge type="info">Scheduled</Badge></td></tr>
        </tbody></table>
      </div>}
    </div>
  );
}

function RevShare() {
  return (
    <div>
      <div className="metrics m3">
        <Met label="Annual pool (House settlement)" value="$20M" sub="Per school per year" />
        <Met label="Distributed YTD" value="$8.2M" sub="Q1 + Q2 disbursed" />
        <Met label="Remaining this year" value="$11.8M" sub="Q3 + Q4 pending" />
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Pool distribution by sport</div><Badge type="ai">✦ AI optimizer</Badge></div>
        {[['🏈 Football','72%','#1A5CA8','$14.4M'],['🏀 Basketball','12%','#1B8F5E','$2.4M'],['⚾ Baseball','6%','#D97706','$1.2M'],['⚽ Soccer','4%','#6D28D9','$800K'],['🏊 Other','6%','#9B9A96','$1.2M']].map(([n,p,c,v]) => (
          <div key={n} className="rev-sport"><div className="sport-name">{n}</div><div className="sport-track"><div className="sport-fill" style={{width:p,background:c}}/></div><div className="sport-amt">{v}</div></div>
        ))}
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Top athlete payments</div><button className="btn-p">+ Add payment</button></div>
        <table><thead><tr><th>Athlete</th><th>Sport</th><th>Annual share</th><th>Paid YTD</th><th>Next payment</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td>Football</td><td>$450,000</td><td>$225,000</td><td>Jun 1</td><td><Badge type="ok">Active</Badge></td></tr>
          <tr><td><AnRow av="JT" color="b" name="Jordan Thomas" /></td><td>Football</td><td>$280,000</td><td>$140,000</td><td>Jun 1</td><td><Badge type="ok">Active</Badge></td></tr>
          <tr><td><AnRow av="DS" color="a" name="Devon Smith" /></td><td>Football</td><td>$180,000</td><td>$45,000</td><td>—</td><td><Badge type="danger">GPA hold</Badge></td></tr>
        </tbody></table>
      </div>
    </div>
  );
}

function Financial() {
  const [tab, setTab] = useState('dd');
  return (
    <div>
      <div className="metrics m3">
        <Met label="Athletes with direct deposit" value="112" sub="of 127 set up" />
        <Met label="Payouts this month" value="$284K" sub="NIL + revenue share" />
        <Met label="1099s to generate" value="38" sub="Tax year 2025" />
      </div>
      <Tabs tabs={[{id:'dd',label:'Direct deposit'},{id:'tax',label:'1099 Tax prep'}]} active={tab} onChange={setTab} />
      {tab==='dd' && <div className="card">
        <div className="card-hdr"><div className="card-title">Direct deposit — all athletes</div><button className="btn-p">+ Add account</button></div>
        <table><thead><tr><th>Athlete</th><th>Bank</th><th>Account</th><th>Method</th><th>Status</th></tr></thead>
        <tbody>
          {[['MJ','p','Marcus Jones','Chase','••••4821','ACH','ok','Verified'],['JT','b','Jordan Thomas','Bank of America','••••7743','ACH','ok','Verified'],['TP','t','Tyrone Parker','Wells Fargo','••••2291','ACH','ok','Verified'],['DS','a','Devon Smith','—','—','—','warn','Not set up'],['KW','c','Kyle Williams','Citibank','••••9902','ACH','ok','Verified']].map(([av,c,name,bank,acc,meth,bt,bs]) => (
            <tr key={av}><td><AnRow av={av} color={c} name={name} /></td><td>{bank}</td><td>{acc}</td><td>{meth}</td><td><Badge type={bt}>{bs}</Badge></td></tr>
          ))}
        </tbody></table>
      </div>}
      {tab==='tax' && <>
        <div className="card">
          <div className="card-hdr"><div className="card-title">1099 earnings summary — Tax year 2025</div><button className="btn-p">Download all 1099s</button></div>
          {[['Marcus Jones',95],['Jordan Thomas',55],['Tyrone Parker',40],['Kyle Williams',10],['Devon Smith',8]].map(([n,p]) => (
            <div key={n} className="earnings-bar"><div className="earnings-label">{n}</div><div className="earnings-track"><div className="earnings-fill" style={{width:`${p}%`}}/></div><div className="earnings-val">${Math.round(p*7000).toLocaleString()}</div></div>
          ))}
        </div>
        <div className="card">
          <table><thead><tr><th>Athlete</th><th>NIL income</th><th>Rev share</th><th>Total 2025</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td>$215,000</td><td>$450,000</td><td style={{fontWeight:700}}>$665,000</td><td><Badge type="ok">Ready</Badge></td></tr>
            <tr><td><AnRow av="JT" color="b" name="Jordan Thomas" /></td><td>$83,000</td><td>$280,000</td><td style={{fontWeight:700}}>$363,000</td><td><Badge type="ok">Ready</Badge></td></tr>
            <tr><td><AnRow av="TP" color="t" name="Tyrone Parker" /></td><td>$44,000</td><td>$220,000</td><td style={{fontWeight:700}}>$264,000</td><td><Badge type="ok">Ready</Badge></td></tr>
          </tbody></table>
        </div>
      </>}
    </div>
  );
}

function Academics() {
  return (
    <div>
      <div className="metrics m3">
        <Met label="Team avg GPA" value="3.12" sub="↑ 0.08 from fall" />
        <Met label="Eligibility flags" value="6" sub="Need immediate action" />
        <Met label="Tutors assigned" value="4" sub="Athletes with support" />
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Academic standing</div></div>
        <table><thead><tr><th>Athlete</th><th>GPA</th><th>Credits</th><th>Standing</th><th>NIL impact</th><th>Tutor</th><th>AI flag</th></tr></thead>
        <tbody>
          <tr><td><AnRow av="MJ" color="p" name="Marcus Jones" /></td><td>3.7</td><td>15</td><td><Badge type="ok">Good</Badge></td><td><Badge type="ok">No impact</Badge></td><td>—</td><td>—</td></tr>
          <tr><td><AnRow av="JT" color="b" name="Jordan Thomas" /></td><td>3.4</td><td>12</td><td><Badge type="ok">Good</Badge></td><td><Badge type="ok">No impact</Badge></td><td>—</td><td>—</td></tr>
          <tr><td><AnRow av="DS" color="a" name="Devon Smith" /></td><td style={{color:'#DC2626',fontWeight:700}}>1.9</td><td>13</td><td><Badge type="danger">At risk</Badge></td><td><Badge type="danger">NIL on hold</Badge></td><td style={{color:'#1A5CA8'}}>Prof. Chen</td><td><Badge type="ai">✦ 6 wks</Badge></td></tr>
          <tr><td><AnRow av="TP" color="t" name="Tyrone Parker" /></td><td>3.1</td><td>14</td><td><Badge type="ok">Good</Badge></td><td><Badge type="ok">No impact</Badge></td><td>—</td><td>—</td></tr>
        </tbody></table>
      </div>
    </div>
  );
}

function Schedule() {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const events = [
    [['COMM 301 10am',''],['Practice 3pm','green']],
    [['KINE 210 1pm','']],
    [['COMM 301 10am',''],['Film 2pm','purple'],['Practice 4pm','green']],
    [['KINE 210 1pm',''],['MGMT 400 3pm','']],
    [['COMM 301 10am',''],['Practice 3pm','green']],
    [['🏈 Game Day','amber']],
    [],
  ];
  return (
    <div>
      <div className="metrics m3">
        <Met label="Schedules imported" value="118" sub="of 127 athletes" />
        <Met label="Practice conflicts" value="3" sub="This week" />
        <Met label="Last import" value="Apr 28" sub="Banner SIS export" />
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Weekly calendar — Marcus Jones</div><button className="btn-p">Upload CSV</button></div>
        <div className="cal-grid">
          {days.map((d,i) => (
            <div key={d}>
              <div className="cal-day-label">{d}</div>
              <div className="cal-slot">
                {(events[i]||[]).map(([text,cls]) => <div key={text} className={`cal-event${cls?' '+cls:''}`}>{text}</div>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Health() {
  return (
    <div>
      <div className="metrics m4">
        <Met label="Cleared to play" value="118" sub="of 127 athletes" />
        <Met label="Active injuries" value="9" sub="3 game-time decisions" />
        <Met label="AI risk flags" value="3" sub="Elevated this week" />
        <Met label="Return to play" value="2" sub="Expected this week" />
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Injury & medical log</div></div>
        <table><thead><tr><th>Athlete</th><th>Injury</th><th>Date</th><th>Est. return</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td><AnRow av="KW" color="c" name="Kyle Williams" /></td><td>ACL sprain — R knee</td><td>Mar 12</td><td>May 2026</td><td><Badge type="danger">Out</Badge></td></tr>
          <tr><td><AnRow av="AR" color="b" name="Andre Robinson" /></td><td>Hamstring strain</td><td>Apr 10</td><td>Apr 28</td><td><Badge type="warn">Limited</Badge></td></tr>
          <tr><td><AnRow av="TP" color="t" name="Tyrone Parker" /></td><td>Concussion protocol</td><td>Apr 18</td><td>TBD</td><td><Badge type="warn">Protocol</Badge></td></tr>
        </tbody></table>
      </div>
    </div>
  );
}

function Wearables() {
  return (
    <div>
      <div className="metrics m4">
        <Met label="Wearables connected" value="94" sub="of 127 athletes" />
        <Met label="Avg team recovery" value="68%" sub="↓ 6% from last week" />
        <Met label="AI risk flags today" value="3" sub="Elevated injury risk" />
        <Met label="Avg sleep last night" value="6.8h" sub="Below 7h target" />
      </div>
      <div className="ai-card">
        <div className="card-hdr"><div className="card-title" style={{color:'#6D28D9'}}>✦ AI — Injury risk alerts</div><Badge type="ai">Live data</Badge></div>
        <div className="ai-alert"><div className="ai-icon">🔴</div><div><div className="ai-text"><strong>Tyrone Parker — HIGH RISK</strong> — Recovery 31%, HRV down 28% over 4 days, practice load 94%. Recommend rest or modified practice today.</div><div className="ai-sub">Whoop · Updated 6:02 AM</div></div></div>
        <div className="ai-alert"><div className="ai-icon">🟡</div><div><div className="ai-text"><strong>Devon Smith — MODERATE RISK</strong> — Sleep averaging 5.2h this week (likely exam stress). Recovery trending down.</div><div className="ai-sub">Apple Watch · Updated 6:02 AM</div></div></div>
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Team recovery dashboard</div></div>
        {[['MJ','p','Marcus Jones','Whoop · Sleep 7.8h · HRV 62ms',82,''],['JT','b','Jordan Thomas','Apple Watch · Sleep 7.2h · HRV 58ms',76,''],['DS','a','Devon Smith','Whoop · Sleep 5.2h · HRV 44ms',54,'warn'],['TP','t','Tyrone Parker','Whoop · Sleep 5.8h · HRV 38ms',31,'danger'],['KW','c','Kyle Williams','Oura Ring · Sleep 8.1h · HRV 71ms',88,'']].map(([av,c,name,det,pct,ring]) => (
          <div key={av} className="arow">
            <Av i={av} c={c} />
            <div className="ainfo"><div className="aname">{name}</div><div className="adet">{det}</div></div>
            <div className={`recovery-ring${ring?' '+ring:''}`}>{pct}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Nutrition() {
  return (
    <div>
      <div className="metrics m3">
        <Met label="Avg daily calories" value="3,840" sub="Target: 3,900" />
        <Met label="Dietary restrictions" value="18" sub="Athletes with flags" />
        <Met label="Smart scale synced" value="89" sub="Daily auto-weigh-in" />
      </div>
      <div className="row2">
        <div className="card">
          <div className="card-hdr"><div className="card-title">Smart scale — weight tracking</div></div>
          <ARow av="MJ" color="p" name="Marcus Jones" det="215 lbs · Target: 215 · Withings" right={<Badge type="ok">On target</Badge>} />
          <ARow av="JT" color="b" name="Jordan Thomas" det="183 lbs · Target: 185" right={<Badge type="warn">–2 lbs</Badge>} />
          <ARow av="KW" color="c" name="Kyle Williams" det="No sync today" right={<Badge type="danger">Missed</Badge>} />
          <ARow av="DS" color="a" name="Devon Smith" det="212 lbs · Target: 210" right={<Badge type="ok">On target</Badge>} />
        </div>
        <div className="card">
          <div className="card-hdr"><div className="card-title">Dietary restrictions</div></div>
          <ARow av="TP" color="t" name="Tyrone Parker" det="Lactose intolerant · Gluten-free" />
          <ARow av="AR" color="b" name="Andre Robinson" det="Nut allergy (severe)" right={<Badge type="danger">Epi-pen</Badge>} />
          <ARow av="MJ" color="p" name="Marcus Jones" det="Halal required" right={<Badge type="info">Flagged</Badge>} />
        </div>
      </div>
    </div>
  );
}

function Meals() {
  return (
    <div>
      <div className="metrics m3">
        <Met label="Today's team order" value="Chipotle" sub="Order by 11:30 AM" />
        <Met label="Orders placed" value="89" sub="of 127 athletes" />
        <Met label="Dietary flags applied" value="18" sub="Auto-filtered menu" />
      </div>
      <div className="row2">
        <div className="card">
          <div className="card-hdr"><div className="card-title">Chipotle — today's menu (Marcus Jones)</div><Badge type="ai">✦ AI recommended</Badge></div>
          <div style={{fontSize:11,color:'#6B6A66',marginBottom:10,padding:'6px 8px',background:'#E8F1FB',borderRadius:6}}>AI recommendation: game tomorrow · high load · calorie target 4,200 · Halal required</div>
          {[['🌯','Steak Burrito Bowl (double protein)','1,040 cal · 82g protein',['Halal ✓','High protein','AI pick']],['🍗','Chicken Burrito Bowl (brown rice)','820 cal · 64g protein',['Halal ✓','Complex carbs']],['🥗','Barbacoa Salad (extra guac)','620 cal · 48g protein',['Halal ✓','Lower carb']]].map(([e,n,c,tags]) => (
            <div key={n} className="meal-item">
              <div className="meal-emoji">{e}</div>
              <div className="meal-info"><div className="meal-name">{n}</div><div className="meal-cals">{c}</div><div className="meal-tags">{tags.map(t=><span key={t} className="meal-tag">{t}</span>)}</div></div>
              <button className="btn-add">Add</button>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-hdr"><div className="card-title">Team order status</div></div>
          <ARow av="MJ" color="p" name="Marcus Jones" det="Steak Burrito Bowl · Halal" right={<Badge type="ok">Ordered</Badge>} />
          <ARow av="JT" color="b" name="Jordan Thomas" det="Chicken Bowl" right={<Badge type="ok">Ordered</Badge>} />
          <ARow av="TP" color="t" name="Tyrone Parker" det="Sofritas Bowl · GF · No dairy" right={<Badge type="ok">Ordered</Badge>} />
          <ARow av="DS" color="a" name="Devon Smith" det="—" right={<Badge type="warn">Pending</Badge>} />
          <ARow av="KW" color="c" name="Kyle Williams" det="—" right={<Badge type="warn">Pending</Badge>} />
        </div>
      </div>
    </div>
  );
}

function Workouts() {
  return (
    <div>
      <div className="metrics m3">
        <Met label="Logged today" value="89" sub="of 118 eligible" />
        <Met label="Avg load this week" value="74%" sub="↓ taper week" />
        <Met label="Missed sessions" value="7" sub="Unexcused this week" />
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Session log — this week</div></div>
        <table><thead><tr><th>Athlete</th><th>Session</th><th>Duration</th><th>Load</th><th>Recovery</th><th>Status</th></tr></thead>
        <tbody>
          {[['MJ','p','Marcus Jones','Film + Passing drill','90 min',80,'','ok',82],['JT','b','Jordan Thomas','Route running','60 min',100,'','ok',76],['DS','a','Devon Smith','Agility + Weights','75 min',60,'#D97706','warn',54],['TP','t','Tyrone Parker','Modified — recovery day','30 min',20,'#DC2626','warn',31]].map(([av,c,name,session,dur,load,col,st,rec]) => (
            <tr key={av}><td><AnRow av={av} color={c} name={name} /></td><td>{session}</td><td>{dur}</td><td><Prog pct={load} color={col||'#1B8F5E'} /></td><td><Badge type={rec<50?'danger':rec<70?'warn':'ok'}>{rec}%</Badge></td><td><Badge type={st}>{load===100?'Done':load>=80?'Done':load>=60?'Partial':'Modified'}</Badge></td></tr>
          ))}
        </tbody></table>
      </div>
    </div>
  );
}

function WorkoutSchedule() {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const events = [[['Practice 3pm · Main field','green']],[['Film 2pm · Film room','purple']],[['Practice 4pm · Main field','green']],[['Weights 7am · Gym',''],['Film 2pm','purple']],[['Walkthrough 3pm','green']],[['🏈 Game 6pm · Away','amber']],[['Recovery · Optional','']]];
  return (
    <div>
      <div className="metrics m3">
        <Met label="This week's sessions" value="5" sub="3 practice · 1 film · 1 game" />
        <Met label="Attendance rate" value="94%" sub="↑ 2% from last week" />
        <Met label="Next session" value="3:00 PM" sub="Today · Main field" />
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Team calendar — this week</div><button className="btn-p">+ Add session</button></div>
        <div className="cal-grid">
          {days.map((d,i) => (
            <div key={d}>
              <div className="cal-day-label">{d}</div>
              <div className="cal-slot">
                {(events[i]||[]).map(([text,cls]) => <div key={text} className={`cal-event${cls?' '+cls:''}`}>{text}</div>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Compliance() {
  return (
    <div>
      <div className="metrics m3">
        <Met label="Eligible athletes" value="121" sub="of 127 total" />
        <Met label="NIL conflicts" value="1" sub="AI flagged" />
        <Met label="Documents missing" value="8" sub="Forms, waivers" />
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Eligibility checklist</div></div>
        <table><thead><tr><th>Athlete</th><th>GPA</th><th>Credits</th><th>NIL clear</th><th>Medical</th><th>Rev share</th><th>Overall</th></tr></thead>
        <tbody>
          <tr><td><AnRow av="DS" color="a" name="Devon Smith" /></td><td><Badge type="danger">1.9</Badge></td><td><Badge type="ok">13</Badge></td><td><Badge type="danger">On hold</Badge></td><td><Badge type="ok">Clear</Badge></td><td><Badge type="danger">Suspended</Badge></td><td><Badge type="danger">At risk</Badge></td></tr>
          <tr><td><AnRow av="AR" color="b" name="Andre Robinson" /></td><td><Badge type="ok">3.0</Badge></td><td><Badge type="ok">16</Badge></td><td><Badge type="ok">Clear</Badge></td><td><Badge type="warn">Pending</Badge></td><td><Badge type="ok">Clear</Badge></td><td><Badge type="warn">Pending</Badge></td></tr>
          <tr><td><AnRow av="KW" color="c" name="Kyle Williams" /></td><td><Badge type="ok">2.9</Badge></td><td><Badge type="ok">12</Badge></td><td><Badge type="warn">Review</Badge></td><td><Badge type="danger">Injured</Badge></td><td><Badge type="ok">Clear</Badge></td><td><Badge type="danger">Out</Badge></td></tr>
        </tbody></table>
      </div>
    </div>
  );
}

function ContractVault() {
  return (
    <div>
      <div className="metrics m3">
        <Met label="Contracts stored" value="47" sub="Signed PDFs" />
        <Met label="E-signatures pending" value="3" sub="Awaiting athlete signature" />
        <Met label="AI analyzed" value="12" sub="This month" />
      </div>
      <div className="card">
        <div className="card-hdr"><div className="card-title">Contract vault — all athletes</div><button className="btn-p">Upload contract</button></div>
        {[['Marcus Jones — Nike Endorsement 2025.pdf','Signed · Mar 12 · $120,000','ok','Signed'],['Marcus Jones — SMC Athletics Roster Deal 2025.pdf','Signed · Aug 14 · $500,000','ok','Signed'],['Jordan Thomas — Under Armour Apparel 2025.pdf','Signed · Sep 2 · $55,000','warn','Expiring'],['Kyle Williams — Local Dealership Appearance.pdf','Apr 20 · $8,000 · AI flagged conflict','danger','Needs review'],['Tyrone Parker — SMC Athletics Roster Deal 2025.pdf','Awaiting athlete signature · $220,000','info','Pending e-sign']].map(([name,meta,bt,bs]) => (
          <div key={name} className="contract-file">
            <div className="file-icon">📄</div>
            <div className="file-info"><div className="file-name">{name}</div><div className="file-meta">{meta}</div></div>
            <Badge type={bt}>{bs}</Badge>
          </div>
        ))}
      </div>
      <div className="ai-card">
        <div className="card-hdr"><div className="card-title" style={{color:'#6D28D9'}}>✦ AI contract analyzer</div><Badge type="ai">Upload any PDF</Badge></div>
        <div className="ai-alert"><div className="ai-icon">⚠️</div><div><div className="ai-text"><strong>Kyle Williams — Local Dealership flagged</strong> — Exclusivity clause in Section 3.2 conflicts with Under Armour agreement. Auto appearances clause may exceed NCAA limits.</div><div className="ai-sub">Analyzed Apr 20 · 2 issues found</div></div></div>
      </div>
    </div>
  );
}

function AI() {
  const [tab, setTab] = useState('all');
  return (
    <div>
      <div className="metrics m4">
        <Met label="AI alerts today" value="7" sub="Across all modules" />
        <Met label="Contracts analyzed" value="12" sub="This month" />
        <Met label="Injuries prevented" value="Est. 3" sub="Based on interventions" />
        <Met label="Eligibility saves" value="2" sub="Early warnings acted on" />
      </div>
      <Tabs tabs={[{id:'all',label:'All insights'},{id:'search',label:'Natural language search'},{id:'digest',label:'Weekly digest'}]} active={tab} onChange={setTab} />
      {tab==='all' && <div className="ai-card">
        <div className="card-hdr"><div className="card-title" style={{color:'#6D28D9'}}>✦ Active AI insights</div><Badge type="ai">Updated 6:02 AM</Badge></div>
        {[['🚨','Injury risk — Tyrone Parker','Recovery 31% for 4 days + 94% practice load. Recommend modified session today.','Whoop integration · Health module'],['📉','Eligibility warning — Devon Smith','GPA projected below 1.8 by midterm. 6 weeks to ineligibility. NIL payout automatically held.','SIS data · Academics module'],['📋','Contract conflict — Kyle Williams','Dealership exclusivity clause conflicts with Under Armour. Review before signing.','Contract vault · NIL module'],['🍽️','Meal recommendation — game day tomorrow','89 athletes have pre-game meal suggestions ready. Chipotle order open until 11:30 AM.','Meal ordering · Nutrition module'],['💰','Revenue share optimizer','Q3 distribution recommendation ready. Suggests reallocating $180K based on settlement guidelines.','Revenue sharing module']].map(([icon,title,text,sub]) => (
          <div key={title} className="ai-alert"><div className="ai-icon">{icon}</div><div><div className="ai-text"><strong>{title}</strong> — {text}</div><div className="ai-sub">{sub}</div></div></div>
        ))}
      </div>}
      {tab==='search' && <div className="card">
        <div className="card-hdr"><div className="card-title">✦ Natural language search</div></div>
        <div style={{display:'flex',gap:8,marginBottom:12}}>
          <input className="nl-input" defaultValue="show me injured players with NIL deals expiring this month" />
          <button className="btn-p">Search</button>
        </div>
        <div style={{fontSize:11,color:'#6B6A66',marginBottom:12}}>AI found 2 results</div>
        <table><thead><tr><th>Athlete</th><th>Injury</th><th>NIL deal expiring</th><th>Value</th><th>Days left</th></tr></thead>
        <tbody>
          <tr><td><AnRow av="KW" color="c" name="Kyle Williams" /></td><td>ACL sprain</td><td>Local Dealership</td><td>$8,000</td><td style={{color:'#DC2626',fontWeight:700}}>8 days</td></tr>
          <tr><td><AnRow av="JT" color="b" name="Jordan Thomas" /></td><td>—</td><td>Under Armour</td><td>$55,000</td><td style={{color:'#D97706',fontWeight:700}}>14 days</td></tr>
        </tbody></table>
        <div style={{marginTop:12,display:'flex',gap:8,flexWrap:'wrap'}}>
          {['athletes with GPA below 2.0','NIL payouts due this week','recovery below 50% today','1099s not yet generated'].map(s=>(
            <div key={s} style={{fontSize:11,padding:'5px 10px',background:'#F0EFEB',borderRadius:6,cursor:'pointer',color:'#6B6A66'}}>{s}</div>
          ))}
        </div>
      </div>}
      {tab==='digest' && <div className="card">
        <div className="card-hdr"><div className="card-title">Weekly coach digest — Monday Apr 28</div><Badge type="ai">✦ AI generated</Badge></div>
        <div style={{fontSize:13,color:'#111110',lineHeight:1.8}}>
          <p style={{marginBottom:12}}><strong>Good morning, Coach Johnson.</strong> Here's your week ahead summary for SMC Football.</p>
          <p style={{marginBottom:8}}>🚨 <strong>Immediate action:</strong> Tyrone Parker showing elevated injury risk. Recommend modified practice today.</p>
          <p style={{marginBottom:8}}>📉 <strong>Academic:</strong> Devon Smith GPA declining. Tutor assigned. NIL payout on automatic hold.</p>
          <p style={{marginBottom:8}}>💰 <strong>NIL:</strong> $56,667 in school payments scheduled May 1. Jordan Thomas Under Armour deal expires in 14 days.</p>
          <p style={{marginBottom:8}}>🏈 <strong>This week:</strong> 3 practices, 1 film session, Saturday away game. Chipotle order open until 11:30 AM.</p>
          <p style={{color:'#9B9A96',fontSize:11,marginTop:12}}>Generated by Rosterly AI · Trust · Transparency · Team First</p>
        </div>
      </div>}
    </div>
  );
}

function Profile() {
  const [tab, setTab] = useState('overview');
  return (
    <div>
      <div className="p-hero">
        <div className="av av-lg av-p">MJ</div>
        <div style={{flex:1}}>
          <div className="p-name">Marcus Jones</div>
          <div className="p-det">Quarterback · #1 · Senior · Atlanta, GA</div>
          <div className="p-tags">
            <Badge type="ok">Eligible</Badge>
            <Badge type="ok">Medically cleared</Badge>
            <Badge type="purple">5 NIL deals · $665K</Badge>
            <Badge type="ai">✦ Recovery 82%</Badge>
          </div>
        </div>
      </div>
      <Tabs tabs={[{id:'overview',label:'Overview'},{id:'nil',label:'NIL & Contracts'},{id:'grades',label:'Academics'},{id:'health',label:'Medical'},{id:'nutrition',label:'Nutrition'},{id:'finance',label:'Financial'},{id:'meals',label:'Meal order'}]} active={tab} onChange={setTab} />
      {tab==='overview' && <>
        <div className="g3">
          <div className="sc"><div className="sc-lbl">GPA</div><div className="sc-val">3.7</div></div>
          <div className="sc"><div className="sc-lbl">Weight</div><div className="sc-val">215 lbs</div></div>
          <div className="sc"><div className="sc-lbl">Total NIL + rev share</div><div className="sc-val">$665K</div></div>
        </div>
        <div className="card">
          <div className="card-hdr"><div className="card-title">NIL contracts — summary</div></div>
          <ARow av="MJ" color="p" name="SMC Athletics — Roster deal" det="School · $500,000 · $41,667/mo · Aug 2026" right={<Badge type="school">School</Badge>} />
          <ARow av="MJ" color="p" name="Revenue share — Football" det="House settlement · $450,000/yr · Quarterly" right={<Badge type="info">Rev share</Badge>} />
          <ARow av="MJ" color="p" name="Nike — Endorsement" det="Brand · $120,000 · Monthly · Aug 2026" right={<Badge type="brand">Brand</Badge>} />
        </div>
      </>}
      {tab==='nil' && <>
        <div className="card">
          <div className="card-hdr"><div className="card-title">Contract details & payouts</div><button className="btn-p">+ Add deal</button></div>
          <table><thead><tr><th>Deal</th><th>Source</th><th>Value</th><th>Paid to date</th><th>Next payout</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>SMC Athletics</td><td><Badge type="school">School</Badge></td><td>$500,000</td><td>$333,333</td><td>May 1</td><td><Badge type="ok">Active</Badge></td></tr>
            <tr><td>Football Rev share</td><td><Badge type="info">Rev share</Badge></td><td>$450,000</td><td>$225,000</td><td>Jun 1</td><td><Badge type="ok">Active</Badge></td></tr>
            <tr><td>Nike</td><td><Badge type="brand">Brand</Badge></td><td>$120,000</td><td>$70,000</td><td>May 10</td><td><Badge type="ok">Active</Badge></td></tr>
          </tbody></table>
        </div>
        <div className="card">
          <div className="card-hdr"><div className="card-title">Signed contracts — vault</div></div>
          {[['SMC Athletics Roster Deal 2025.pdf','Signed Aug 14, 2025 · $500,000','ok','Signed'],['Nike Endorsement Agreement 2025.pdf','Signed Mar 12, 2025 · $120,000','ok','Signed']].map(([n,m,bt,bs]) => (
            <div key={n} className="contract-file"><div className="file-icon">📄</div><div className="file-info"><div className="file-name">{n}</div><div className="file-meta">{m}</div></div><Badge type={bt}>{bs}</Badge></div>
          ))}
        </div>
      </>}
      {tab==='grades' && <div className="card">
        <div className="card-hdr"><div className="card-title">Current semester grades</div></div>
        <table><thead><tr><th>Course</th><th>Credits</th><th>Grade</th><th>Professor</th></tr></thead>
        <tbody>
          {[['COMM 301 — Sports Media',3,'A–','Prof. Garcia'],['KINE 210 — Exercise Science',3,'B+','Prof. Kim'],['MGMT 400 — Leadership',3,'A','Prof. Johnson'],['ENGL 150 — Writing',3,'B','Prof. Lee']].map(([c,cr,g,p]) => (
            <tr key={c}><td>{c}</td><td>{cr}</td><td style={{fontWeight:700}}>{g}</td><td>{p}</td></tr>
          ))}
        </tbody></table>
      </div>}
      {tab==='health' && <>
        <div className="card">
          <div className="card-hdr"><div className="card-title">Wearable data — today</div></div>
          <ARow av="MJ" color="p" name="Whoop 4.0" det="Recovery · Sleep · HRV" right={<div style={{textAlign:'right'}}><div style={{fontSize:16,fontWeight:700,color:'#1B8F5E'}}>82%</div><div style={{fontSize:11,color:'#6B6A66'}}>Recovery</div></div>} />
          <ARow av="MJ" color="p" name="Sleep last night" det="7.8 hours · 94% efficiency" right={<Badge type="ok">Good</Badge>} />
          <ARow av="MJ" color="p" name="HRV" det="62ms · ↑ 4ms from baseline" right={<Badge type="ok">Above baseline</Badge>} />
        </div>
      </>}
      {tab==='nutrition' && <>
        <div className="g3">
          <div className="sc"><div className="sc-lbl">Current weight</div><div className="sc-val">215 lbs</div></div>
          <div className="sc"><div className="sc-lbl">Target weight</div><div className="sc-val">215 lbs</div></div>
          <div className="sc"><div className="sc-lbl">Daily calorie target</div><div className="sc-val">4,200</div></div>
        </div>
        <div className="card"><div className="card-hdr"><div className="card-title">Dietary notes</div></div><div style={{fontSize:12,color:'#6B6A66',lineHeight:1.7}}>Halal diet required. High protein preference. Pre-game carb loading protocol active for game weeks. Smart scale synced daily via Withings Body+.</div></div>
      </>}
      {tab==='finance' && <>
        <div className="bank-card">
          <div className="bank-label">Direct deposit account</div>
          <div className="bank-val">••••  ••••  ••••  4821</div>
          <div className="bank-row">
            <div><div className="bank-label">Routing</div><div className="bank-val" style={{fontSize:12}}>••••0021</div></div>
            <div><div className="bank-label">Bank</div><div className="bank-val" style={{fontSize:12}}>Chase</div></div>
            <div><div className="bank-label">Method</div><div className="bank-val" style={{fontSize:12}}>ACH</div></div>
          </div>
        </div>
        <div className="card">
          <div className="card-hdr"><div className="card-title">2025 earnings — 1099 summary</div><button className="btn-p">Download 1099-NEC</button></div>
          <div className="earnings-bar" style={{marginBottom:10}}><div className="earnings-label">NIL income</div><div className="earnings-track"><div className="earnings-fill" style={{width:'32%'}}/></div><div className="earnings-val">$215,000</div></div>
          <div className="earnings-bar" style={{marginBottom:12}}><div className="earnings-label">Revenue share</div><div className="earnings-track"><div className="earnings-fill" style={{width:'68%'}}/></div><div className="earnings-val">$450,000</div></div>
          <div style={{padding:'10px 12px',background:'#F0EFEB',borderRadius:8,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div style={{fontSize:12,fontWeight:700}}>Total 2025 earnings</div>
            <div style={{fontSize:18,fontWeight:800}}>$665,000</div>
          </div>
        </div>
      </>}
      {tab==='meals' && <div className="card">
        <div className="card-hdr"><div className="card-title">Today's meal — Chipotle</div><Badge type="ai">✦ AI recommended</Badge></div>
        <div style={{fontSize:11,color:'#6B6A66',marginBottom:12,padding:'6px 8px',background:'#E8F1FB',borderRadius:6}}>Game tomorrow · High load · Calorie target 4,200 · Halal required</div>
        <div className="meal-item"><div className="meal-emoji">🌯</div><div className="meal-info"><div className="meal-name">Steak Burrito Bowl (double protein)</div><div className="meal-cals">1,040 cal · 82g protein</div><div className="meal-tags"><span className="meal-tag">Halal ✓</span><span className="meal-tag">AI pick ✦</span></div></div><Badge type="ok">Ordered ✓</Badge></div>
      </div>}
    </div>
  );
}

const pageMap = { dashboard: Dashboard, roster: Roster, nil: NIL, revshare: RevShare, financial: Financial, academics: Academics, schedule: Schedule, health: Health, wearables: Wearables, nutrition: Nutrition, meals: Meals, workouts: Workouts, 'workout-schedule': WorkoutSchedule, compliance: Compliance, 'contracts-vault': ContractVault, ai: AI, profile: Profile };

export default function V2() {
  const [page, setPage] = useState('dashboard');

  const navigate = (id) => setPage(id);
  const PageComponent = pageMap[page] || Dashboard;

  return (
    <div className="v2">
      <style>{styles}</style>
      <div className="app">
        <div className="sidebar">
          <div className="sb-logo">
            <div className="sb-logo-text">Roster<span>ly</span></div>
            <div className="sb-logo-sub">Santa Monica College · Athletics</div>
          </div>
          {navItems.map(({ section, items }) => (
            <div key={section}>
              <div className="sb-section">{section}</div>
              {items.map(item => (
                <div key={item.id} className={`ni${page === item.id ? ' on' : ''}`} onClick={() => navigate(item.id)}>
                  <div className="ni-dot" />{item.label}
                </div>
              ))}
            </div>
          ))}
          <div className="sb-footer">Spring 2026 · Trust · Transparency · Team First</div>
        </div>
        <div className="main">
          <div className="topbar">
            <div className="tb-title">{titles[page] || 'Dashboard'}</div>
            <div className="tb-right">
              <div style={{fontSize:11,color:'#9B9A96'}}>smc.rosterly.com/v2</div>
              <button className="btn-g" onClick={() => navigate('profile')}>View athlete ↗</button>
              <button className="btn-p">+ Add athlete</button>
            </div>
          </div>
          <div className="content">
            <PageComponent onNav={navigate} onProfile={() => navigate('profile')} />
          </div>
        </div>
      </div>
    </div>
  );
}
