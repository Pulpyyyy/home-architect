import { describe, expect, it } from 'vitest';
import { FURNITURE_CATALOG } from '../../src/core/furniture-catalog';
import { furnitureShape } from '../../src/view3d/furniture3d';

describe('escalier droit', () => {
  it('même nombre de marches en 2D et en 3D, la plus haute au bout de la flèche', () => {
    const [width, length] = [0.9, 2.8];
    const { parts } = furnitureShape({ id: 's', type: 'straight_stairs', position: { x: 0, y: 0 }, rotation: 0, width, length } as never);
    const symbol = FURNITURE_CATALOG.find(t => t.type === 'straight_stairs')!.shapes(width, length) as unknown as Array<Record<string, number>>;
    // Un trait entre deux marches ; les trois derniers dessinent la flèche, qui part du bas de l'escalier.
    const lines = symbol.filter(s => s.y1 !== undefined);
    expect(parts).toHaveLength(lines.length - 3 + 1);
    const arrow = lines.at(-3)!;
    const highest = parts.reduce((a, b) => (b.z1 > a.z1 ? b : a));
    expect(Math.sign(arrow.y2 - arrow.y1)).toBe(Math.sign((highest.y0 + highest.y1) / 2));
  });
});
