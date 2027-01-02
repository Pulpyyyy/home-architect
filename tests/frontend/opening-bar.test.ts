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

const buttons = (el: Panel, group: string) => [...el.shadowRoot!.querySelectorAll(`${group} .hud-opt-btn`)];
const active = (el: Panel) => buttons(el, '[aria-labelledby="hud-window-label"]').map(b => b.classList.contains('active'));
const activeWidths = (el: Panel, label: string) => buttons(el, `[aria-labelledby="${label}"] + .hud-options-group`)
  .filter(b => b.classList.contains('active')).map(b => parseFloat(b.textContent.replace(',', '.')));
const opening = (id: string, offset: number, extra: object) => ({ id, wallId: 'w', type: 'window', offset, width: 1.4, ...extra }) as never;

describe('barre de la fenêtre', () => {
  it.each([
    ['un ouvrant', { width: 0.9, sashCount: 1 }, [true, false, false]],
    ['deux ouvrants', { sashCount: 2 }, [false, true, false]],
    ['baie vitrée', { type: 'french_window', width: 2, sashCount: 2 }, [false, false, true]]
  ])('%s : le format montré est celui de la fenêtre choisie', async (_name, extra, expected) => {
    const el = await openStudio({ walls: [wall], openings: [opening('a', 1, extra)] });
    await select(el, { openingIds: ['a'] });
    expect(active(el)).toEqual(expected);
  });

  it('deux fenêtres de formats différents : aucun format montré', async () => {
    const el = await openStudio({ walls: [wall], openings: [opening('a', 1, { width: 0.9, sashCount: 1 }), opening('b', 4, { sashCount: 2 })] });
    await select(el, { openingIds: ['a', 'b'] });
    expect(active(el)).toEqual([false, false, false]);
  });
});

describe('barre de la porte', () => {
  it.each([
    [false, true, 0], [false, false, 1], [true, false, 2], [true, true, 3]
  ])('sens montré : celui de la porte choisie (%s, %s)', async (flipSide, flipDirection, index) => {
    const el = await openStudio({ walls: [wall], openings: [opening('a', 1, { type: 'door', width: 0.73, flipSide, flipDirection })] });
    await select(el, { openingIds: ['a'] });
    expect(buttons(el, '[aria-labelledby="hud-door-label"]').map(b => b.classList.contains('active'))).toEqual([0, 1, 2, 3].map(i => i === index));
    expect(activeWidths(el, 'hud-door-label')).toEqual([73]); // « 73 cm »
  });

  it('porte de garage : largeur de la porte choisie', async () => {
    const el = await openStudio({ walls: [wall], openings: [opening('a', 1, { type: 'garage_door', width: 3 })] });
    await select(el, { openingIds: ['a'] });
    expect(activeWidths(el, 'hud-garage-label')).toEqual([3]);
  });
});
