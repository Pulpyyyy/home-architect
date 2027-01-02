import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import '../../src/home-architect-panel';
import '../../src/components/opening-modal';
import '../../src/components/orientation-modal';
import '../../src/components/radar-calibrate-modal';
import '../../src/components/room-modal';
import '../../src/components/save-load-modal';
import { cardinalLabel } from '../../src/canvas/coords';
import { nextRoomName } from '../../src/canvas/editing';
import { describeEntity } from '../../src/canvas/entity-display';
import type { HomeArchitectCanvas } from '../../src/components/canvas-view';
import { normalizeProject } from '../../src/core/project-model';
import type { ActiveTool, Room } from '../../src/core/types';
import { setLanguage } from '../../src/i18n';
import { sceneSummary } from '../../src/view3d/scene-builder';

const plan = () => normalizeProject({
  id: 'p', name: 'House', northAngle: 45,
  walls: [{ id: 'w', type: 'standard', start: { x: 0, y: 0 }, end: { x: 6, y: 0 }, thickness: 0.2 }],
  openings: [{ id: 'o', type: 'window', wallId: 'w', offset: 2, width: 1 }],
  rooms: [{ id: 'r', name: 'Kitchen', polygon: [{ x: 0, y: 0 }, { x: 4, y: 0 }, { x: 4, y: 3 }, { x: 0, y: 3 }] }],
  bindings: [{ id: 'b', entityId: 'light.a', position: { x: 1, y: 1 } }],
  furniture: [{ id: 'f', type: 'sofa_3p', position: { x: 2, y: 2 } }]
});

/** Lettres accentuées, guillemets français et mots courants de l'interface française. */
const FRENCH = /[éèêàùçôîûœ«»]|\b(?:le|la|les|des|du|une|mur|murs|pièce|vue|sol|hauteur|porte|fenêtre|cible|coin|coins|cliquez|cliquer|glisser|nord|sud|ouest|outil|volet|capteur|plafond|muret|altitude|parement|fermer|annuler|recentrer|zone matérielle)\b/i;
/** Clé affichée telle quelle : traduction absente. */
const RAW_KEY = /\b(?:canvas|view3d|ui|panel|geometry)\.[a-z_]+/;

/** Tous les textes montrés ou lus par un lecteur d'écran, composants imbriqués compris. */
function screenTexts(root: ParentNode): string[] {
  const texts: string[] = [];
  const visit = (node: Node): void => {
    if (node.nodeType === Node.TEXT_NODE) texts.push(node.textContent ?? '');
    if (node instanceof Element) {
      if (node.localName === 'style') return;
      for (const name of ['title', 'aria-label', 'placeholder', 'alt']) texts.push(node.getAttribute(name) ?? '');
      if (node.shadowRoot) node.shadowRoot.childNodes.forEach(visit);
    }
    node.childNodes.forEach(visit);
  };
  root.childNodes.forEach(visit);
  return texts.map(text => text.replace(/\s+/g, ' ').trim()).filter(text => text !== '');
}

function expectEnglish(root: ParentNode): void {
  const texts = screenTexts(root);
  expect(texts.length).toBeGreaterThan(3);
  expect(texts.filter(text => FRENCH.test(text) || RAW_KEY.test(text))).toEqual([]);
}

type Mounted<T> = T & Record<string, any>;

async function mount<T extends HTMLElement & { updateComplete: Promise<boolean> }>(tag: string, properties: object): Promise<Mounted<T>> {
  const el = document.createElement(tag) as unknown as Mounted<T>;
  Object.assign(el, properties);
  document.body.append(el);
  await el.updateComplete;
  return el;
}

const mountCanvas = (properties: object = {}) =>
  mount<HomeArchitectCanvas>('home-architect-canvas', { project: plan(), activeTool: 'select', animations: false, ...properties });

beforeEach(() => {
  localStorage.clear();
  setLanguage('en');
});

afterEach(() => {
  document.body.replaceChildren();
  setLanguage('fr');
});

describe('écran en anglais', () => {
  it.each<ActiveTool>(['select', 'wall', 'room', 'rect_room', 'door', 'window', 'calibrate', 'rescale'])(
    'canevas, outil %s : commandes, boussole et aide', async (activeTool) => {
      const el = await mountCanvas({ activeTool });
      expect(el.shadowRoot!.querySelector('.help-hud')).not.toBeNull();
      expectEnglish(el.shadowRoot!);
    }
  );

  it('canevas en 3D simplifiée et en lecture seule', async () => {
    const el = await mountCanvas({ readOnly: true });
    expectEnglish(el.shadowRoot!);
    el.is3DMode = true;
    await el.updateComplete;
    await new Promise(resolve => setTimeout(resolve, 0));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('.hud-preset-btn')).toHaveLength(6);
    expectEnglish(el.shadowRoot!);
  });

  it('changer de langue redessine le canevas', async () => {
    const el = await mountCanvas();
    const help = () => el.shadowRoot!.querySelector('.help-hud > span')!.textContent;
    expect(help()).toMatch(/^Selection mode/);
    setLanguage('fr');
    await el.updateComplete;
    expect(help()).toMatch(/^Mode Sélection/);
  });

  it.each([
    ['mur', { wallIds: ['w'] }], ['ouverture', { openingIds: ['o'] }], ['pièce', { roomIds: ['r'] }],
    ['meuble', { furnitureIds: ['f'] }], ['entité', { bindingIds: ['b'] }]
  ])('barre de sélection : %s', async (_name, selection) => {
    const el = document.createElement('home-architect-panel') as unknown as Mounted<HTMLElement & { updateComplete: Promise<boolean> }>;
    Object.defineProperty(el.persistence, 'ready', { value: true, configurable: true });
    el.hass = { user: { is_admin: true }, states: { 'light.a': { entity_id: 'light.a', state: 'on', attributes: {} } }, language: 'en', locale: { language: 'en' } };
    el.persistence.ws.commit({ ...el.project, ...plan(), id: el.project.id });
    document.body.append(el);
    await el.updateComplete;
    el.selectedElements = { ...el.selectedElements, ...selection };
    await el.updateComplete;
    expectEnglish(el.shadowRoot!.querySelector('.selection-hud')!);
  });

  it.each([
    ['pièce', 'home-architect-room-modal', { room: plan().rooms[0], hass: { states: {} } }],
    ['orientation', 'home-architect-orientation-modal', { northAngle: 45 }],
    ['ouverture', 'home-architect-opening-modal', { opening: { ...plan().openings[0], entityId: 'binary_sensor.a', coverEntityId: 'cover.a' }, hass: { states: {} } }],
    ['dupliquer', 'home-architect-save-load-modal', { mode: 'duplicate', project: plan(), hass: { states: {} } }]
  ])('fenêtre : %s', async (_name, tag, properties) => {
    const el = await mount<HTMLElement & { updateComplete: Promise<boolean> }>(tag, properties);
    expectEnglish(el.shadowRoot!);
  });

  it('calibrage du radar', async () => {
    const project = plan();
    const el = await mount<HTMLElement & { updateComplete: Promise<boolean> }>('home-architect-radar-modal', {
      binding: { ...project.bindings[0], entityId: 'binary_sensor.radar' }, room: project.rooms[0], hass: { states: {} }
    });
    expectEnglish(el.shadowRoot!);
    for (let corner = 0; corner < 5; corner++) el.recordCurrentCorner();
    await el.updateComplete;
    expectEnglish(el.shadowRoot!);
    el.finishWizardSteps();
    await el.updateComplete;
    expectEnglish(el.shadowRoot!);
  });

  it('textes calculés : point cardinal, nom de pièce, entité absente, description de la 3D', () => {
    expect([0, 45, 90, 135, 180, 225, 270, 315, 337, 338].map(cardinalLabel)).toEqual([
      'North', 'Northeast', 'East', 'Southeast', 'South', 'Southwest', 'West', 'Northwest', 'Northwest', 'North'
    ]);
    expect(nextRoomName([{ name: 'Room 2' } as Room])).toBe('Room 3');
    expect(describeEntity(plan().bindings[0], { states: {} }).stateText).toBe('Entity not found');
    expect(sceneSummary({ ...plan(), openings: [] }, true)).toBe(
      '3D view (read-only) of the plan "House": 1 room, 1 wall, 0 openings, 1 furniture item, 1 device'
    );
  });

  it('en français, les textes ne changent pas', () => {
    setLanguage('fr');
    expect([22, 23, 67, 68, 112, 113, 157, 158, 202, 203, 247, 248, 292, 293].map(cardinalLabel)).toEqual([
      'Nord', 'Nord-Est', 'Nord-Est', 'Est', 'Est', 'Sud-Est', 'Sud-Est', 'Sud', 'Sud', 'Sud-Ouest', 'Sud-Ouest', 'Ouest', 'Ouest', 'Nord-Ouest'
    ]);
    expect(nextRoomName([])).toBe('Pièce 1');
    expect(sceneSummary({ ...plan(), openings: [] }, false)).toBe(
      'Vue 3D du plan « House » : 1 pièce, 1 mur, 0 ouverture, 1 meuble, 1 équipement'
    );
  });
});
