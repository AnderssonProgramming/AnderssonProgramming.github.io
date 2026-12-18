// Unit tests for the project map's graph and layout. Run: npm run test:unit
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildGraph, layout, normaliseTag, rotate, type GraphInput } from '../src/data/projectGraph.ts';

const profile = JSON.parse(readFileSync(new URL('../src/content/profile.json', import.meta.url), 'utf8')) as {
  projects: GraphInput[];
};

test('only technologies shared by two or more projects become nodes', () => {
  const g = buildGraph([
    { id: 'a', title: 'A', category: 'x', tags: ['React', 'Go'] },
    { id: 'b', title: 'B', category: 'x', tags: ['React', 'Rust'] },
    { id: 'c', title: 'C', category: 'x', tags: ['Rust'] },
  ]);
  assert.deepEqual(
    g.nodes.filter((n) => n.kind === 'tech').map((n) => n.label),
    ['React', 'Rust'],
  );
  assert.equal(g.edges.length, 4);
});

test('spellings of the same technology are merged', () => {
  assert.equal(normaliseTag('Claude API'), 'Claude');
  assert.equal(normaliseTag('Java 17'), 'Java');
  const g = buildGraph([
    { id: 'a', title: 'A', category: 'x', tags: ['Claude AI'] },
    { id: 'b', title: 'B', category: 'x', tags: ['Claude API', 'Claude'] },
  ]);
  const claude = g.nodes.findIndex((n) => n.label === 'Claude');
  assert.ok(claude >= 0);
  assert.equal(g.edges.filter(([, t]) => t === claude).length, 2, 'one edge per project, not per spelling');
});

test('the real portfolio: every project is placed, inside the sphere, nothing on top of anything', () => {
  const g = layout(buildGraph(profile.projects));
  const projects = g.nodes.filter((n) => n.kind === 'project');
  assert.equal(projects.length, profile.projects.length);
  for (const n of g.nodes) {
    assert.ok([n.x, n.y, n.z].every(Number.isFinite), `${n.label} has a position`);
    assert.ok(Math.hypot(n.x, n.y, n.z) <= 1 + 1e-9, `${n.label} inside the sphere`);
  }
  let closest = Infinity;
  for (let i = 0; i < g.nodes.length; i++)
    for (let j = i + 1; j < g.nodes.length; j++) {
      const a = g.nodes[i];
      const b = g.nodes[j];
      closest = Math.min(closest, Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z));
    }
  assert.ok(closest > 0.08, `closest pair ${closest.toFixed(3)} apart`);
});

test('connected nodes end up closer than unconnected ones, on average', () => {
  const g = layout(buildGraph(profile.projects));
  const d = (i: number, j: number) => Math.hypot(g.nodes[i].x - g.nodes[j].x, g.nodes[i].y - g.nodes[j].y, g.nodes[i].z - g.nodes[j].z);
  const linked = new Set(g.edges.map(([a, b]) => `${a}-${b}`));
  let inSum = 0, inN = 0, outSum = 0, outN = 0;
  for (let i = 0; i < g.nodes.length; i++)
    for (let j = 0; j < g.nodes.length; j++) {
      if (g.nodes[i].kind !== 'project' || g.nodes[j].kind !== 'tech') continue;
      if (linked.has(`${i}-${j}`)) {
        inSum += d(i, j);
        inN++;
      } else {
        outSum += d(i, j);
        outN++;
      }
    }
  assert.ok(inSum / inN < 0.8 * (outSum / outN));
});

test('the layout is the same on every run', () => {
  const a = layout(buildGraph(profile.projects));
  const b = layout(buildGraph(profile.projects));
  assert.deepEqual(a, b);
});

test('rotation keeps distances from the centre', () => {
  const p = rotate(0.3, -0.4, 0.5, 1.1, -0.6);
  assert.ok(Math.abs(Math.hypot(p.x, p.y, p.z) - Math.hypot(0.3, -0.4, 0.5)) < 1e-12);
});
