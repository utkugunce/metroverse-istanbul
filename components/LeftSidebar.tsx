'use client';

import { useState } from 'react';
import { Zap, Clock, Navigation, RotateCcw, ChevronRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { stations } from '@/data/transitNetwork';
import type { RouteResult } from '@/lib/routing';

interface LeftSidebarProps {
  year: number;
  setYear: (y: number) => void;
  hizrayEnabled: boolean;
  setHizrayEnabled: (v: boolean) => void;
  origin: string;
  setOrigin: (v: string) => void;
  destination: string;
  setDestination: (v: string) => void;
  route: RouteResult | null;
  onFindRoute: () => void;
  onReset: () => void;
}

const YEARS = [2026, 2030, 2050];

const LINE_COLORS: Record<string, string> = {
  'Marmaray': '#00B4D8',
  'M1A': '#e63946',
  'M2': '#e9c46a',
  'M3': '#8338ec',
  'M4': '#fb8500',
  'M5': '#2dc653',
  'M7': '#ff6b6b',
  'M9': '#a8dadc',
  'M11': '#f4a261',
  'HIZRAY': '#ff006e',
  'HIZRAY Ekspres': '#ff006e',
};

export default function LeftSidebar({
  year, setYear,
  hizrayEnabled, setHizrayEnabled,
  origin, setOrigin,
  destination, setDestination,
  route, onFindRoute, onReset,
}: LeftSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const sortedStations = [...stations].sort((a, b) => a.name.localeCompare(b.name, 'tr'));

  const yearLabel = (y: number) => {
    if (y === 2026) return 'Mevcut Ağ';
    if (y === 2030) return 'İnşaat Tamamlandı';
    return 'HIZRAY Çağı';
  };

  const yearColor = (y: number) => {
    if (y === 2026) return '#00f5ff';
    if (y === 2030) return '#ffe600';
    return '#ff006e';
  };

  const statusLabel = {
    active: { label: 'Aktif Hat', color: '#39ff14' },
    construction: { label: 'İnşaat', color: '#ffe600' },
    tender: { label: 'İhale', color: '#00f5ff' },
    hizray: { label: 'HIZRAY', color: '#ff006e' },
  };

  return (
    <div
      className="flex flex-col h-full transition-all duration-300"
      style={{
        width: collapsed ? 48 : 280,
        background: 'var(--dark-panel)',
        borderRight: '1px solid var(--dark-border)',
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(c => !c)}
        style={{
          position: 'absolute',
          left: collapsed ? 36 : 268,
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 1000,
          background: 'var(--dark-panel)',
          border: '1px solid var(--dark-border)',
          color: '#00f5ff',
          width: 20,
          height: 40,
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'left 0.3s',
        }}
      >
        <ChevronRight size={12} style={{ transform: collapsed ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.3s' }} />
      </button>

      {collapsed ? null : (
        <div className="flex flex-col h-full overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
          {/* Header */}
          <div style={{ padding: '16px', borderBottom: '1px solid var(--dark-border)' }}>
            <div className="logo-flicker" style={{ marginBottom: 2 }}>
              <span style={{ fontSize: 9, letterSpacing: '0.2em', color: '#64748b', textTransform: 'uppercase' }}>
                ⬡ SİSTEM AKTİF
              </span>
            </div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: '-0.02em' }}>
              <span className="glow-cyan" style={{ color: '#00f5ff' }}>Metro</span>
              <span style={{ color: '#e2e8f0' }}>Verse</span>
            </div>
            <div style={{ fontSize: 11, color: '#64748b', marginTop: 1 }}>
              İstanbul 2026 → 2050 Transit Sistemi
            </div>
          </div>

          {/* Time Travel */}
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--dark-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <Clock size={13} color="#64748b" />
              <span style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64748b' }}>
                Zaman Kaydırıcı
              </span>
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: yearColor(year),
                textShadow: `0 0 20px ${yearColor(year)}`,
                marginBottom: 4,
              }}
            >
              {year}
            </div>
            <div style={{ fontSize: 11, color: '#64748b', marginBottom: 10 }}>{yearLabel(year)}</div>
            <input
              type="range"
              min={0}
              max={2}
              value={YEARS.indexOf(year)}
              onChange={e => setYear(YEARS[parseInt(e.target.value)])}
              className="cyber-slider"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              {YEARS.map(y => (
                <button
                  key={y}
                  onClick={() => setYear(y)}
                  style={{
                    background: 'none',
                    border: 'none',
                    fontSize: 10,
                    color: year === y ? yearColor(y) : '#334155',
                    cursor: 'pointer',
                    fontWeight: year === y ? 700 : 400,
                    textShadow: year === y ? `0 0 8px ${yearColor(y)}` : 'none',
                    padding: 0,
                  }}
                >
                  {y}
                </button>
              ))}
            </div>

            {/* Year legend */}
            <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {year >= 2026 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: '#39ff14' }}>
                  <div style={{ width: 16, height: 2, background: '#39ff14' }} />
                  Aktif hatlar
                </div>
              )}
              {year >= 2030 && (
                <>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: '#ffe600' }}>
                    <div style={{ width: 16, height: 2, background: '#ffe600', borderTop: '2px dashed #ffe600' }} />
                    İnşaat tamamlandı
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: '#00f5ff' }}>
                    <div style={{ width: 16, height: 2, borderTop: '2px dotted #00f5ff' }} />
                    İhale hatları
                  </div>
                </>
              )}
              {year >= 2050 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, color: '#ff006e', textShadow: '0 0 6px #ff006e' }}>
                  <div style={{ width: 16, height: 2, background: '#ff006e', boxShadow: '0 0 4px #ff006e' }} />
                  HIZRAY aktif
                </div>
              )}
            </div>
          </div>

          {/* HIZRAY Toggle */}
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--dark-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Zap size={13} color={hizrayEnabled ? '#ff006e' : '#64748b'} />
                  <span style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: hizrayEnabled ? '#ff006e' : '#64748b' }}>
                    HIZRAY Modu
                  </span>
                </div>
                <div style={{ fontSize: 10, color: '#334155', marginTop: 2 }}>
                  {year < 2050 ? '2050 sonrası aktif' : 'Manyetik ekspres'}
                </div>
              </div>
              <button
                onClick={() => year >= 2050 && setHizrayEnabled(!hizrayEnabled)}
                className={hizrayEnabled && year >= 2050 ? 'warp-active' : ''}
                style={{
                  width: 44,
                  height: 24,
                  borderRadius: 12,
                  background: (hizrayEnabled && year >= 2050) ? 'rgba(255,0,110,0.3)' : 'var(--dark-card)',
                  border: `1px solid ${(hizrayEnabled && year >= 2050) ? '#ff006e' : '#1a2540'}`,
                  cursor: year >= 2050 ? 'pointer' : 'not-allowed',
                  position: 'relative',
                  transition: 'all 0.3s',
                  opacity: year < 2050 ? 0.4 : 1,
                }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: '50%',
                    background: (hizrayEnabled && year >= 2050) ? '#ff006e' : '#334155',
                    position: 'absolute',
                    top: 2,
                    left: (hizrayEnabled && year >= 2050) ? 22 : 2,
                    transition: 'all 0.3s',
                    boxShadow: (hizrayEnabled && year >= 2050) ? '0 0 8px #ff006e' : 'none',
                  }}
                />
              </button>
            </div>
            {hizrayEnabled && year >= 2050 && (
              <div style={{
                marginTop: 8,
                padding: '6px 8px',
                background: 'rgba(255,0,110,0.1)',
                border: '1px solid rgba(255,0,110,0.3)',
                borderRadius: 2,
                fontSize: 10,
                color: '#ff006e',
              }}>
                ⚡ Kıtalar arası yolculuk 12 dk'ya iniyor!
              </div>
            )}
          </div>

          {/* Route Finder */}
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--dark-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
              <Navigation size={13} color="#64748b" />
              <span style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64748b' }}>
                Rota Planlayıcı
              </span>
            </div>

            <div style={{ marginBottom: 8 }}>
              <label style={{ fontSize: 10, color: '#334155', display: 'block', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Başlangıç
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', width: 6, height: 6, borderRadius: '50%', background: '#39ff14', zIndex: 1 }} />
                <select
                  value={origin}
                  onChange={e => setOrigin(e.target.value)}
                  className="cyber-select"
                  style={{ paddingLeft: 26 }}
                >
                  <option value="">— İstasyon Seçin —</option>
                  {sortedStations.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ marginBottom: 10 }}>
              <label style={{ fontSize: 10, color: '#334155', display: 'block', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Varış
              </label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', width: 6, height: 6, background: '#ff006e', zIndex: 1 }} />
                <select
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  className="cyber-select"
                  style={{ paddingLeft: 26 }}
                >
                  <option value="">— İstasyon Seçin —</option>
                  {sortedStations.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={onFindRoute}
                disabled={!origin || !destination || origin === destination}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  background: (!origin || !destination || origin === destination) ? 'var(--dark-card)' : 'rgba(0,245,255,0.1)',
                  border: `1px solid ${(!origin || !destination || origin === destination) ? '#1a2540' : '#00f5ff'}`,
                  color: (!origin || !destination || origin === destination) ? '#334155' : '#00f5ff',
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  cursor: (!origin || !destination || origin === destination) ? 'not-allowed' : 'pointer',
                  borderRadius: 2,
                  transition: 'all 0.2s',
                }}
              >
                Hesapla
              </button>
              {route && (
                <button
                  onClick={onReset}
                  style={{
                    padding: '8px 10px',
                    background: 'var(--dark-card)',
                    border: '1px solid #1a2540',
                    color: '#64748b',
                    cursor: 'pointer',
                    borderRadius: 2,
                  }}
                >
                  <RotateCcw size={12} />
                </button>
              )}
            </div>
          </div>

          {/* Route Result */}
          {route && (
            <div style={{ padding: '14px 16px', flex: 1 }}>
              {!route.found ? (
                <div style={{
                  padding: '10px 12px',
                  background: 'rgba(255,0,110,0.1)',
                  border: '1px solid rgba(255,0,110,0.3)',
                  borderRadius: 2,
                  display: 'flex',
                  gap: 8,
                  alignItems: 'flex-start',
                }}>
                  <AlertTriangle size={14} color="#ff006e" style={{ flexShrink: 0, marginTop: 1 }} />
                  <div>
                    <div style={{ fontSize: 11, color: '#ff006e', fontWeight: 600, marginBottom: 2 }}>Rota Bulunamadı</div>
                    <div style={{ fontSize: 10, color: '#64748b' }}>{route.errorMessage}</div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Stats */}
                  <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                    <div style={{ flex: 1, padding: '8px', background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 2, textAlign: 'center' }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: '#00f5ff' }}>{route.totalTime}</div>
                      <div style={{ fontSize: 9, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.08em' }}>dakika</div>
                    </div>
                    <div style={{ flex: 1, padding: '8px', background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 2, textAlign: 'center' }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: route.transfers === 0 ? '#39ff14' : '#e9c46a' }}>{route.transfers}</div>
                      <div style={{ fontSize: 9, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.08em' }}>aktarma</div>
                    </div>
                    <div style={{ flex: 1, padding: '8px', background: 'var(--dark-card)', border: '1px solid var(--dark-border)', borderRadius: 2, textAlign: 'center' }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: '#e9c46a' }}>{route.stationPath.length}</div>
                      <div style={{ fontSize: 9, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.08em' }}>durak</div>
                    </div>
                  </div>

                  {route.hasHizray && (
                    <div style={{
                      marginBottom: 10,
                      padding: '6px 8px',
                      background: 'rgba(255,0,110,0.12)',
                      border: '1px solid rgba(255,0,110,0.4)',
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}>
                      <Zap size={11} color="#ff006e" />
                      <span style={{ fontSize: 10, color: '#ff006e', fontWeight: 700 }}>HIZRAY Güzergahı Aktif</span>
                    </div>
                  )}

                  {/* Steps */}
                  <div style={{ fontSize: 10, color: '#334155', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
                    Adım Adım
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {route.steps.map((step, i) => {
                      const lineColor = LINE_COLORS[step.line] || LINE_COLORS[step.lineName] || '#64748b';
                      return (
                        <div key={i} style={{ display: 'flex', gap: 8, paddingBottom: 8, marginBottom: 8, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                            <div style={{ width: 8, height: 8, borderRadius: '50%', background: lineColor, boxShadow: step.isHizray ? `0 0 6px ${lineColor}` : 'none' }} />
                            {i < route.steps.length - 1 && (
                              <div style={{ width: 2, flex: 1, background: lineColor, opacity: 0.3, marginTop: 2 }} />
                            )}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 11, fontWeight: 600, color: '#e2e8f0' }}>{step.fromName}</div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 4, margin: '3px 0' }}>
                              <div style={{ fontSize: 10, padding: '1px 5px', background: `${lineColor}22`, border: `1px solid ${lineColor}55`, color: lineColor, borderRadius: 1 }}>
                                {step.line}
                              </div>
                              <div style={{ fontSize: 10, color: '#334155' }}>{step.travelTime} dk</div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    {/* Final station */}
                    {route.steps.length > 0 && (
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <CheckCircle2 size={12} color="#39ff14" />
                        <div style={{ fontSize: 11, fontWeight: 600, color: '#39ff14' }}>
                          {route.steps[route.steps.length - 1].toName}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
