import { useMemo } from 'react';

const metrics = [
  { label: 'Tenants onboarded', value: '184' },
  { label: 'Assets under management', value: '12,480' },
  { label: 'AI-driven savings', value: '$3.2M' },
  { label: 'Security posture', value: 'A+' },
];

function App() {
  const totalAssets = useMemo(() => 12480, []);

  return (
    <div style={{ minHeight: '100vh', background: '#020617', color: '#f8fafc', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 24px 80px' }}>
        <section style={{ display: 'grid', gap: '24px', gridTemplateColumns: '1.1fr 0.9fr' }}>
          <div>
            <p style={{ textTransform: 'uppercase', letterSpacing: '0.3em', color: '#a78bfa', fontSize: '12px', fontWeight: 700 }}>Operations Command Center</p>
            <h1 style={{ fontSize: '42px', lineHeight: 1.1, margin: '8px 0 16px' }}>Super-admin control for multi-tenant fleet operations.</h1>
            <p style={{ color: '#cbd5e1', fontSize: '18px', lineHeight: 1.7 }}>Monitor platform health, onboarding velocity, and AI-assisted recommendations from a secure, executive-grade console.</p>
          </div>
          <div style={{ background: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '24px', padding: '24px' }}>
            <div style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#64748b' }}>Platform health</div>
            <div style={{ fontSize: '36px', fontWeight: 700, marginTop: '8px' }}>{totalAssets.toLocaleString()} assets</div>
            <div style={{ marginTop: '16px', color: '#34d399' }}>99.98% uptime • 24/7 anomaly monitoring</div>
          </div>
        </section>

        <section style={{ marginTop: '32px', display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {metrics.map((metric) => (
            <div key={metric.label} style={{ background: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '20px', padding: '20px' }}>
              <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>{metric.label}</p>
              <h3 style={{ margin: '8px 0 0', fontSize: '28px' }}>{metric.value}</h3>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
