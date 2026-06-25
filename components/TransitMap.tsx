'use client';

import { useEffect, useRef } from 'react';
import type { Map as LeafletMap, Polyline, CircleMarker } from 'leaflet';
import { stations, edges, stationMap, getAvailableStatuses } from '@/data/transitNetwork';
import type { RouteResult } from '@/lib/routing';

interface TransitMapProps {
  year: number;
  hizrayEnabled: boolean;
  route: RouteResult | null;
  selectedStation: string | null;
  onStationClick: (id: string) => void;
}

export default function TransitMap({
  year,
  hizrayEnabled,
  route,
  selectedStation,
  onStationClick,
}: TransitMapProps) {
  const mapRef = useRef<LeafletMap | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<Array<Polyline | CircleMarker>>([]);

  useEffect(() => {
    if (typeof window === 'undefined' || mapRef.current || !containerRef.current) return;

    // Dynamic import to avoid SSR issues
    import('leaflet').then((L) => {
      if (!containerRef.current || mapRef.current) return;

      // Fix default icon
      delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      const map = L.map(containerRef.current, {
        center: [41.0082, 28.9784],
        zoom: 11,
        zoomControl: true,
        attributionControl: true,
      });

      // Dark tile layer
      L.tileLayer(
        'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
        {
          attribution: '&copy; <a href="https://carto.com">CARTO</a>',
          subdomains: 'abcd',
          maxZoom: 19,
        }
      ).addTo(map);

      mapRef.current = map;

      // Initial render
      renderLayers(L, map, year, hizrayEnabled, null, null, onStationClick);
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-render layers when props change
  useEffect(() => {
    if (!mapRef.current) return;
    import('leaflet').then((L) => {
      if (!mapRef.current) return;
      renderLayers(L, mapRef.current, year, hizrayEnabled, route, selectedStation, onStationClick);
    });
  }, [year, hizrayEnabled, route, selectedStation, onStationClick]);

  return (
    <div ref={containerRef} className="w-full h-full" style={{ background: '#030508' }} />
  );
}

function renderLayers(
  L: typeof import('leaflet'),
  map: import('leaflet').Map,
  year: number,
  hizrayEnabled: boolean,
  route: RouteResult | null,
  selectedStation: string | null,
  onStationClick: (id: string) => void
) {
  // Clear old layers
  layersRefInstance.forEach(l => l.remove());
  layersRefInstance.length = 0;

  const availableStatuses = getAvailableStatuses(year);
  const routeEdgeIds = new Set(
    route?.steps.map((s, i) => {
      // match from->to in edges
      return `${s.from}-${s.to}`;
    }) ?? []
  );
  const routeStationIds = new Set(route?.stationPath ?? []);

  // Draw edges (lines)
  for (const edge of edges) {
    if (!availableStatuses.includes(edge.status)) continue;
    if (edge.isHizray && !hizrayEnabled) continue;

    const fromSt = stationMap[edge.from];
    const toSt = stationMap[edge.to];
    if (!fromSt || !toSt) continue;

    const isRouteEdge =
      routeEdgeIds.has(`${edge.from}-${edge.to}`) ||
      routeEdgeIds.has(`${edge.to}-${edge.from}`);

    let color = edge.color;
    let weight = 2.5;
    let opacity = 0.45;
    let dashArray: string | undefined;

    if (edge.status === 'construction') { dashArray = '8 5'; opacity = 0.55; }
    if (edge.status === 'tender') { dashArray = '4 4'; opacity = 0.4; }
    if (edge.status === 'hizray') {
      weight = 3;
      opacity = 0.8;
      dashArray = undefined;
    }

    if (isRouteEdge) {
      weight = edge.isHizray ? 7 : 5;
      opacity = 1;
      dashArray = undefined;
    }

    const polyline = L.polyline(
      [[fromSt.lat, fromSt.lng], [toSt.lat, toSt.lng]],
      { color, weight, opacity, dashArray }
    ).addTo(map);

    // Glow effect for HIZRAY route
    if (isRouteEdge && edge.isHizray) {
      const glowLine = L.polyline(
        [[fromSt.lat, fromSt.lng], [toSt.lat, toSt.lng]],
        { color: '#ff006e', weight: 18, opacity: 0.15 }
      ).addTo(map);
      layersRefInstance.push(glowLine as unknown as import('leaflet').Polyline);

      const glowLine2 = L.polyline(
        [[fromSt.lat, fromSt.lng], [toSt.lat, toSt.lng]],
        { color: '#ff006e', weight: 10, opacity: 0.25 }
      ).addTo(map);
      layersRefInstance.push(glowLine2 as unknown as import('leaflet').Polyline);
    }

    layersRefInstance.push(polyline as unknown as import('leaflet').Polyline);
  }

  // Draw stations
  for (const station of stations) {
    const isInRoute = routeStationIds.has(station.id);
    const isSelected = selectedStation === station.id;
    const isOriginDest = route && (route.stationPath[0] === station.id || route.stationPath[route.stationPath.length - 1] === station.id);

    let radius = station.isHub ? 5 : 3.5;
    let fillColor = station.isHub ? '#1e3a5f' : '#0f1f3d';
    let color = '#334155';
    let fillOpacity = 0.9;
    let weight = 1;

    if (isInRoute) {
      radius = station.isHub ? 7 : 5.5;
      fillColor = '#0d1f3c';
      color = '#00f5ff';
      weight = 2;
      fillOpacity = 1;
    }

    if (isOriginDest) {
      radius = 9;
      fillColor = '#1a0a24';
      color = '#ff006e';
      weight = 2.5;
    }

    if (isSelected) {
      radius = 10;
      color = '#ffe600';
      weight = 3;
    }

    const marker = L.circleMarker([station.lat, station.lng], {
      radius,
      fillColor,
      color,
      weight,
      fillOpacity,
    }).addTo(map);

    const statusEmoji = getStationStatusEmoji(station, availableStatuses, hizrayEnabled);
    marker.bindTooltip(
      `<div style="background:#0a0f1e;border:1px solid #1a2540;padding:6px 10px;font-size:12px;color:#e2e8f0;border-radius:2px;">
        <div style="font-weight:700;color:#00f5ff;">${station.name}</div>
        ${station.description ? `<div style="color:#64748b;font-size:11px;margin-top:2px;">${station.description}</div>` : ''}
        ${station.realEstateIndex ? `<div style="color:#ff006e;font-size:11px;margin-top:3px;">🏢 Gayrimenkul Endeksi: ${station.realEstateIndex}/10</div>` : ''}
        <div style="color:#64748b;font-size:10px;margin-top:2px;">${statusEmoji}</div>
      </div>`,
      { className: 'leaflet-tooltip-cyber', permanent: false }
    );

    marker.on('click', () => onStationClick(station.id));

    layersRefInstance.push(marker as unknown as import('leaflet').CircleMarker);
  }

  // Fit to route if exists
  if (route && route.stationPath.length > 1) {
    const coords = route.stationPath
      .map(id => stationMap[id])
      .filter(Boolean)
      .map(s => [s!.lat, s!.lng] as [number, number]);

    if (coords.length > 0) {
      map.fitBounds(L.latLngBounds(coords), { padding: [60, 60] });
    }
  }
}

// Module-level layer cache (avoids closure issues)
const layersRefInstance: Array<import('leaflet').Polyline | import('leaflet').CircleMarker> = [];

function getStationStatusEmoji(
  station: typeof stations[0],
  availableStatuses: string[],
  hizrayEnabled: boolean
): string {
  const parts: string[] = [];
  if (station.lines.includes('HIZRAY') && availableStatuses.includes('hizray') && hizrayEnabled) {
    parts.push('⚡ HIZRAY Durağı');
  }
  if (station.isHub) parts.push('🔀 Transfer Hub');
  return parts.join(' · ') || '🚇 Metro Durağı';
}
