import { stations, edges, stationMap, getAvailableStatuses, type LineStatus } from '@/data/transitNetwork';

export interface RouteStep {
  from: string;
  fromName: string;
  to: string;
  toName: string;
  line: string;
  lineName: string;
  travelTime: number;
  color: string;
  isHizray?: boolean;
  status: LineStatus;
}

export interface RouteResult {
  found: boolean;
  totalTime: number;
  transfers: number;
  steps: RouteStep[];
  stationPath: string[];
  hasHizray: boolean;
  errorMessage?: string;
}

interface GraphNode {
  dist: number;
  prev: string | null;
  prevEdge: string | null;
}

export function findRoute(
  originId: string,
  destinationId: string,
  year: number,
  hizrayEnabled: boolean
): RouteResult {
  const availableStatuses = getAvailableStatuses(year);

  // Filter edges based on year
  const activeEdges = edges.filter(e => {
    if (!availableStatuses.includes(e.status)) return false;
    // If HIZRAY is disabled, skip hizray edges
    if (e.isHizray && !hizrayEnabled) return false;
    return true;
  });

  // Build adjacency list
  const graph: Record<string, Array<{ to: string; edgeId: string; cost: number }>> = {};
  for (const s of stations) {
    graph[s.id] = [];
  }

  for (const edge of activeEdges) {
    const cost = edge.isHizray && hizrayEnabled ? edge.travelTime * 0.3 : edge.travelTime;
    // Bidirectional
    graph[edge.from]?.push({ to: edge.to, edgeId: edge.id, cost });
    graph[edge.to]?.push({ to: edge.from, edgeId: edge.id, cost });
  }

  if (!graph[originId] || !graph[destinationId]) {
    return { found: false, totalTime: 0, transfers: 0, steps: [], stationPath: [], hasHizray: false, errorMessage: 'Geçersiz istasyon' };
  }

  // Dijkstra
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const prevEdge: Record<string, string | null> = {};
  const visited = new Set<string>();

  for (const id of Object.keys(graph)) {
    dist[id] = Infinity;
    prev[id] = null;
    prevEdge[id] = null;
  }
  dist[originId] = 0;

  const pq: Array<{ id: string; dist: number }> = [{ id: originId, dist: 0 }];

  while (pq.length > 0) {
    // Find minimum
    pq.sort((a, b) => a.dist - b.dist);
    const { id: current } = pq.shift()!;

    if (visited.has(current)) continue;
    visited.add(current);

    if (current === destinationId) break;

    for (const neighbor of (graph[current] || [])) {
      if (visited.has(neighbor.to)) continue;
      const newDist = dist[current] + neighbor.cost;
      if (newDist < dist[neighbor.to]) {
        dist[neighbor.to] = newDist;
        prev[neighbor.to] = current;
        prevEdge[neighbor.to] = neighbor.edgeId;
        pq.push({ id: neighbor.to, dist: newDist });
      }
    }
  }

  if (dist[destinationId] === Infinity) {
    return {
      found: false, totalTime: 0, transfers: 0, steps: [], stationPath: [], hasHizray: false,
      errorMessage: `${year} yılında bu rota mevcut değil. Zaman diliminizi ilerletin.`
    };
  }

  // Reconstruct path
  const path: string[] = [];
  const edgePath: string[] = [];
  let cur: string | null = destinationId;
  while (cur) {
    path.unshift(cur);
    const pe = prevEdge[cur];
    if (pe) edgePath.unshift(pe);
    cur = prev[cur];
  }

  // Build steps
  const steps: RouteStep[] = [];
  let transfers = 0;
  let prevLine = '';
  let hasHizray = false;

  for (let i = 0; i < edgePath.length; i++) {
    const edgeId = edgePath[i];
    const edge = activeEdges.find(e => e.id === edgeId);
    if (!edge) continue;

    const fromId = path[i];
    const toId = path[i + 1];
    const fromStation = stationMap[fromId];
    const toStation = stationMap[toId];

    if (edge.isHizray) hasHizray = true;
    if (prevLine && prevLine !== edge.line) transfers++;
    prevLine = edge.line;

    steps.push({
      from: fromId,
      fromName: fromStation?.name || fromId,
      to: toId,
      toName: toStation?.name || toId,
      line: edge.line,
      lineName: edge.lineName,
      travelTime: edge.travelTime,
      color: edge.color,
      isHizray: edge.isHizray,
      status: edge.status,
    });
  }

  // Real total time (not cost-adjusted)
  const realTotalTime = steps.reduce((sum, s) => sum + s.travelTime, 0);

  return {
    found: true,
    totalTime: realTotalTime,
    transfers,
    steps,
    stationPath: path,
    hasHizray,
  };
}
