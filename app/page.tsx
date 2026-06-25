'use client';

import dynamic from 'next/dynamic';
import { useState, useCallback, useEffect } from 'react';
import { Search, List, ArrowLeft, RotateCcw, Zap } from 'lucide-react';
import SearchBar from '@/components/SearchBar';
import RoutePanel from '@/components/RoutePanel';
import StationPanel from '@/components/StationPanel';
import LinesPanel from '@/components/LinesPanel';
import { findRoute } from '@/lib/router';
import type { RouteResult } from '@/lib/router';
import { STATION_MAP } from '@/data/network';

const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div style={{ width: '100%', height: '100%', background: '#e8eef4', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 12 }}>
      <div style={{ width: 36, height: 36, border: '3px solid #e8eaed', borderTop: '3px solid #1A73E8', borderRadius: '50%', animation: 'spin .8s linear infinite' }} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <span style={{ fontSize: 13, color: '#9aa0a6' }}>Harita yükleniyor…</span>
    </div>
  ),
});

type View = 'home' | 'route' | 'lines';

export default function Home() {
  const [view, setView] = useState<View>('home');
  const [show2050, setShow2050] = useState(false);

  // Route planner state
  const [originId, setOriginId]     = useState('');
  const [originName, setOriginName] = useState('');
  const [destId, setDestId]         = useState('');
  const [destName, setDestName]     = useState('');
  const [route, setRoute]           = useState<RouteResult | null>(null);

  // Map state
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null);

  // Compute route automatically when both endpoints set
  useEffect(() => {
    if (originId && destId && originId !== destId) {
      const result = findRoute(originId, destId, show2050);
      setRoute(result);
    } else {
      setRoute(null);
    }
  }, [originId, destId, show2050]);

  const handleStationClick = useCallback((id: string) => {
    setSelectedStationId(id);
    setView('home');
  }, []);

  const handleSetOriginFromStation = useCallback((id: string, name: string) => {
    setOriginId(id); setOriginName(name);
    setSelectedStationId(null);
    setView('route');
  }, []);

  const handleSetDestFromStation = useCallback((id: string, name: string) => {
    setDestId(id); setDestName(name);
    setSelectedStationId(null);
    setView('route');
  }, []);

  const handleReset = () => {
    setOriginId(''); setOriginName('');
    setDestId('');   setDestName('');
    setRoute(null);
    setSelectedStationId(null);
    setView('home');
  };

  // Bottom sheet content
  const showRoutePanel   = view === 'route' && route !== null;
  const showStationPanel = selectedStationId !== null && !showRoutePanel;
  const showLinesPanel   = view === 'lines';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100dvh', position: 'relative', overflow: 'hidden' }}>

      {/* ── MAP (always full screen behind everything) ── */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Map
          route={route}
          selectedStationId={selectedStationId}
          onStationClick={handleStationClick}
          show2050={show2050}
        />
      </div>

      {/* ── TOP OVERLAY ── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        padding: '12px 12px 0',
        zIndex: 800,
        pointerEvents: 'none',
      }}>
        {/* Header bar */}
        <div style={{
          background: '#fff',
          borderRadius: 'var(--r-lg)',
          boxShadow: 'var(--shadow-md)',
          overflow: 'hidden',
          pointerEvents: 'all',
        }}>
          {/* App bar */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 14px',
            borderBottom: view === 'route' ? '1px solid var(--border)' : 'none',
          }}>
            {view !== 'home' ? (
              <button
                onClick={handleReset}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', color: 'var(--text-2)', flexShrink: 0 }}
              >
                <ArrowLeft size={20} />
              </button>
            ) : (
              <div style={{ width: 32, height: 32, borderRadius: 'var(--r-sm)', background: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 16 }}>🚇</span>
              </div>
            )}

            <div style={{ flex: 1 }}>
              {view === 'home' && (
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-1)', lineHeight: 1.1 }}>Metro İstanbul</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)' }}>2050 Toplu Taşıma Rehberi</div>
                </div>
              )}
              {view === 'route' && (
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-1)' }}>Rota Planlayıcı</div>
              )}
              {view === 'lines' && (
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-1)' }}>Tüm Hatlar</div>
              )}
            </div>

            {/* 2050 toggle */}
            <button
              onClick={() => setShow2050(v => !v)}
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '5px 10px',
                background: show2050 ? 'rgba(255,0,110,.08)' : 'var(--surface-3)',
                border: `1.5px solid ${show2050 ? '#FF006E' : 'var(--border)'}`,
                borderRadius: 'var(--r-full)',
                cursor: 'pointer',
                fontSize: 11, fontWeight: 700,
                color: show2050 ? '#FF006E' : 'var(--text-2)',
                transition: 'all .2s',
                flexShrink: 0,
              }}
            >
              <Zap size={12} />
              2050
            </button>

            {/* Lines button */}
            {view !== 'lines' && (
              <button
                onClick={() => setView(v => v === 'lines' ? 'home' : 'lines')}
                style={{
                  background: 'var(--surface-3)', border: 'none',
                  width: 34, height: 34, borderRadius: 'var(--r-sm)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <List size={18} color="var(--text-2)" />
              </button>
            )}

            {route && (
              <button
                onClick={handleReset}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  padding: 4, display: 'flex', color: 'var(--text-3)', flexShrink: 0,
                }}
              >
                <RotateCcw size={16} />
              </button>
            )}
          </div>

          {/* Route search inputs */}
          {view === 'route' && (
            <div style={{ padding: '10px 12px 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {/* Origin */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, width: 16, flexShrink: 0 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#34A853', border: '2px solid #fff', boxShadow: '0 0 0 1.5px #34A853' }} />
                  <div style={{ width: 1.5, height: 14, background: 'var(--border)' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <SearchBar
                    placeholder="Nereden?"
                    value={originName}
                    onSelect={(id, name) => { setOriginId(id); setOriginName(name); }}
                    onClear={() => { setOriginId(''); setOriginName(''); }}
                    accent
                    excludeId={destId}
                  />
                </div>
              </div>
              {/* Destination */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 16, display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
                  <div style={{ width: 10, height: 10, background: 'var(--blue)', transform: 'rotate(45deg)' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <SearchBar
                    placeholder="Nereye?"
                    value={destName}
                    onSelect={(id, name) => { setDestId(id); setDestName(name); }}
                    onClear={() => { setDestId(''); setDestName(''); }}
                    excludeId={originId}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Home search trigger (when not in route mode) */}
        {view === 'home' && (
          <button
            onClick={() => setView('route')}
            style={{
              display: 'flex', alignItems: 'center', gap: 10,
              width: '100%', marginTop: 10,
              background: '#fff',
              border: 'none',
              borderRadius: 'var(--r-lg)',
              padding: '13px 16px',
              boxShadow: 'var(--shadow-md)',
              cursor: 'pointer',
              textAlign: 'left',
              pointerEvents: 'all',
            }}
          >
            <Search size={18} color="var(--text-3)" />
            <span style={{ fontSize: 14, color: 'var(--text-3)' }}>Rota planla — nereden nereye?</span>
          </button>
        )}
      </div>

      {/* ── BOTTOM SHEETS ── */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        zIndex: 900,
        maxWidth: 600,
        margin: '0 auto',
      }}>
        {showRoutePanel && (
          <RoutePanel
            route={route}
            onClose={handleReset}
          />
        )}

        {showStationPanel && (
          <StationPanel
            stationId={selectedStationId!}
            onClose={() => setSelectedStationId(null)}
            onSetOrigin={handleSetOriginFromStation}
            onSetDest={handleSetDestFromStation}
          />
        )}

        {showLinesPanel && !showRoutePanel && !showStationPanel && (
          <div className="slide-up" style={{
            background: '#fff',
            borderRadius: 'var(--r-lg) var(--r-lg) 0 0',
            boxShadow: '0 -4px 20px rgba(0,0,0,.10)',
            display: 'flex',
            flexDirection: 'column',
            height: '55vh',
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 4px' }}>
              <div style={{ width: 36, height: 4, borderRadius: 2, background: 'var(--border)' }} />
            </div>
            <LinesPanel onSelectLine={() => {}} />
          </div>
        )}
      </div>

      {/* ── QUICK ROUTE CHIPS (home view) ── */}
      {view === 'home' && !selectedStationId && (
        <div style={{
          position: 'absolute', bottom: 24, left: 12, right: 12,
          zIndex: 700,
          display: 'flex', gap: 8, overflowX: 'auto',
          paddingBottom: 4,
        }}>
          {[
            { label: 'İdealtepe → Hadımköy', from: 'idealtepe', to: 'hadimkoy' },
            { label: 'Tuzla → MASKO',         from: 'tuzla',     to: 'ikitelli'  },
            { label: 'Kadıköy → Taksim',      from: 'kadikoy',   to: 'taksim'    },
            { label: 'SAW → Havalimanı',       from: 'sabiha',    to: 'ist_airport' },
          ].map(q => (
            <button
              key={q.label}
              onClick={() => {
                const fromSt = STATION_MAP[q.from];
                const toSt   = STATION_MAP[q.to];
                if (!fromSt || !toSt) return;
                setOriginId(q.from); setOriginName(fromSt.name);
                setDestId(q.to);     setDestName(toSt.name);
                setView('route');
              }}
              style={{
                whiteSpace: 'nowrap',
                padding: '8px 14px',
                background: '#fff',
                border: '1px solid var(--border)',
                borderRadius: 'var(--r-full)',
                fontSize: 12, fontWeight: 500,
                color: 'var(--text-1)',
                boxShadow: 'var(--shadow-sm)',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {q.label}
            </button>
          ))}
        </div>
      )}

      {/* ── 2050 BADGE ── */}
      {show2050 && (
        <div style={{
          position: 'absolute', top: 12, right: 12,
          zIndex: 750,
          background: 'rgba(255,0,110,.9)',
          color: '#fff',
          borderRadius: 'var(--r-full)',
          padding: '4px 10px',
          fontSize: 11, fontWeight: 700,
          display: 'flex', alignItems: 'center', gap: 4,
          backdropFilter: 'blur(8px)',
        }}>
          <Zap size={11} /> 2050 Modu Aktif
        </div>
      )}
    </div>
  );
}
