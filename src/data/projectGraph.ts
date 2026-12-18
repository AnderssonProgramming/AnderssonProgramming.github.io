/**
 * The project map's graph and 3D layout: pure functions, unit-tested in tests/projectGraph.test.ts.
 * Projects connect to the technologies they use; only technologies shared by two or more
 * projects become nodes, so every edge says "these projects have this in common".
 */

export interface GraphInput {
  id: string;
  title: string;
  category: string;
  tags: string[];
}

export interface GraphNode {
  id: string;
  kind: 'project' | 'tech';
  label: string;
  /** projects: their category; techs: '' */
  category: string;
  x: number;
  y: number;
  z: number;
}

export interface Graph {
  nodes: GraphNode[];
  /** [project index, tech index] into nodes */
  edges: [number, number][];
}

/** Spellings that mean the same technology */
const SAME: Record<string, string> = {
  'Claude AI': 'Claude',
  'Claude API': 'Claude',
  'Java 17': 'Java',
  'Spring Boot 3': 'Spring Boot',
  'AWS EC2': 'AWS',
  'AWS EKS': 'AWS',
  'AWS Lambda': 'AWS',
};

export const normaliseTag = (tag: string) => SAME[tag] ?? tag;

/** Deterministic, so the map has the same shape on every visit */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

export function buildGraph(projects: GraphInput[], minShared = 2): Graph {
  const uses = new Map<string, Set<number>>();
  projects.forEach((p, i) => {
    for (const tag of new Set(p.tags.map(normaliseTag))) {
      if (!uses.has(tag)) uses.set(tag, new Set());
      uses.get(tag)!.add(i);
    }
  });
  const techs = [...uses.entries()]
    .filter(([, ps]) => ps.size >= minShared)
    .sort((a, b) => b[1].size - a[1].size || a[0].localeCompare(b[0]));

  const nodes: GraphNode[] = [
    ...projects.map((p) => ({ id: p.id, kind: 'project' as const, label: p.title, category: p.category, x: 0, y: 0, z: 0 })),
    ...techs.map(([tag]) => ({ id: `tech:${tag}`, kind: 'tech' as const, label: tag, category: '', x: 0, y: 0, z: 0 })),
  ];
  const edges: [number, number][] = [];
  techs.forEach(([, ps], t) => ps.forEach((p) => edges.push([p, projects.length + t])));
  return { nodes, edges };
}

/**
 * A small 3D force layout: every pair repels, edges pull like springs, everything drifts to
 * the centre. Positions end up inside a sphere of radius `radius`. ~30 nodes: a few ms.
 */
export function layout(graph: Graph, radius = 1, iterations = 400): Graph {
  const random = rng(42);
  const n = graph.nodes.length;
  const pos = graph.nodes.map(() => {
    // start on a sphere, evenly spread
    const u = random() * 2 - 1;
    const phi = random() * Math.PI * 2;
    const q = Math.sqrt(1 - u * u);
    return [q * Math.cos(phi), u, q * Math.sin(phi)];
  });
  const vel = pos.map(() => [0, 0, 0]);

  for (let it = 0; it < iterations; it++) {
    const cooling = 1 - it / iterations;
    const force = pos.map(() => [0, 0, 0]);
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const d = [pos[i][0] - pos[j][0], pos[i][1] - pos[j][1], pos[i][2] - pos[j][2]];
        const dist2 = Math.max(d[0] ** 2 + d[1] ** 2 + d[2] ** 2, 0.0025);
        const f = 0.03 / dist2;
        for (let k = 0; k < 3; k++) {
          force[i][k] += d[k] * f;
          force[j][k] -= d[k] * f;
        }
      }
    }
    for (const [a, b] of graph.edges) {
      for (let k = 0; k < 3; k++) {
        const d = pos[b][k] - pos[a][k];
        force[a][k] += d * 0.05;
        force[b][k] -= d * 0.05;
      }
    }
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < 3; k++) {
        force[i][k] -= pos[i][k] * 0.02;
        vel[i][k] = (vel[i][k] + force[i][k]) * 0.6;
        pos[i][k] += vel[i][k] * cooling;
      }
    }
  }

  // Centre it, then spread it: force layouts bunch up around a dense core with a few outliers
  // far out, and scaling by the farthest node squeezes the core. Each node keeps its direction,
  // but its distance becomes its rank, mapped so the nodes fill the sphere's volume evenly.
  const centre = [0, 1, 2].map((k) => pos.reduce((a, p) => a + p[k], 0) / n);
  const rel = pos.map((p) => [p[0] - centre[0], p[1] - centre[1], p[2] - centre[2]]);
  const dist = rel.map((p) => Math.hypot(p[0], p[1], p[2]));
  const rank = new Map([...dist.keys()].sort((a, b) => dist[a] - dist[b]).map((i, r) => [i, r]));
  return {
    edges: graph.edges,
    nodes: graph.nodes.map((node, i) => {
      const target = radius * Math.cbrt((rank.get(i)! + 1) / n);
      const k = dist[i] > 1e-9 ? target / dist[i] : 0;
      return { ...node, x: rel[i][0] * k, y: rel[i][1] * k, z: rel[i][2] * k };
    }),
  };
}

/** Rotates a point about the y axis (yaw), then the x axis (pitch) */
export function rotate(x: number, y: number, z: number, yaw: number, pitch: number) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = x * cy + z * sy;
  const z1 = -x * sy + z * cy;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  return { x: x1, y: y * cp - z1 * sp, z: y * sp + z1 * cp };
}
