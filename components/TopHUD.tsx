'use client';

import { Radio, Wifi, Clock } from 'lucide-react';

interface TopHUDProps {
  year: number;
  hizrayEnabled: boolean;
  routeFound: boolean;
}

const TICKER_ITEMS = [
  '⬡ HIZRAY Test Hattı: Gecmeli Süre 11.8 dk',
  '📍 Yenikapı-Söğütlüçeşme ekspres koridoru aktif',
  '🏗️ M9 İkitelli-Ataköy inşaat ilerleme: %84',
  '📈 Tuzla Marina arsa değeri +67% YoY',
  '⚡ Manyetik Süspansiyon Beta Testi: ✓ BAŞARILI',
  '🔴 NATO Zirvesi: Trafik Protokolü Aktif',
  '🌊 Boğaz Tüp Geçit Kapasitesi: 120.000 yolcu/gün',
  '🚇 Yeni İstasyon: Tuzla Marina Q2 2026',
  '💹 Söğütlüçeşme çevre RE endeksi: 10/10 (SON BIRIM)',
];

export default function TopHUD({ year, hizrayEnabled, routeFound }: TopHUDProps) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div style={{
      height: 36,
      background: 'var(--dark-panel)',
      borderBottom: '1px solid var(--dark-border)',
      display: 'flex',
      alignItems: 'center',
      gap: 0,
      flexShrink: 0,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Left: Brand */}
      <div style={{
        padding: '0 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        borderRight: '1px solid var(--dark-border)',
        height: '100%',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', gap: 3 }}>
          <div style={{ width: 3, height: 14, background: '#ff006e', boxShadow: '0 0 4px #ff006e' }} />
          <div style={{ width: 3, height: 14, background: '#00f5ff', opacity: 0.7 }} />
          <div style={{ width: 3, height: 14, background: '#39ff14', opacity: 0.5 }} />
        </div>
        <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.06em', color: '#e2e8f0' }}>
          HIZRAY<span style={{ color: '#ff006e' }}>.io</span>
        </span>
      </div>

      {/* Status indicators */}
      <div style={{
        padding: '0 12px',
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        borderRight: '1px solid var(--dark-border)',
        height: '100%',
        flexShrink: 0,
      }}>
        <StatusDot color="#39ff14" label="SİSTEM" />
        <StatusDot color={hizrayEnabled && year >= 2050 ? '#ff006e' : '#334155'} label="HIZRAY" pulse={hizrayEnabled && year >= 2050} />
        <StatusDot color={routeFound ? '#00f5ff' : '#334155'} label="ROTA" />
      </div>

      {/* Ticker */}
      <div style={{ flex: 1, overflow: 'hidden', height: '100%', display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'inline-flex', whiteSpace: 'nowrap', animation: 'dataTicker 35s linear infinite' }}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span key={i} style={{ fontSize: 10, color: '#334155', marginRight: 40, letterSpacing: '0.04em' }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Right: Time & Year */}
      <div style={{
        padding: '0 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        borderLeft: '1px solid var(--dark-border)',
        height: '100%',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Wifi size={11} color="#334155" />
          <span style={{ fontSize: 10, color: '#334155' }}>İBB CANLI</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Clock size={11} color="#64748b" />
          <span style={{ fontSize: 10, color: '#64748b', fontVariantNumeric: 'tabular-nums' }}>SIM {year}</span>
        </div>
      </div>
    </div>
  );
}

function StatusDot({ color, label, pulse }: { color: string; label: string; pulse?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      <div style={{
        width: 6,
        height: 6,
        borderRadius: '50%',
        background: color,
        boxShadow: color !== '#334155' ? `0 0 4px ${color}` : 'none',
        animation: pulse ? 'nodeBlip 1s ease-in-out infinite' : 'none',
      }} />
      <span style={{ fontSize: 9, color: color !== '#334155' ? '#64748b' : '#1e293b', letterSpacing: '0.1em' }}>{label}</span>
    </div>
  );
}
