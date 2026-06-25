'use client';

import dynamic from 'next/dynamic';
import { useState, useCallback } from 'react';
import LeftSidebar from '@/components/LeftSidebar';
import TopHUD from '@/components/TopHUD';
import RightSidebar from '@/components/RightSidebar';
import Toast from '@/components/Toast';
import { findRoute } from '@/lib/routing';
import type { RouteResult } from '@/lib/routing';

// Dynamic import to avoid SSR issues with Leaflet
const TransitMap = dynamic(() => import('@/components/TransitMap'), {
  ssr: false,
  loading: () => (
    <div style={{
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#030508',
      flexDirection: 'column',
      gap: 16,
    }}>
      <div style={{
        width: 40,
        height: 40,
        border: '2px solid #1a2540',
        borderTop: '2px solid #00f5ff',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      <div style={{ fontSize: 12, color: '#334155', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        Harita Yükleniyor...
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  ),
});

interface ToastData {
  id: number;
  message: string;
  type: 'hizray' | 'success' | 'error' | 'info';
}

export default function Home() {
  const [year, setYear] = useState(2026);
  const [hizrayEnabled, setHizrayEnabled] = useState(false);
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [route, setRoute] = useState<RouteResult | null>(null);
  const [selectedStation, setSelectedStation] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const [showRightPanel, setShowRightPanel] = useState(false);

  const addToast = useCallback((message: string, type: ToastData['type']) => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts(t => t.filter(x => x.id !== id));
  }, []);

  const handleSetYear = useCallback((y: number) => {
    setYear(y);
    setRoute(null);
    if (y < 2050 && hizrayEnabled) {
      setHizrayEnabled(false);
      addToast('HIZRAY 2050 öncesinde aktif değil. Zaman dilimi değiştirildi.', 'info');
    }
    if (y === 2050) {
      addToast('2050 simülasyonu aktif. HIZRAY ağı hazır!', 'success');
    }
  }, [hizrayEnabled, addToast]);

  const handleHizrayToggle = useCallback((v: boolean) => {
    setHizrayEnabled(v);
    if (v) {
      addToast('Kıtalar arası yolculuk 12 dakikaya iniyor! HIZRAY manyetik ekspres aktif.', 'hizray');
    }
  }, [addToast]);

  const handleFindRoute = useCallback(() => {
    if (!origin || !destination || origin === destination) return;
    const result = findRoute(origin, destination, year, hizrayEnabled);
    setRoute(result);
    setShowRightPanel(true);

    if (result.found) {
      if (result.hasHizray) {
        addToast(`HIZRAY güzergahı: ${result.totalTime} dk, ${result.transfers} aktarma. Süpersonik!`, 'hizray');
      } else {
        addToast(`Rota bulundu: ${result.totalTime} dk, ${result.transfers} aktarma.`, 'success');
      }
    } else {
      addToast(result.errorMessage || 'Rota bulunamadı.', 'error');
    }
  }, [origin, destination, year, hizrayEnabled, addToast]);

  const handleStationClick = useCallback((id: string) => {
    setSelectedStation(id);
    setShowRightPanel(true);
  }, []);

  const handleReset = useCallback(() => {
    setRoute(null);
    setSelectedStation(null);
    setShowRightPanel(false);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      {/* Top HUD */}
      <TopHUD year={year} hizrayEnabled={hizrayEnabled} routeFound={!!route?.found} />

      {/* Main layout */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' }}>
        {/* Left Sidebar */}
        <LeftSidebar
          year={year}
          setYear={handleSetYear}
          hizrayEnabled={hizrayEnabled}
          setHizrayEnabled={handleHizrayToggle}
          origin={origin}
          setOrigin={setOrigin}
          destination={destination}
          setDestination={setDestination}
          route={route}
          onFindRoute={handleFindRoute}
          onReset={handleReset}
        />

        {/* Map */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <TransitMap
            year={year}
            hizrayEnabled={hizrayEnabled}
            route={route}
            selectedStation={selectedStation}
            onStationClick={handleStationClick}
          />

          {/* Map overlay - year badge */}
          <div style={{
            position: 'absolute',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px',
            background: 'rgba(10,15,30,0.85)',
            border: '1px solid var(--dark-border)',
            backdropFilter: 'blur(8px)',
            borderRadius: 2,
            pointerEvents: 'none',
          }}>
            <div style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: year >= 2050 ? '#ff006e' : year >= 2030 ? '#ffe600' : '#39ff14',
              boxShadow: `0 0 6px ${year >= 2050 ? '#ff006e' : year >= 2030 ? '#ffe600' : '#39ff14'}`,
              animation: 'nodeBlip 2s ease-in-out infinite',
            }} />
            <span style={{ fontSize: 11, color: '#64748b', letterSpacing: '0.08em' }}>
              SİMÜLASYON <span style={{ color: '#e2e8f0', fontWeight: 700 }}>{year}</span>
              {' · '}
              {year >= 2050 ? (
                <span style={{ color: '#ff006e' }}>TÜM HATLAR + HIZRAY</span>
              ) : year >= 2030 ? (
                <span style={{ color: '#ffe600' }}>İNŞAAT TAMAMLANDI</span>
              ) : (
                <span style={{ color: '#39ff14' }}>MEVCUT AĞ</span>
              )}
            </span>
          </div>

          {/* Quick action buttons */}
          <div style={{
            position: 'absolute',
            top: 16,
            right: showRightPanel ? 256 : 16,
            zIndex: 1000,
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            transition: 'right 0.3s',
          }}>
            <QuickRoute
              label="İdealtepe → Hadımköy"
              onClick={() => {
                setOrigin('idealtepe');
                setDestination('hadimkoy');
                const result = findRoute('idealtepe', 'hadimkoy', year, hizrayEnabled);
                setRoute(result);
                setShowRightPanel(true);
                if (result.found) addToast('Rota A: İdealtepe → Hadımköy', 'success');
              }}
            />
            <QuickRoute
              label="Tuzla Marina → MASKO"
              onClick={() => {
                setOrigin('tuzla_marina');
                setDestination('ikitelli');
                const result = findRoute('tuzla_marina', 'ikitelli', year, hizrayEnabled);
                setRoute(result);
                setShowRightPanel(true);
                if (result.found) addToast('Rota B: Tuzla Marina → MASKO', 'success');
              }}
            />
          </div>
        </div>

        {/* Right Sidebar */}
        {showRightPanel && (
          <RightSidebar
            route={route}
            selectedStation={selectedStation}
            onClose={() => setShowRightPanel(false)}
          />
        )}
      </div>

      {/* Toasts */}
      <div style={{ position: 'fixed', top: 56, left: '50%', transform: 'translateX(-50%)', zIndex: 9999, display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </div>
  );
}

function QuickRoute({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 10px',
        background: 'rgba(10,15,30,0.85)',
        border: '1px solid var(--dark-border)',
        color: '#64748b',
        fontSize: 10,
        fontWeight: 600,
        letterSpacing: '0.06em',
        cursor: 'pointer',
        borderRadius: 2,
        backdropFilter: 'blur(8px)',
        transition: 'all 0.2s',
        textAlign: 'left',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={e => {
        (e.target as HTMLButtonElement).style.borderColor = '#00f5ff';
        (e.target as HTMLButtonElement).style.color = '#00f5ff';
      }}
      onMouseLeave={e => {
        (e.target as HTMLButtonElement).style.borderColor = 'var(--dark-border)';
        (e.target as HTMLButtonElement).style.color = '#64748b';
      }}
    >
      ⚡ {label}
    </button>
  );
}
