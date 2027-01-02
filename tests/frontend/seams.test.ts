import { describe, expect, it } from 'vitest';
import { createEmptyProject } from '../../src/core/project-model';
import { HomeArchitectProject, Wall } from '../../src/core/types';
import { readPalette } from '../../src/view3d/materials';
import { Prism, buildSceneModel } from '../../src/view3d/scene-builder';
import { prismGeometry } from '../../src/view3d/scene-objects';
import { seamsOf } from '../../src/view3d/seams';

const wall = (id: string, x1: number, y1: number, x2: number, y2: number): Wall => ({ id, start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: 0.2, type: 'standard' });
const plan: HomeArchitectProject = {
  ...createEmptyProject({ name: 'Essai' }), defaultCeilingHeight: 2.5,
  walls: [wall('a', 0, 0, 6, 0), wall('b', 6, 0, 6, 4), wall('c', 2.5, 0, 2.5, 4)],
  openings: [
    { id: 'p', wallId: 'a', type: 'door', offset: 1.2, width: 0.9, height: 2, flipSide: false, flipDirection: false },
    { id: 'f', wallId: 'a', type: 'window', offset: 4, width: 1.2, height: 1.2, flipSide: false, flipDirection: false }
  ]
};
const box = (x0: number, x1: number, bottom: number, top: number, y0 = 0, y1 = 1): Prism =>
  ({ polygon: [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }], bottom, top, role: 'wall' });

/** Arêtes de triangles qui n'ont pas de vis-à-vis, au-dessus du sol. */
function openEdges(prisms: Prism[]): string[] {
  const at = prismGeometry(prisms, readPalette(document.body, 'light'))!.attributes.position;
  const seen = new Map<string, number>();
  const name = (i: number) => [at.getX(i), at.getY(i), at.getZ(i)].map(v => (Math.round(v * 1e4) / 1e4 + 0).toFixed(4)).join(' ');
  for (let i = 0; i < at.count; i += 3) {
    for (const [s, t] of [[0, 1], [1, 2], [2, 0]]) {
      if (at.getY(i + s) < 1e-4 && at.getY(i + t) < 1e-4) continue;
      const key = [name(i + s), name(i + t)].sort().join(' | ');
      seen.set(key, (seen.get(key) ?? 0) + 1);
    }
  }
  return [...seen].filter(([, n]) => n % 2 === 1).map(([key]) => key);
}

describe('jonctions des volumes', () => {
  it('ne dessine pas la face commune de deux volumes qui se touchent', () => {
    const [low, high] = [box(0, 1, 0, 2), box(1, 2, 0, 3)];
    const seams = seamsOf([low, high]);
    expect(seams.bands(low, 1)).toEqual([]);
    expect(seams.bands(high, 3)).toEqual([{ from: 0, to: 1, low: 2, high: 3 }]);
    expect(seams.bands(low, 0)).toEqual([{ from: 0, to: 1, low: 0, high: 2 }]);
  });

  it('garde ce qui dépasse d’un contact partiel, et deux faces tournées du même côté', () => {
    const [wide, narrow] = [box(0, 1, 0, 2), box(1, 2, 0, 2, 0.25, 0.75)];
    const seams = seamsOf([wide, narrow]);
    expect(seams.bands(wide, 1).map(b => [b.from, b.to])).toEqual([[0, 0.25], [0.75, 1]]);
    expect(seams.stops(wide, 1)).toEqual([0.25, 0.75]);
    expect(seamsOf([box(0, 1, 0, 2), box(0, 1, 2, 3)]).bands(wide, 1)).toHaveLength(1);
  });

  it('ne dessine rien dans la matière d’un autre volume', () => {
    const [front, partition] = [box(0, 4, 0, 2, 0, 0.2), box(1, 1.1, 0, 2, 0.1, 3)];
    const seams = seamsOf([front, partition]);
    expect(seams.bands(front, 2).map(b => [b.from, b.to].map(v => +v.toFixed(4)))).toEqual([[0, 0.725], [0.75, 1]]);
    expect(seams.bands(partition, 0)).toEqual([]);
  });

  it('laisse des murs percés et joints sans aucun jour, ni sur le dessus ni sur les faces', () => {
    const model = buildSceneModel(plan, null, { cutWalls: false });
    // La cloison entre dans la façade jusqu'à son axe : là, son dessus double seulement celui de la façade.
    const doubled = (key: string) => key.split(' | ').every(end => { const [x, , y] = end.split(' ').map(Number); return Math.abs(x - 2.5) < 0.101 && y > -0.001 && y < 0.101; });
    expect(openEdges(model.walls.flatMap(w => w.prisms)).filter(key => !doubled(key))).toEqual([]);
  });

  it('ne met aucune face dressée sous le dessus, au droit d’une ouverture', () => {
    const prisms = buildSceneModel(plan, null, { cutWalls: false }).walls.flatMap(w => w.prisms);
    const seams = seamsOf(prisms);
    const inner = prisms.flatMap(p => p.polygon.flatMap((a, i) => {
      const b = p.polygon[(i + 1) % p.polygon.length];
      return Math.abs(a.x - b.x) < 1e-6 && [0.75, 1.65, 3.4, 4.6].some(x => Math.abs(a.x - x) < 1e-6) ? seams.bands(p, i).map(s => s.high) : [];
    }));
    expect(inner.length).toBeGreaterThan(0);
    expect(Math.max(...inner)).toBeLessThan(2.2);
  });
});
