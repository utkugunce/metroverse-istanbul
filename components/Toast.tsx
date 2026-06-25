'use client';

import { useEffect } from 'react';
import { Zap, X, AlertCircle, CheckCircle } from 'lucide-react';

interface ToastProps {
  message: string;
  type: 'hizray' | 'success' | 'error' | 'info';
  onClose: () => void;
  duration?: number;
}

const ICONS = {
  hizray: <Zap size={16} color="#ff006e" />,
  success: <CheckCircle size={16} color="#39ff14" />,
  error: <AlertCircle size={16} color="#ff006e" />,
  info: <AlertCircle size={16} color="#00f5ff" />,
};

const COLORS = {
  hizray: { border: 'rgba(255,0,110,0.5)', bg: 'rgba(255,0,110,0.12)', accent: '#ff006e' },
  success: { border: 'rgba(57,255,20,0.4)', bg: 'rgba(57,255,20,0.08)', accent: '#39ff14' },
  error: { border: 'rgba(255,0,110,0.4)', bg: 'rgba(255,0,110,0.08)', accent: '#ff006e' },
  info: { border: 'rgba(0,245,255,0.4)', bg: 'rgba(0,245,255,0.08)', accent: '#00f5ff' },
};

export default function Toast({ message, type, onClose, duration = 4000 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const style = COLORS[type];

  return (
    <div
      className="toast"
      style={{
        position: 'fixed',
        top: 56,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 16px',
        background: style.bg,
        border: `1px solid ${style.border}`,
        borderRadius: 2,
        boxShadow: `0 0 20px ${style.border}, 0 8px 32px rgba(0,0,0,0.6)`,
        backdropFilter: 'blur(8px)',
        maxWidth: 420,
        minWidth: 280,
      }}
    >
      {type === 'hizray' && (
        <div style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 2,
          background: 'linear-gradient(90deg, rgba(255,0,110,0.05) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />
      )}

      <div style={{ flexShrink: 0 }}>{ICONS[type]}</div>
      
      <div style={{ flex: 1 }}>
        {type === 'hizray' && (
          <div style={{ fontSize: 9, color: style.accent, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 2, fontWeight: 700 }}>
            ⚡ HIZRAY SİSTEM MESAJI
          </div>
        )}
        <div style={{ fontSize: 12, color: '#e2e8f0', lineHeight: 1.4 }}>{message}</div>
      </div>

      <button
        onClick={onClose}
        style={{
          background: 'none',
          border: 'none',
          color: '#334155',
          cursor: 'pointer',
          padding: 2,
          flexShrink: 0,
        }}
      >
        <X size={12} />
      </button>
    </div>
  );
}
