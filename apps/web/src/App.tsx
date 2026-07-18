import { useEffect, useMemo, useState } from 'react';

import { formatCurrency } from '@assetsphere/shared';
import { Asset, AiInsight, Rental, Tenant } from '@assetsphere/types';

interface PlatformResponse<T> {
  success: boolean;
  data: T;
}

function App() {
  const [tenant, setTenant] = useState<Tenant | null>(null);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [insights, setInsights] = useState<AiInsight[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [tenantRes, assetsRes, rentalsRes, insightsRes] = await Promise.all([
          fetch('/api/tenants/me'),
          fetch('/api/assets'),
          fetch('/api/rentals'),
          fetch('/api/insights'),
        ]);

        const [tenantPayload, assetsPayload, rentalsPayload, insightsPayload] = await Promise.all([
          tenantRes.json() as Promise<PlatformResponse<Tenant>>,
          assetsRes.json() as Promise<PlatformResponse<Asset[]>>,
          rentalsRes.json() as Promise<PlatformResponse<Rental[]>>,
          insightsRes.json() as Promise<PlatformResponse<AiInsight[]>>,
        ]);

        setTenant(tenantPayload.data);
        setAssets(assetsPayload.data);
        setRentals(rentalsPayload.data);
        setInsights(insightsPayload.data);
      } catch (error) {
        console.error('Failed to load dashboard data', error);
      } finally {
        setLoading(false);
      }
    }

    void loadDashboard();
  }, []);

  const utilization = useMemo(() => {
    if (assets.length === 0) {
      return 0;
    }

    return Math.round((assets.filter((asset) => asset.status === 'rented').length / assets.length) * 100);
  }, [assets]);

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #071422 0%, #111827 100%)', color: '#f9fafb', fontFamily: 'Inter, system-ui, sans-serif' }}>
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '56px 24px 80px' }}>
        <section style={{ display: 'grid', gap: '24px', gridTemplateColumns: '1.2fr 0.8fr', alignItems: 'center' }}>
          <div>
            <p style={{ textTransform: 'uppercase', letterSpacing: '0.3em', color: '#8b5cf6', fontSize: '12px', fontWeight: 700 }}>Enterprise Asset Intelligence</p>
            <h1 style={{ fontSize: '48px', lineHeight: 1.1, margin: '8px 0 16px', fontWeight: 700 }}>
              Manage fleets, rentals, and maintenance with AI-native precision.
            </h1>
            <p style={{ fontSize: '18px', lineHeight: 1.7, maxWidth: '640px', color: '#cbd5e1' }}>
              AssetSphere AI gives modern operators a unified control center for portfolio visibility, predictive maintenance, and revenue optimization across every tenant.
            </p>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <a href="#overview" style={{ background: '#8b5cf6', color: 'white', padding: '12px 20px', borderRadius: '999px', textDecoration: 'none', fontWeight: 600 }}>Explore platform</a>
              <a href="#insights" style={{ border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '12px 20px', borderRadius: '999px', textDecoration: 'none', fontWeight: 600 }}>View AI insights</a>
            </div>
          </div>
          <div style={{ background: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '24px', padding: '24px', boxShadow: '0 24px 72px rgba(0, 0, 0, 0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ margin: 0, color: '#64748b' }}>Active tenant</p>
                <h2 style={{ margin: '4px 0 0', fontSize: '24px' }}>{loading ? 'Loading…' : tenant?.name ?? '—'}</h2>
              </div>
              <div style={{ background: '#16a34a', color: 'white', padding: '8px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 700 }}>Live</div>
            </div>
            <div style={{ display: 'grid', gap: '12px', marginTop: '20px' }}>
              <div style={{ padding: '14px 16px', borderRadius: '16px', background: 'rgba(139, 92, 246, 0.14)' }}>
                <div style={{ color: '#94a3b8', fontSize: '13px' }}>Fleet utilization</div>
                <div style={{ fontSize: '28px', fontWeight: 700 }}>{utilization}%</div>
              </div>
              <div style={{ padding: '14px 16px', borderRadius: '16px', background: 'rgba(15, 118, 110, 0.2)' }}>
                <div style={{ color: '#94a3b8', fontSize: '13px' }}>Open rentals</div>
                <div style={{ fontSize: '28px', fontWeight: 700 }}>{rentals.length}</div>
              </div>
            </div>
          </div>
        </section>

        <section id="overview" style={{ marginTop: '48px', display: 'grid', gap: '18px', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          {[
            { label: 'Assets managed', value: assets.length.toString() },
            { label: 'Revenue at risk', value: formatCurrency(rentals.reduce((sum, rental) => sum + rental.totalAmount, 0)) },
            { label: 'AI forecast confidence', value: '91%' },
            { label: 'Uptime target', value: '99.9%' },
          ].map((card) => (
            <div key={card.label} style={{ background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '20px', padding: '20px' }}>
              <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>{card.label}</p>
              <h3 style={{ margin: '8px 0 0', fontSize: '28px' }}>{card.value}</h3>
            </div>
          ))}
        </section>

        <section id="insights" style={{ marginTop: '40px', display: 'grid', gap: '20px', gridTemplateColumns: '1.1fr 0.9fr' }}>
          <div style={{ background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '24px', padding: '24px' }}>
            <h2 style={{ marginTop: 0 }}>AI recommendations</h2>
            {insights.map((insight) => (
              <div key={insight.id} style={{ padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ color: '#8b5cf6', fontWeight: 700, fontSize: '12px', textTransform: 'uppercase' }}>{insight.type}</div>
                <h3 style={{ margin: '6px 0 4px' }}>{insight.title}</h3>
                <p style={{ color: '#cbd5e1', margin: 0 }}>{insight.summary}</p>
              </div>
            ))}
          </div>
          <div style={{ background: 'rgba(15, 23, 42, 0.85)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '24px', padding: '24px' }}>
            <h2 style={{ marginTop: 0 }}>Live inventory</h2>
            {assets.map((asset) => (
              <div key={asset.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{asset.name}</div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>{asset.category}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: '#34d399', fontWeight: 600 }}>{asset.status}</div>
                  <div style={{ color: '#94a3b8', fontSize: '13px' }}>{formatCurrency(asset.dailyRate)}/day</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
