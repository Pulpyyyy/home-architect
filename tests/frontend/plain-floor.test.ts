import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import '../../src/home-architect-panel';
import { normalizeProject } from '../../src/core/project-model';
import type { HomeArchitectProject, Room } from '../../src/core/types';
import { detectFloorTexture } from '../../src/view3d/textures';

const room = (texture?: string) => ({ id: 'r', name: 'Salon', areaM2: 12, polygon: [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 3 }, { x: 0, y: 3 }], ...(texture ? { texture } : {}) }) as Room;

type Panel = HTMLElement & Record<string, any>;

async function openStudio(changes: Partial<HomeArchitectProject>): Promise<Panel> {
  const el = document.createElement('home-architect-panel') as unknown as Panel;
  Object.defineProperty(el.persistence, 'ready', { value: true, configurable: true });
  el.hass = { user: { is_admin: true }, states: {}, language: 'fr', locale: { language: 'fr' } };
  el.persistence.ws.commit({ ...el.project, ...changes });
  document.body.append(el);
  await el.updateComplete;
  return el;
}

async function select(el: Panel, selection: object): Promise<void> {
  el.selectedElements = { ...el.selectedElements, ...selection };
  await el.updateComplete;
}

beforeEach(() => localStorage.clear());
afterEach(() => document.body.replaceChildren());

describe('sol en couleur unie', () => {
  it('« couleur unie » choisie : gardée dans le plan, aucun motif en 3D', () => {
    expect(normalizeProject({ rooms: [room('none')] }).rooms[0].texture).toBe('none');
    expect(detectFloorTexture(room('none'))).toBe('none');
  });

  it('rien de choisi : le motif vient toujours du nom de la pièce', () => {
    expect(normalizeProject({ rooms: [room()] }).rooms[0].texture).toBeUndefined();
    expect(detectFloorTexture(room())).toBe('parquet');
  });

  it('la liste distingue « Automatique » et « couleur unie »', async () => {
    const el = await openStudio({ rooms: [room()] });
    await select(el, { roomIds: ['r'] });
    const list = [...el.shadowRoot!.querySelectorAll('select')].find(s => [...s.options].some(o => o.value === 'none'))!;
    expect(list.value).toBe('');
    list.value = 'none';
    list.dispatchEvent(new Event('change'));
    expect(el.project.rooms[0].texture).toBe('none');
    list.value = '';
    list.dispatchEvent(new Event('change'));
    expect(el.project.rooms[0].texture).toBeUndefined();
  });

  it('« toutes les pièces » : vaut aussi pour « couleur unie » et « Automatique »', async () => {
    const el = await openStudio({ rooms: [room('tile'), { ...room('parquet'), id: 's', name: 'Chambre' }] });
    const save = (texture?: string) => el.handleSaveRoom(new CustomEvent('save', {
      detail: { roomId: 'r', name: 'Salon', height: 2.5, inheritHeight: true, color: '#ffffff', texture, applyToAllRooms: true, area_id: null }
    }));
    save('none');
    expect(el.project.rooms.map((r: Room) => r.texture)).toEqual(['none', 'none']);
    save();
    expect(el.project.rooms.map((r: Room) => r.texture)).toEqual([undefined, undefined]);
  });
});
