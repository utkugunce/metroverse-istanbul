'use client';

import { useEffect, useRef } from 'react';
import type { Map as LMap, Polyline, CircleMarker } from 'leaflet';
import { STATIONS, LINES, CONNECTIONS, STATION_MAP, LINE_MAP } from '@/data/network';
import type { RouteResult } from '@/lib/router';

interface MapProps {
  route: RouteResult | null;
  selectedStationId: string | null;
  onStationClick: (id: string) => void;
  show2050: boolean;
}

const layers: (Polyline | CircleMarker)[] = [];

export default function Map({ route, selectedStationId, onStationClick, show2050 }: MapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LMap | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || mapRef.current || !containerRef.current) return;

    import('leaflet').then(L => {
      if (!containerRef.current || mapRef.current) return;

      delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;

      const map = L.map(containerRef.current, {
        center: [41.0082, 28.98],
        zoom: 12,
        zoomControl: false,
        attributionControl: true,
      });

      // Clean light tiles
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://carto.com">CARTO</a> &copy; <a href="https://openstreetmap.org">OSM</a>',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      mapRef.current = map;
      renderMap(L, map, null, null, show2050, onStationClick);
    });

    return () => {
      mapRef.current?.remove();
      mapRef.current = null;
      layers.length = 0;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;
    import('leaflet').then(L => {
      if (!mapRef.current) return;
      renderMap(L, mapRef.current, route, selectedStationId, show2050, onStationClick);

      // Fit to route
      if (route?.found && route.path.length > 1) {
        const coords = route.path.map(id => STATION_MAP[id]).filter(Boolean).map(s => [s!.lat, s!.lng] as [number, number]);
        if (coords.length > 0) mapRef.current.fitBounds(L.latLngBounds(coords), { padding: [80, 80], maxZoom: 14 });
      }
    });
  }, [route, selectedStationId, show2050, onStationClick]);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
}

function renderMap(
  L: typeof import('leaflet'),
  map: import('leaflet').Map,
  route: RouteResult | null,
  selectedStationId: string | null,
  show2050: boolean,
  onStationClick: (id: string) => void,
) {
  layers.forEach(l => l.remove());
  layers.length = 0;

  const routePathSet = new Set(route?.path ?? []);
  const routeEdgeSet = new Set<string>();
  if (route?.found) {
    for (let i = 0; i < route.path.length - 1; i++) {
      routeEdgeSet.add(`${route.path[i]}-${route.path[i + 1]}`);
      routeEdgeSet.add(`${route.path[i + 1]}-${route.path[i]}`);
    }
  }

  // ── Draw lines ──
  for (const line of LINES) {
    if (line.status === 'future' && !show2050) continue;

    const isOnRoute = route?.found && route.steps.some(s => s.lineId === line.id);
    const opacity = route?.found ? (isOnRoute ? 1 : 0.18) : (line.status === 'future' ? 0.35 : 0.7);
    const weight = isOnRoute ? 6 : (line.status === 'future' ? 2.5 : 3);
    const dash = line.status === 'construction' ? '8 5' : line.status === 'future' ? '6 4' : undefined;

    for (let i = 0; i < line.stations.length - 1; i++) {
      const a = STATION_MAP[line.stations[i]];
      const b = STATION_MAP[line.stations[i + 1]];
      if (!a || !b) continue;

      // Glow under for active route
      if (isOnRoute) {
        const glow = L.polyline([[a.lat, a.lng], [b.lat, b.lng]], {
          color: line.color, weight: 16, opacity: 0.12
        }).addTo(map);
        layers.push(glow as unknown as import('leaflet').Polyline);
      }

      const poly = L.polyline([[a.lat, a.lng], [b.lat, b.lng]], {
        color: line.color,
        weight,
        opacity,
        dashArray: dash,
      }).addTo(map);
      layers.push(poly as unknown as import('leaflet').Polyline);
    }
  }

  // ── Draw stations ──
  for (const station of STATIONS) {
    // Skip future-only stations if not showing 2050
    const hasActiveLines = station.lines.some(lid => {
      const l = LINE_MAP[lid];
      return l && (show2050 || l.status !== 'future');
    });
    if (!hasActiveLines) continue;

    const isSelected = selectedStationId === station.id;
    const isOnRoute = routePathSet.has(station.id);
    const isEndpoint = route?.found && (route.path[0] === station.id || route.path[route.path.length - 1] === station.id);

    let radius = station.isHub ? 6 : 4;
    let fill = '#ffffff';
    let stroke = '#94a3b8';
    let strokeW = 1.5;
    let zOffset = 0;

    if (isOnRoute) { stroke = '#1A73E8'; strokeW = 2; radius += 1; zOffset = 100; }
    if (isEndpoint) { fill = '#1A73E8'; stroke = '#1A73E8'; strokeW = 2.5; radius = 9; zOffset = 200; }
    if (isSelected) { stroke = '#1A73E8'; strokeW = 3; radius = station.isHub ? 9 : 7; zOffset = 300; }

    // Outer ring for selected
    if (isSelected || isEndpoint) {
      const ring = L.circleMarker([station.lat, station.lng], {
        radius: radius + 5, fillColor: 'transparent',
        color: '#1A73E8', weight: 2, opacity: 0.3, fillOpacity: 0,
      }).addTo(map);
      layers.push(ring as unknown as import('leaflet').CircleMarker);
    }

    const marker = L.circleMarker([station.lat, station.lng], {
      radius, fillColor: fill, color: stroke,
      weight: strokeW, fillOpacity: 1,
      // @ts-expect-error zIndexOffset not in types but works
      zIndexOffset: zOffset,
    }).addTo(map);

    // Tooltip
    const lineChips = station.lines
      .filter(lid => show2050 || LINE_MAP[lid]?.status !== 'future')
      .map(lid => {
        const l = LINE_MAP[lid];
        return l ? `<span style="background:${l.color};color:#fff;padding:1px 6px;border-radius:99px;font-size:10px;font-weight:700;">${l.shortName}</span>` : '';
      }).join(' ');

    marker.bindTooltip(
      `<div style="font-size:12px;font-weight:600;color:#1e1e2e;margin-bottom:3px;">${station.name}</div>
       <div style="display:flex;gap:3px;flex-wrap:wrap;">${lineChips}</div>`,
      { direction: 'top', offset: [0, -radius - 2] }
    );

    marker.on('click', () => onStationClick(station.id));
    layers.push(marker as unknown as import('leaflet').CircleMarker);
  }
}
