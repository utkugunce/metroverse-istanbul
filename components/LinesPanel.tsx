'use client';

import { ChevronRight, Clock } from 'lucide-react';
import { LINES, STATIONS, STATION_MAP } from '@/data/network';

interface LinesPanelProps {
  onSelectLine: (lineId: string) => void;
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  active:       { label: 'Aktif',    color: '#34A853' },
  construction: { label: 'İnşaat',   color: '#FBBC04' },
  tender:       { label: 'İhale',    color: '#1A73E8' },
  future:       { label: '2050',     color: '#FF006E' },
};

const TYPE_ICONS: Record<string, string> = {
  metro:    '🚇',
  marmaray: '🚆',
  tram:     '🚃',
  funicular: '🚠',
  hizray:   '⚡',
  metrobus: '🚌',
};

export default function LinesPanel({ onSelectLine }: LinesPanelProps) {
  const grouped = {
    active:       LINES.filter(l => l.status === 'active'),
    construction: LINES.filter(l => l.status === 'construction'),
    future:       LINES.filter(l => l.status === 'future'),
  };

  return (
    <div style={{ overflowY: 'auto', flex: 1, paddingBottom: 24 }}>
      {[
        { key: 'active',       title: 'Aktif Hatlar',         items: grouped.active },
        { key: 'construction', title: '2028 — İnşaat Halinde', items: grouped.construction },
        { key: 'future',       title: '2050 Vizyon — HIZRAY',  items: grouped.future },
      ].map(({ key, title, items }) => items.length === 0 ? null : (
        <div key={key}>
          <div style={{ padding: '12px 16px 6px', fontSize: 11, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '.08em' }}>
            {title}
          </div>
          {items.map(line => {
            const firstStation = STATION_MAP[line.stations[0]];
            const lastStation  = STATION_MAP[line.stations[line.stations.length - 1]];
            const statusStyle  = STATUS_LABELS[line.status];
            return (
              <button
                key={line.id}
                onClick={() => onSelectLine(line.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  width: '100%', padding: '11px 16px',
                  background: 'none', border: 'none',
                  borderBottom: '1px solid var(--border)',
                  cursor: 'pointer', textAlign: 'left',
                  transition: 'background .12s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-2)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'none')}
              >
                {/* Color swatch */}
                <div style={{
                  width: 42, height: 42, borderRadius: 'var(--r-sm)',
                  background: line.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, fontSize: 18,
                  opacity: line.status === 'future' ? 0.8 : 1,
                }}>
                  {TYPE_ICONS[line.type] ?? '🚇'}
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-1)' }}>{line.shortName}</span>
                    <span style={{
                      fontSize: 10, fontWeight: 600, padding: '1px 6px',
                      borderRadius: 99, background: `${statusStyle.color}18`,
                      color: statusStyle.color,
                    }}>{statusStyle.label}</span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-2)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {firstStation?.name} → {lastStation?.name}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 3 }}>
                    <Clock size={10} /> {line.yearOpen} · {line.stations.length} durak
                  </div>
                </div>

                <ChevronRight size={16} color="var(--text-3)" />
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
