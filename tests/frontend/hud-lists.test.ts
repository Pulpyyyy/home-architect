import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import '../../src/home-architect-panel';
import type { HomeArchitectProject, Wall } from '../../src/core/types';

const wall: Wall = { id: 'w', start: { x: 0, y: 0 }, end: { x: 8, y: 0 }, thickness: 0.2, type: 'exterior' };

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

/** La liste se règle sur String(valeur) : chaque choix doit s'écrire de la même façon. */
const plainNumbers = (list: HTMLSelectElement) => [...list.options].map(o => o.value).filter(v => v !== 'default' && v !== String(parseFloat(v)));

const listWith = (el: Panel, height: number) =>
  [...el.shadowRoot!.querySelectorAll('select')].find(s => [...s.options].some(o => o.text.includes('m (') && parseFloat(o.value) === height))!;

describe('listes de hauteur de la barre', () => {
  it('hauteur de mur : chaque choix se relit, la hauteur choisie reste affichée', async () => {
    const el = await openStudio({ walls: [{ ...wall, height: 0.5 }] });
    await select(el, { wallIds: ['w'] });
    const list = listWith(el, 0.5);
    expect(plainNumbers(list)).toEqual([]);
    expect(list.value).toBe('0.5');
  });

  it('hauteur d’une entité : chaque choix se relit', async () => {
    const el = await openStudio({ bindings: [{ id: 'b', entityId: 'light.a', position: { x: 1, y: 1 }, elevation: 0.9 }] });
    await select(el, { bindingIds: ['b'] });
    const list = listWith(el, 0.9);
    expect(plainNumbers(list)).toEqual([]);
    expect(list.value).toBe('0.9');
  });
});
