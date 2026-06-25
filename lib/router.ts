import { STATIONS, CONNECTIONS, STATION_MAP, LINE_MAP, type Connection } from '@/data/network';

export interface RouteStep {
  type: 'ride' | 'walk' | 'transfer';
  fromId: string;
  fromName: string;
  toId: string;
  toName: string;
  lineId: string;
  lineName: string;
  lineColor: string;
  lineShort: string;
  minutes: number;
  stopsCount?: number;
}

export interface RouteResult {
  found: boolean;
  totalMinutes: number;
  walkMinutes: number;
  transfers: number;
  steps: RouteStep[];
  path: string[];
  departureTime: string; // mock HH:MM
  arrivalTime: string;
  errorMessage?: string;
}

const TRANSFER_PENALTY = 3; // minutes added per line change

function timeFromNow(offsetMinutes: number): string {
  const d = new Date();
  d.setMinutes(d.getMinutes() + offsetMinutes);
  return d.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
}

export function findRoute(
  originId: string,
  destId: string,
  allowFuture = false
): RouteResult {
  if (originId === destId) {
    return { found: false, totalMinutes: 0, walkMinutes: 0, transfers: 0, steps: [], path: [], departureTime: '', arrivalTime: '', errorMessage: 'Başlangıç ve varış aynı istasyon.' };
  }

  // Build adjacency — bidirectional
  const adj: Record<string, Array<{ to: string; conn: Connection }>> = {};
  for (const s of STATIONS) adj[s.id] = [];

  for (const conn of CONNECTIONS) {
    if (!allowFuture) {
      const line = LINE_MAP[conn.line];
      if (line?.status === 'future') continue;
    }
    adj[conn.from]?.push({ to: conn.to, conn });
    adj[conn.to]?.push({ to: conn.from, conn });
  }

  // Dijkstra state: (cost, stationId, prevLine)
  type State = { cost: number; id: string; prevLine: string; prev: string | null; prevConn: Connection | null };

  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const prevConn: Record<string, Connection | null> = {};
  const prevLine: Record<string, string> = {};
  const visited = new Set<string>();

  for (const s of STATIONS) {
    dist[s.id] = Infinity;
    prev[s.id] = null;
    prevConn[s.id] = null;
    prevLine[s.id] = '';
  }
  dist[originId] = 0;

  const pq: State[] = [{ cost: 0, id: originId, prevLine: '', prev: null, prevConn: null }];

  while (pq.length > 0) {
    pq.sort((a, b) => a.cost - b.cost);
    const cur = pq.shift()!;
    if (visited.has(cur.id)) continue;
    visited.add(cur.id);

    if (cur.id === destId) break;

    for (const { to, conn } of (adj[cur.id] ?? [])) {
      if (visited.has(to)) continue;
      const isTransfer = cur.prevLine && cur.prevLine !== conn.line && conn.line !== 'WALK';
      const penalty = isTransfer ? TRANSFER_PENALTY : 0;
      const newCost = dist[cur.id] + conn.minutes + penalty;
      if (newCost < dist[to]) {
        dist[to] = newCost;
        prev[to] = cur.id;
        prevConn[to] = conn;
        prevLine[to] = conn.line;
        pq.push({ cost: newCost, id: to, prevLine: conn.line, prev: cur.id, prevConn: conn });
      }
    }
  }

  if (dist[destId] === Infinity) {
    return {
      found: false, totalMinutes: 0, walkMinutes: 0, transfers: 0, steps: [], path: [],
      departureTime: '', arrivalTime: '',
      errorMessage: allowFuture
        ? 'Bu iki nokta arasında bağlantı bulunamadı.'
        : 'Mevcut hatlarla bağlantı yok. 2050 modunu deneyin.',
    };
  }

  // Reconstruct
  const path: string[] = [];
  const conns: Connection[] = [];
  let cur: string | null = destId;
  while (cur) {
    path.unshift(cur);
    const c = prevConn[cur];
    if (c) conns.unshift(c);
    cur = prev[cur] ?? null;
  }

  // Group consecutive same-line edges into ride steps
  const steps: RouteStep[] = [];
  let transfers = 0;
  let walkTotal = 0;
  let i = 0;

  while (i < conns.length) {
    const conn = conns[i];
    const line = LINE_MAP[conn.line];

    if (conn.line === 'WALK') {
      steps.push({
        type: 'walk',
        fromId: path[i], fromName: STATION_MAP[path[i]]?.name ?? '',
        toId: path[i + 1], toName: STATION_MAP[path[i + 1]]?.name ?? '',
        lineId: 'WALK', lineName: 'Yürüyüş', lineColor: '#64748b', lineShort: '🚶',
        minutes: conn.minutes,
      });
      walkTotal += conn.minutes;
      i++;
      continue;
    }

    // Accumulate same-line consecutive edges
    const rideStart = i;
    let rideMins = conn.minutes;
    let stopsCount = 1;
    while (i + 1 < conns.length && conns[i + 1].line === conn.line) {
      i++;
      rideMins += conns[i].minutes;
      stopsCount++;
    }

    // Check if this is a transfer from previous
    if (steps.length > 0 && steps[steps.length - 1].lineId !== conn.line && steps[steps.length - 1].type !== 'walk') {
      transfers++;
    }

    steps.push({
      type: 'ride',
      fromId: path[rideStart], fromName: STATION_MAP[path[rideStart]]?.name ?? '',
      toId: path[i + 1],      toName:  STATION_MAP[path[i + 1]]?.name ?? '',
      lineId: conn.line,
      lineName: line?.name ?? conn.line,
      lineColor: line?.color ?? '#888',
      lineShort: line?.shortName ?? conn.line,
      minutes: rideMins,
      stopsCount,
    });
    i++;
  }

  const realTotal = conns.reduce((s, c) => s + c.minutes, 0);
  const depTime = timeFromNow(2); // 2 min wait
  const arrTime = timeFromNow(2 + realTotal);

  return {
    found: true,
    totalMinutes: realTotal,
    walkMinutes: walkTotal,
    transfers,
    steps,
    path,
    departureTime: depTime,
    arrivalTime: arrTime,
  };
}
