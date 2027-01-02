import type { Point } from '../core/types';
import type { Prism } from './scene-builder';

/**
 * Jonctions des prismes (module pur). Là où deux volumes pleins se touchent, leur face commune est dans la matière : la dessiner
 * ferait un pointillé sur le dessus et sur les faces. Et chaque sommet posé sur l'arête d'un voisin devient aussi un sommet de ce
 * voisin : sans cela, un jour d'un pixel apparaît par endroits entre les deux. Un mur qui entre dans un autre jusqu'à son axe :
 * ce qui est dans la matière de l'autre n'est pas dessiné non plus.
 */

/** Partie rectangulaire d'un côté : de `from` à `to` (0 à 1 le long de l'arête), entre les hauteurs `low` et `high`. */
export interface SideBand { from: number; to: number; low: number; high: number }

export interface Seams {
  /** Parties visibles d'un côté, coupées à chaque sommet d'un voisin. */
  bands(prism: Prism, side: number): SideBand[];
  /** Places (0 à 1, bouts exclus) des sommets à ajouter sur l'arête d'un contour. */
  stops(prism: Prism, side: number): number[];
  /** Hauteurs des sommets qui se trouvent à cet endroit du plan. */
  heights(at: Point): readonly number[];
}

/** Au centième de millimètre : deux volumes qui se touchent ont exactement les mêmes sommets. */
export const weld = (v: number): number => Math.round(v * 1e5) / 1e5;

/** Écart (m) sous lequel deux faces sont dans le même plan. */
const EPS = 2e-5;
const ANGLE_STEP = 1e-3;
const OFFSET_STEP = 1e-3;

interface Edge {
  prism: Prism;
  a: Point;
  b: Point;
  length: number;
  /** Direction, la matière du même côté pour tous les contours. */
  u: Point;
}

/** Point d'une arête de contour, à la part `t` de sa longueur. */
export function alongSide(p: Prism, i: number, t: number): Point {
  const a = p.polygon[i];
  const b = p.polygon[(i + 1) % p.polygon.length];
  return t === 0 ? a : t === 1 ? b : { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
}

/** Le côté entier, sans rien de caché. */
function wholeSide(p: Prism): SideBand {
  return { from: 0, to: 1, low: p.bottom, high: p.top };
}

function edgeOf(p: Prism, i: number, turn: 1 | -1): Edge | null {
  const a = p.polygon[i];
  const b = p.polygon[(i + 1) % p.polygon.length];
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  if (length < 1e-6) return null;
  return { prism: p, a, b, length, u: { x: (turn * (b.x - a.x)) / length, y: (turn * (b.y - a.y)) / length } };
}

function turnOf(poly: readonly Point[]): 1 | -1 {
  const area = poly.reduce((sum, a, i) => {
    const b = poly[(i + 1) % poly.length];
    return sum + a.x * b.y - b.x * a.y;
  }, 0);
  return area < 0 ? -1 : 1;
}

/** Rang de la droite qui porte une arête : angle (sans sens) et distance à l'origine. */
function lineOf({ a, u }: Edge): [number, number] {
  let angle = Math.atan2(u.y, u.x);
  if (angle < 0) angle += Math.PI;
  if (angle > Math.PI - ANGLE_STEP / 2) angle -= Math.PI;
  const k = Math.round(angle / ANGLE_STEP);
  const [x, y] = [Math.cos(k * ANGLE_STEP), Math.sin(k * ANGLE_STEP)];
  return [k, Math.round((a.y * x - a.x * y) / OFFSET_STEP)];
}

/** Un volume à contour convexe : ses demi-plans et son emprise. */
interface Solid { prism: Prism; planes: Array<{ x: number; y: number; d: number }>; box: [number, number, number, number] }

function solidOf(prism: Prism, turn: 1 | -1): Solid | null {
  const poly = prism.polygon;
  const planes = poly.flatMap((a, i) => {
    const b = poly[(i + 1) % poly.length];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    if (length < 1e-6) return [];
    const [x, y] = [(-turn * (b.y - a.y)) / length, (turn * (b.x - a.x)) / length];
    return [{ x, y, d: a.x * x + a.y * y }];
  });
  if (poly.some(p => planes.some(h => p.x * h.x + p.y * h.y - h.d < -EPS))) return null;
  const [xs, ys] = [poly.map(p => p.x), poly.map(p => p.y)];
  return { prism, planes, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
}

/** Part d'un segment à l'intérieur d'un volume, vu de dessus (0 à 1) ; null s'il ne fait que le longer. */
function insideOf(solid: Solid, a: Point, b: Point): [number, number] | null {
  const [x0, y0, x1, y1] = solid.box;
  if (Math.max(a.x, b.x) <= x0 || Math.min(a.x, b.x) >= x1 || Math.max(a.y, b.y) <= y0 || Math.min(a.y, b.y) >= y1) return null;
  let [from, to] = [0, 1];
  for (const { x, y, d } of solid.planes) {
    const [da, db] = [a.x * x + a.y * y - d, b.x * x + b.y * y - d];
    if (da <= EPS && db <= EPS) return null;
    if (da < 0) from = Math.max(from, da / (da - db));
    if (db < 0) to = Math.min(to, da / (da - db));
  }
  return to > from ? [from, to] : null;
}

/** Jonctions entre les volumes de `prisms`. */
export function seamsOf(prisms: readonly Prism[]): Seams {
  const byAngle = new Map<number, Edge[]>();
  const turns = new Map<Prism, 1 | -1>();
  for (const p of prisms) {
    const turn = turnOf(p.polygon);
    turns.set(p, turn);
    p.polygon.forEach((_, i) => {
      const edge = edgeOf(p, i, turn);
      if (!edge) return;
      const [angle] = lineOf(edge);
      const list = byAngle.get(angle);
      if (list) list.push(edge);
      else byAngle.set(angle, [edge]);
    });
  }
  const solids = prisms.map(p => solidOf(p, turns.get(p)!)).filter(s => s !== null);
  const offsets = new Map<number, Map<number, Edge[]>>();
  /** Arêtes d'un rang d'angle, rangées par distance le long de la normale de `edge`. */
  const near = (edge: Edge): Edge[] => {
    const [angle, offset] = lineOf(edge);
    let table = offsets.get(angle);
    if (!table) {
      table = new Map();
      const [x, y] = [Math.cos(angle * ANGLE_STEP), Math.sin(angle * ANGLE_STEP)];
      for (const other of [-1, 0, 1].flatMap(d => byAngle.get(angle + d) ?? [])) {
        // Les deux bouts : une arête un peu tournée peut changer de rang d'un bout à l'autre.
        const ranks = new Set([other.a, other.b].map(p => Math.round((p.y * x - p.x * y) / OFFSET_STEP)));
        for (const rank of ranks) {
          const list = table.get(rank);
          if (list) list.push(other);
          else table.set(rank, [other]);
        }
      }
      offsets.set(angle, table);
    }
    return [...new Set([-1, 0, 1].flatMap(d => table.get(offset + d) ?? []))];
  };

  /** Volumes dont l'emprise touche celle d'un prisme : seuls ceux-là peuvent en cacher une partie. */
  const around = (prism: Prism): Solid[] => {
    const [xs, ys] = [prism.polygon.map(p => p.x), prism.polygon.map(p => p.y)];
    const [x0, y0, x1, y1] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    return solids.filter(({ prism: other, box }) => other !== prism && box[0] < x1 && box[2] > x0 && box[1] < y1 && box[3] > y0);
  };

  const sideOf = (prism: Prism, side: number, neighbours: readonly Solid[]): { bands: SideBand[]; stops: number[] } => {
    const turn = turns.get(prism);
    const edge = turn === undefined ? null : edgeOf(prism, side, turn);
    if (!edge) return { bands: [], stops: [] };
    const d = { x: (edge.b.x - edge.a.x) / edge.length, y: (edge.b.y - edge.a.y) / edge.length };
    const off = (p: Point) => Math.abs((p.x - edge.a.x) * d.y - (p.y - edge.a.y) * d.x);
    const at = (p: Point) => ((p.x - edge.a.x) * d.x + (p.y - edge.a.y) * d.y) / edge.length;
    const inPlane = near(edge).filter(o => o.prism !== prism && off(o.a) < EPS && off(o.b) < EPS).map(o => ({ o, ta: at(o.a), tb: at(o.b) }));
    // En contact : la matière de l'autre côté, et une longueur commune.
    const hits = inPlane.filter(({ o, ta, tb }) => o.u.x * edge.u.x + o.u.y * edge.u.y < 0
      && Math.min(1, Math.max(ta, tb)) - Math.max(0, Math.min(ta, tb)) > EPS / edge.length);
    const buried = neighbours.flatMap(solid => {
      const part = insideOf(solid, edge.a, edge.b);
      return part && part[1] - part[0] > EPS / edge.length ? [{ solid, part }] : [];
    });
    const inside = [...inPlane.flatMap(h => [h.ta, h.tb]), ...buried.flatMap(h => h.part)]
      .filter(v => v > EPS / edge.length && v < 1 - EPS / edge.length).sort((x, y) => x - y)
      .filter((v, k, list) => k === 0 || v - list[k - 1] > EPS / edge.length);
    const stops = [0, ...inside, 1];
    const out: SideBand[] = [];
    for (let k = 0; k + 1 < stops.length; k++) {
      const [from, to] = [stops[k], stops[k + 1]];
      let bands: SideBand[] = [{ from, to, low: prism.bottom, high: prism.top }];
      for (const { o, ta, tb } of hits) {
        const middle = (from + to) / 2;
        if (middle < Math.min(ta, tb) || middle > Math.max(ta, tb)) continue;
        bands = bands.flatMap(b => without(b, o.prism.bottom, o.prism.top));
      }
      for (const { solid, part } of buried) {
        const middle = (from + to) / 2;
        if (middle < part[0] || middle > part[1]) continue;
        bands = bands.flatMap(b => without(b, solid.prism.bottom, solid.prism.top));
      }
      out.push(...bands);
    }
    return { bands: out, stops: inside };
  };

  const sides = new Map(prisms.map(p => {
    const neighbours = around(p);
    return [p, p.polygon.map((_, i) => sideOf(p, i, neighbours))];
  }));
  const columns = new Map<string, Set<number>>();
  const columnOf = (p: Point) => `${weld(p.x)},${weld(p.y)}`;
  for (const [p, list] of sides) {
    list.forEach(({ bands }, i) => bands.forEach(({ from, to, low, high }) => [from, to].forEach(t => {
      const key = columnOf(alongSide(p, i, t));
      const heights = columns.get(key) ?? new Set();
      columns.set(key, heights.add(weld(low)).add(weld(high)));
    })));
  }
  const sorted = new Map([...columns].map(([key, set]) => [key, [...set].sort((a, b) => a - b)]));
  return {
    bands: (prism, side) => sides.get(prism)?.[side]?.bands ?? [wholeSide(prism)],
    stops: (prism, side) => sides.get(prism)?.[side]?.stops ?? [],
    heights: p => sorted.get(columnOf(p)) ?? []
  };
}

/** Une bande moins les hauteurs de `low` à `high` : ce qui reste dessous et dessus. */
function without(b: SideBand, low: number, high: number): SideBand[] {
  if (low >= b.high - 1e-6 || high <= b.low + 1e-6) return [b];
  return [{ ...b, high: low }, { ...b, low: high }].filter(x => x.high - x.low > 1e-6);
}
