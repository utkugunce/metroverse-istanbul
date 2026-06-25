'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, X, MapPin } from 'lucide-react';
import { STATIONS, LINE_MAP } from '@/data/network';

interface SearchBarProps {
  placeholder: string;
  value: string;
  onSelect: (id: string, name: string) => void;
  onClear: () => void;
  accent?: boolean;
  excludeId?: string;
}

export default function SearchBar({ placeholder, value, onSelect, onClear, accent, excludeId }: SearchBarProps) {
  const [query, setQuery] = useState(value);
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setQuery(value); }, [value]);

  const results = query.length > 0
    ? STATIONS.filter(s =>
        s.id !== excludeId &&
        (s.name.toLowerCase().includes(query.toLowerCase()) ||
         s.district?.toLowerCase().includes(query.toLowerCase()))
      ).slice(0, 6)
    : STATIONS.filter(s => s.id !== excludeId && s.isHub).slice(0, 6);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%' }}>
      {/* Input */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: '#fff',
        border: `1.5px solid ${open ? (accent ? '#1A73E8' : '#1A73E8') : 'var(--border)'}`,
        borderRadius: 'var(--r-md)',
        padding: '10px 12px',
        transition: 'border-color .15s',
        boxShadow: open ? '0 0 0 3px rgba(26,115,232,.12)' : 'none',
      }}>
        {accent
          ? <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#34A853', flexShrink: 0 }} />
          : <MapPin size={15} color="var(--text-3)" style={{ flexShrink: 0 }} />
        }
        <input
          ref={inputRef}
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          style={{
            flex: 1, border: 'none', outline: 'none', fontSize: 14,
            color: 'var(--text-1)', background: 'transparent',
          }}
        />
        {query && (
          <button onClick={() => { setQuery(''); onClear(); setOpen(false); }} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, color: 'var(--text-3)', display: 'flex' }}>
            <X size={14} />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', left: 0, right: 0,
          background: '#fff',
          border: '1px solid var(--border)',
          borderRadius: 'var(--r-md)',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 9999,
          overflow: 'hidden',
          maxHeight: 280,
          overflowY: 'auto',
        }}>
          {results.length === 0 ? (
            <div style={{ padding: '14px 16px', color: 'var(--text-3)', fontSize: 13, textAlign: 'center' }}>
              İstasyon bulunamadı
            </div>
          ) : (
            results.map(station => (
              <button
                key={station.id}
                onMouseDown={() => {
                  setQuery(station.name);
                  onSelect(station.id, station.name);
                  setOpen(false);
                }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  width: '100%', padding: '10px 14px',
                  background: 'none', border: 'none',
                  cursor: 'pointer', textAlign: 'left',
                  borderBottom: '1px solid var(--border)',
                  transition: 'background .1s',
                }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--surface-2)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'none')}
              >
                <div style={{
                  width: 32, height: 32, borderRadius: 'var(--r-sm)',
                  background: 'var(--surface-3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <MapPin size={14} color="var(--text-2)" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-1)' }}>{station.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 1 }}>
                    {station.district && <span>{station.district} · </span>}
                    {station.lines.slice(0, 3).map(lid => {
                      const l = LINE_MAP[lid];
                      return l ? (
                        <span key={lid} className="line-chip" style={{ background: l.color, color: '#fff', marginRight: 3, fontSize: 10 }}>{l.shortName}</span>
                      ) : null;
                    })}
                  </div>
                </div>
                {station.isHub && (
                  <span style={{ fontSize: 10, color: 'var(--text-3)', background: 'var(--surface-3)', padding: '2px 6px', borderRadius: 4 }}>Hub</span>
                )}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
