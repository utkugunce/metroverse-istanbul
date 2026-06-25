'use client';

import { useEffect, useState } from 'react';
import { ChevronDown, Clock, Navigation } from 'lucide-react';
import { STATION_MAP, LINE_MAP, getMockArrivals } from '@/data/network';

interface StationPanelProps {
  stationId: string;
  onClose: () => void;
  onSetOrigin: (id: string, name: string) => void;
  onSetDest: (id: string, name: string) => void;
}

interface Arrival {
  lineId: string;
  minutes: number;
  destination: string;
}

export default function StationPanel({ stationId, onClose, onSetOrigin, onSetDest }: StationPanelProps) {
  const [arrivals, setArrivals] = useState<Arrival[]>([]);
  const [tick, setTick] = useState(0);

  const station = STATION_MAP[stationId];
  if (!station) return null;

  // Refresh mock arrivals every 15 seconds
  // eslint-disable-next-line react-hooks/rules-of-hooks
  useEffect(() => {
    setArrivals(getMockArrivals(stationId));
    const interval = setInterval(() => {
      setArrivals(getMockArrivals(stationId));
      setTick(t => t + 1);
    }, 15000);
    return () => clearInterval(interval);
  }, [stationId]);

  const activeLines = station.lines
    .map(lid => LINE_MAP[lid])
    .filter(Boolean)
    .filter(l => l!.status !== 'future' || true); // show all

  return (
    <div className="slide-up" style={{
      background: '#fff',
      borderRadius: 'var(--r-lg) var(--r-lg) 0 0',
      boxShadow: '0 -4px 20px rgba(0,0,0,.10)',
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '60vh',
      overflow: 'hidden',
    }}>
      {/* Handle */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 4px' }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'var(--border)' }} />
      </div>

      {/* Station header */}
      <div style={{ padding: '4px 16px 12px', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-1)', marginBottom: 3 }}>{station.name}</div>
            {station.district && (
              <div style={{ fontSize: 13, color: 'var(--text-2)', marginBottom: 8 }}>{station.district}</div>
            )}
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {activeLines.map(line => line && (
                <span key={line.id} className="line-chip" style={{
                  background: line.color, color: '#fff',
                  padding: '3px 9px', fontSize: 12,
                  opacity: line.status === 'future' ? 0.6 : 1,
                }}>
                  {line.shortName}
                  {line.status === 'future' && <span style={{ marginLeft: 3, fontSize: 9 }}>2050</span>}
                </span>
              ))}
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'var(--surface-3)', border: 'none', width: 30, height: 30, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <ChevronDown size={16} color="var(--text-2)" />
          </button>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          <button
            onClick={() => { onSetOrigin(stationId, station.name); onClose(); }}
            style={{
              flex: 1, padding: '9px', borderRadius: 'var(--r-sm)',
              background: 'var(--blue)', color: '#fff',
              border: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
            }}
          >
            <Navigation size={14} /> Buradan başla
          </button>
          <button
            onClick={() => { onSetDest(stationId, station.name); onClose(); }}
            style={{
              flex: 1, padding: '9px', borderRadius: 'var(--r-sm)',
              background: 'var(--surface-3)', color: 'var(--text-1)',
              border: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5,
            }}
          >
            Buraya git
          </button>
        </div>
      </div>

      <div style={{ height: 1, background: 'var(--border)', flexShrink: 0 }} />

      {/* Live arrivals */}
      <div style={{ overflowY: 'auto', flex: 1, padding: '8px 0 24px' }}>
        <div style={{ padding: '8px 16px 6px', display: 'flex', alignItems: 'center', gap: 6 }}>
          <div className="arrival-dot" style={{ background: '#34A853' }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-2)', textTransform: 'uppercase', letterSpacing: '.05em' }}>
            Canlı Geliş Süreleri
          </span>
        </div>

        {arrivals.length === 0 ? (
          <div style={{ padding: '16px', color: 'var(--text-3)', fontSize: 13, textAlign: 'center' }}>
            Bu hat için geliş bilgisi yok
          </div>
        ) : (
          arrivals.map((arr, i) => {
            const line = LINE_MAP[arr.lineId];
            if (!line) return null;
            return (
              <div key={i} className="fade-in" style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 16px',
                borderBottom: '1px solid var(--border)',
              }}>
                <span className="line-chip" style={{ background: line.color, color: '#fff', padding: '4px 9px', fontSize: 12, minWidth: 36, justifyContent: 'center' }}>
                  {line.shortName}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-1)' }}>{arr.destination} istikameti</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 1 }}>{line.name}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontSize: 18, fontWeight: 700,
                    color: arr.minutes <= 2 ? '#34A853' : arr.minutes <= 5 ? '#FBBC04' : 'var(--text-1)',
                  }}>
                    {arr.minutes}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--text-3)' }}>dk</div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
