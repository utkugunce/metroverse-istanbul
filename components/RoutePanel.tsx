'use client';

import { Clock, ArrowRight, Footprints, RefreshCw, ChevronDown, Zap } from 'lucide-react';
import { LINE_MAP } from '@/data/network';
import type { RouteResult } from '@/lib/router';

interface RoutePanelProps {
  route: RouteResult;
  onClose: () => void;
}

export default function RoutePanel({ route, onClose }: RoutePanelProps) {
  if (!route.found) {
    return (
      <div className="slide-up" style={{
        background: '#fff',
        borderRadius: 'var(--r-lg) var(--r-lg) 0 0',
        padding: '20px 16px',
        boxShadow: '0 -4px 20px rgba(0,0,0,.10)',
      }}>
        <Handle />
        <div style={{ textAlign: 'center', padding: '24px 0' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🚫</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-1)', marginBottom: 6 }}>Rota bulunamadı</div>
          <div style={{ fontSize: 13, color: 'var(--text-2)' }}>{route.errorMessage}</div>
        </div>
      </div>
    );
  }

  const hasHizray = route.steps.some(s => s.lineId === 'HZ');

  return (
    <div className="slide-up" style={{
      background: '#fff',
      borderRadius: 'var(--r-lg) var(--r-lg) 0 0',
      boxShadow: '0 -4px 20px rgba(0,0,0,.10)',
      display: 'flex',
      flexDirection: 'column',
      maxHeight: '65vh',
      overflow: 'hidden',
    }}>
      <Handle />

      {/* Header strip */}
      <div style={{ padding: '4px 16px 12px', flexShrink: 0 }}>
        {/* Summary row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-1)' }}>{route.totalMinutes}</span>
            <span style={{ fontSize: 14, color: 'var(--text-2)' }}>dk</span>
            {hasHizray && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, fontWeight: 700, color: '#FF006E', background: 'rgba(255,0,110,.08)', padding: '2px 7px', borderRadius: 99 }}>
                <Zap size={10} /> HIZRAY
              </span>
            )}
          </div>
          <button onClick={onClose} style={{ background: 'var(--surface-3)', border: 'none', width: 30, height: 30, borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChevronDown size={16} color="var(--text-2)" />
          </button>
        </div>

        {/* Time + stats */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: 'var(--text-2)', marginBottom: 12 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Clock size={13} />
            {route.departureTime} → {route.arrivalTime}
          </span>
          <span>·</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <RefreshCw size={13} />
            {route.transfers} aktarma
          </span>
          {route.walkMinutes > 0 && (
            <>
              <span>·</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Footprints size={13} />
                {route.walkMinutes} dk yürüyüş
              </span>
            </>
          )}
        </div>

        {/* Line chips summary */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
          {route.steps.filter(s => s.type === 'ride').map((step, i, arr) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span className="line-chip" style={{ background: step.lineColor, color: '#fff', padding: '3px 8px', fontSize: 12 }}>
                {step.lineShort}
              </span>
              {i < arr.length - 1 && <ArrowRight size={12} color="var(--text-3)" />}
            </span>
          ))}
        </div>
      </div>

      <div style={{ height: 1, background: 'var(--border)', flexShrink: 0 }} />

      {/* Steps */}
      <div style={{ overflowY: 'auto', padding: '8px 0 24px', flexShrink: 1 }}>
        {route.steps.map((step, i) => {
          const line = LINE_MAP[step.lineId];
          if (step.type === 'walk') {
            return (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 16px' }}>
                <div style={{ width: 32, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ width: 2, height: 16, background: 'var(--border)', borderStyle: 'dashed' }} />
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Footprints size={12} /> {step.minutes} dk yürüyüş
                </div>
              </div>
            );
          }

          return (
            <div key={i} className="fade-in" style={{ display: 'flex', gap: 12, padding: '10px 16px' }}>
              {/* Timeline */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 32, flexShrink: 0 }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: step.lineColor, flexShrink: 0 }} />
                <div style={{ width: 3, flex: 1, background: step.lineColor, opacity: 0.25, marginTop: 2, minHeight: 32 }} />
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: step.lineColor, flexShrink: 0 }} />
              </div>

              {/* Content */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-1)' }}>{step.fromName}</span>
                  <span className="line-chip" style={{ background: step.lineColor, color: '#fff', fontSize: 11 }}>
                    {step.lineShort}
                  </span>
                </div>

                <div style={{
                  background: `${step.lineColor}0f`,
                  border: `1px solid ${step.lineColor}25`,
                  borderRadius: 'var(--r-sm)',
                  padding: '8px 10px',
                  marginBottom: 6,
                }}>
                  <div style={{ fontSize: 12, color: step.lineColor, fontWeight: 600, marginBottom: 2 }}>{step.lineName}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-2)' }}>
                    {step.stopsCount} durak · {step.minutes} dk
                    {step.lineId === 'HZ' && <span style={{ marginLeft: 6, fontWeight: 700, color: '#FF006E' }}>⚡ Ekspres</span>}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-1)' }}>{step.toName}</span>
                  {i < route.steps.length - 1 && route.steps[i + 1].type === 'ride' && route.steps[i + 1].lineId !== step.lineId && (
                    <span style={{ fontSize: 11, color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 3 }}>
                      <RefreshCw size={10} /> Aktarma
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Handle() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 4px' }}>
      <div style={{ width: 36, height: 4, borderRadius: 2, background: 'var(--border)' }} />
    </div>
  );
}
