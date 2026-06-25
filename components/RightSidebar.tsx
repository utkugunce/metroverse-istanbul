'use client';

import { useState } from 'react';
import { TrendingUp, X, Building2, MapPin, Activity } from 'lucide-react';
import { stations, stationMap } from '@/data/transitNetwork';
import type { RouteResult } from '@/lib/routing';

interface RightSidebarProps {
  route: RouteResult | null;
  selectedStation: string | null;
  onClose: () => void;
}

const RE_SCORES: Record<string, { score: number; trend: string; price: string; growth: string }> = {
  hadimkoy: { score: 9, trend: '+34%', price: '12.500 ₺/m²', growth: '↑ HIZRAY etkisi' },
  tuyap: { score: 8, trend: '+28%', price: '14.200 ₺/m²', growth: '↑ Fuar ekonomisi' },
  ikitelli: { score: 9, trend: '+41%', price: '18.900 ₺/m²', growth: '↑ M9 dönüşümü' },
  mecidiyekoy: { score: 10, trend: '+15%', price: '85.000 ₺/m²', growth: '→ Olgun piyasa' },
  yenikapi: { score: 9, trend: '+22%', price: '62.000 ₺/m²', growth: '↑ HIZRAY hub' },
  sogutlucesme: { score: 10, trend: '+48%', price: '54.000 ₺/m²', growth: '↑ HIZRAY sıfır nokta' },
  sabiha: { score: 9, trend: '+55%', price: '22.000 ₺/m²', growth: '↑ Havalimanı premium' },
  tuzla_marina: { score: 10, trend: '+67%', price: '28.500 ₺/m²', growth: '↑ Marina + HIZRAY' },
  kadikoy: { score: 10, trend: '+12%', price: '72.000 ₺/m²', growth: '→ Kültür merkezi' },
  levent: { score: 10, trend: '+8%', price: '120.000 ₺/m²', growth: '→ İş dünyası merkezi' },
};

export default function RightSidebar({ route, selectedStation, onClose }: RightSidebarProps) {
  const [activeTab, setActiveTab] = useState<'station' | 'route'>('station');

  const station = selectedStation ? stationMap[selectedStation] : null;
  const reData = selectedStation ? RE_SCORES[selectedStation] : null;

  // Top RE stations from route
  const routeStations = route?.stationPath
    .map(id => stationMap[id])
    .filter(Boolean)
    .sort((a, b) => (b!.realEstateIndex || 0) - (a!.realEstateIndex || 0))
    .slice(0, 5) ?? [];

  if (!selectedStation && !route) return null;

  return (
    <div
      style={{
        width: 240,
        background: 'var(--dark-panel)',
        borderLeft: '1px solid var(--dark-border)',
        display: 'flex',
        flexDirection: 'column',
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div style={{
        padding: '12px 14px',
        borderBottom: '1px solid var(--dark-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'linear-gradient(90deg, rgba(255,0,110,0.1) 0%, transparent 100%)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <TrendingUp size={13} color="#ff006e" />
          <span style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#ff006e' }}>
            Analitik Panel
          </span>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#334155', cursor: 'pointer', padding: 2 }}>
          <X size={14} />
        </button>
      </div>

      {/* Tabs */}
      {route && selectedStation && (
        <div style={{ display: 'flex', borderBottom: '1px solid var(--dark-border)' }}>
          {(['station', 'route'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1,
                padding: '8px',
                background: activeTab === tab ? 'rgba(0,245,255,0.07)' : 'transparent',
                border: 'none',
                borderBottom: activeTab === tab ? '2px solid #00f5ff' : '2px solid transparent',
                color: activeTab === tab ? '#00f5ff' : '#334155',
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {tab === 'station' ? 'İstasyon' : 'Rota'}
            </button>
          ))}
        </div>
      )}

      <div className="overflow-y-auto flex-1" style={{ scrollbarWidth: 'thin' }}>
        {/* Station Info */}
        {(activeTab === 'station' || !route) && station && (
          <div style={{ padding: '12px 14px' }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <MapPin size={11} color="#64748b" />
                <span style={{ fontSize: 9, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Seçili İstasyon</span>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#e2e8f0', marginBottom: 4 }}>{station.name}</div>
              {station.description && (
                <div style={{ fontSize: 11, color: '#64748b', lineHeight: 1.4 }}>{station.description}</div>
              )}
            </div>

            {/* Lines */}
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 9, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>Hatlar</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {station.lines.map(line => {
                  const colors: Record<string, string> = {
                    Marmaray: '#00B4D8', M1A: '#e63946', M2: '#e9c46a', M3: '#8338ec',
                    M4: '#fb8500', M5: '#2dc653', M7: '#ff6b6b', M9: '#a8dadc',
                    M11: '#f4a261', HIZRAY: '#ff006e',
                  };
                  const c = colors[line] || '#64748b';
                  return (
                    <span key={line} style={{
                      fontSize: 10,
                      padding: '2px 6px',
                      background: `${c}22`,
                      border: `1px solid ${c}44`,
                      color: c,
                      borderRadius: 2,
                    }}>
                      {line}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Real Estate */}
            {reData && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 8 }}>
                  <Building2 size={11} color="#ff006e" />
                  <span style={{ fontSize: 9, color: '#ff006e', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Gayrimenkul Analizi</span>
                </div>

                <div style={{ marginBottom: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 10, color: '#64748b' }}>Hype Endeksi</span>
                    <span style={{ fontSize: 10, color: '#ff006e', fontWeight: 700 }}>{station.realEstateIndex}/10</span>
                  </div>
                  <div style={{ height: 4, background: 'var(--dark-card)', borderRadius: 2 }}>
                    <div style={{
                      height: '100%',
                      width: `${(station.realEstateIndex || 0) * 10}%`,
                      background: 'linear-gradient(90deg, #ff006e, #ff8e53)',
                      borderRadius: 2,
                      boxShadow: '0 0 6px rgba(255,0,110,0.5)',
                    }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <InfoRow label="M² Fiyatı" value={reData.price} valueColor="#e9c46a" />
                  <InfoRow label="YoY Değişim" value={reData.trend} valueColor="#39ff14" />
                  <InfoRow label="Trend" value={reData.growth} valueColor="#00f5ff" />
                </div>
              </div>
            )}

            {!reData && (
              <div style={{ padding: '10px', background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 2, fontSize: 10, color: '#334155', textAlign: 'center' }}>
                Gayrimenkul verisi bekleniyor...
              </div>
            )}
          </div>
        )}

        {/* Route Analytics */}
        {activeTab === 'route' && route?.found && (
          <div style={{ padding: '12px 14px' }}>
            <div style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 8 }}>
                <Activity size={11} color="#00f5ff" />
                <span style={{ fontSize: 9, color: '#00f5ff', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Rota Analitiği</span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginBottom: 10 }}>
                <MiniStat label="Toplam Süre" value={`${route.totalTime} dk`} color="#00f5ff" />
                <MiniStat label="Aktarmalar" value={`${route.transfers}`} color="#e9c46a" />
                <MiniStat label="Durak Sayısı" value={`${route.stationPath.length}`} color="#39ff14" />
                <MiniStat label="HIZRAY" value={route.hasHizray ? '✓ Evet' : '✗ Hayır'} color={route.hasHizray ? '#ff006e' : '#334155'} />
              </div>
            </div>

            {/* Top RE stations on route */}
            {routeStations.length > 0 && (
              <div>
                <div style={{ fontSize: 9, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>
                  En Yüksek RE Değeri – Güzergah
                </div>
                {routeStations.map(s => s && (
                  <div key={s.id} style={{ marginBottom: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                      <span style={{ fontSize: 10, color: '#e2e8f0', fontWeight: 600 }}>{s.name}</span>
                      <span style={{ fontSize: 10, color: '#ff006e' }}>{s.realEstateIndex}/10</span>
                    </div>
                    <div style={{ height: 3, background: 'var(--dark-card)', borderRadius: 2 }}>
                      <div style={{
                        height: '100%',
                        width: `${(s.realEstateIndex || 0) * 10}%`,
                        background: `linear-gradient(90deg, #ff006e, #ff8e53)`,
                        borderRadius: 2,
                        opacity: 0.8,
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* RE opportunity score */}
            <div style={{
              marginTop: 10,
              padding: '8px',
              background: 'rgba(255,0,110,0.07)',
              border: '1px solid rgba(255,0,110,0.2)',
              borderRadius: 2,
            }}>
              <div style={{ fontSize: 9, color: '#64748b', marginBottom: 4 }}>Yatırım Fırsatı Skoru</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: '#ff006e', textShadow: '0 0 10px #ff006e' }}>
                {Math.min(10, Math.round(routeStations.reduce((sum, s) => sum + (s?.realEstateIndex || 0), 0) / routeStations.length))}
                <span style={{ fontSize: 12 }}>/10</span>
              </div>
              <div style={{ fontSize: 9, color: '#64748b', marginTop: 2 }}>
                {route.hasHizray ? '⚡ HIZRAY güzergahı +2 bonus' : 'Standart güzergah'}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value, valueColor }: { label: string; value: string; valueColor: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: 10, color: '#64748b' }}>{label}</span>
      <span style={{ fontSize: 10, fontWeight: 600, color: valueColor }}>{value}</span>
    </div>
  );
}

function MiniStat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div style={{ padding: '6px 8px', background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 2 }}>
      <div style={{ fontSize: 13, fontWeight: 700, color }}>{value}</div>
      <div style={{ fontSize: 9, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</div>
    </div>
  );
}
