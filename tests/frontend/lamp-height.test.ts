import { describe, expect, it } from 'vitest';
import { createEmptyProject } from '../../src/core/project-model';
import { lightSources } from '../../src/view3d/scene-builder';

const heightOf = (elevation?: number) => {
  const project = { ...createEmptyProject({ name: 'Essai' }), bindings: [{ id: 'b', entityId: 'light.a', position: { x: 1, y: 1 }, ...(elevation === undefined ? {} : { elevation }) }] };
  const hass = { states: { 'light.a': { entity_id: 'light.a', state: 'on', attributes: { brightness: 255 } } } };
  return lightSources(project, hass)[0].height;
};

describe('hauteur de la lumière d’une lampe', () => {
  it('la hauteur choisie est celle de la lumière', () => {
    expect(heightOf(0.9)).toBeCloseTo(0.9);
    expect(heightOf(0)).toBeCloseTo(0.05);
  });

  it('sans hauteur choisie : sous le plafond, comme avant', () => {
    expect(heightOf()).toBeGreaterThan(2);
  });
});
