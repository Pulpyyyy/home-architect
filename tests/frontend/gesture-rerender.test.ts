import { html, render } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../src/components/canvas-view';
import type { HomeArchitectCanvas } from '../../src/components/canvas-view';
import { normalizeProject } from '../../src/core/project-model';
import type { HomeArchitectProject } from '../../src/core/types';

const plan = (offset = 2): HomeArchitectProject => normalizeProject({
  id: 'p', name: 'P', pixelsPerMeter: 50,
  grid: { size: 0.5, subdivisions: 2, snapToGrid: false, snapToAngles: false, snapToElements: false },
  walls: [{ id: 'w', type: 'exterior', start: { x: 0, y: 0 }, end: { x: 8, y: 0 }, thickness: 0.2 }],
  openings: [{ id: 'o', type: 'window', wallId: 'w', offset, width: 1, height: 1 }]
});

/** Panneau réduit : comme le vrai, il redonne son plan à chaque dessin. */
async function openPanel() {
  const panel = document.createElement('div');
  document.body.append(panel);
  const changed = vi.fn();
  const draw = (project: HomeArchitectProject) => render(html`
    <home-architect-canvas .project=${project} .activeTool=${'select'} .animations=${false}
      @project-changed=${(e: CustomEvent<{ project: HomeArchitectProject }>) => changed(e.detail.project)}></home-architect-canvas>`, panel);
  const base = plan();
  draw(base);
  const el = panel.querySelector('home-architect-canvas') as HomeArchitectCanvas;
  await el.updateComplete;
  (el as unknown as { handleResize(size: object): void }).handleResize({ width: 800, height: 600 });
  await el.updateComplete;
  const pointer = async (type: string, clientX: number) => {
    const target = type === 'pointerdown' ? el.shadowRoot!.querySelector('.opening-element')! : el.shadowRoot!.querySelector('.canvas-container')!;
    target.dispatchEvent(new PointerEvent(type, {
      bubbles: true, composed: true, cancelable: true, isPrimary: true, pointerId: 1, pointerType: 'mouse',
      button: type === 'pointermove' ? -1 : 0, buttons: type === 'pointerup' ? 0 : 1, clientX, clientY: 300
    }));
    await el.updateComplete;
  };
  const redraw = async (project: HomeArchitectProject) => { draw(project); await el.updateComplete; };
  return { base, changed, pointer, redraw, offset: () => el.project.openings[0].offset };
}

afterEach(() => { document.body.replaceChildren(); });

describe('panneau redessiné pendant un glissement', () => {
  it('le même plan redonné : le geste continue jusqu’au bout, une seule modification', async () => {
    const { base, changed, pointer, redraw, offset } = await openPanel();
    await pointer('pointerdown', 200);
    await pointer('pointermove', 230);
    const during = offset();
    expect(during).toBeGreaterThan(2);
    await redraw(base);
    expect(offset()).toBe(during);
    await pointer('pointermove', 260);
    expect(offset()).toBeGreaterThan(during);
    await redraw(base);
    await redraw(base);
    const last = offset();
    await pointer('pointerup', 260);
    expect(changed).toHaveBeenCalledOnce();
    expect(changed.mock.calls[0][0].openings[0].offset).toBe(last);
    expect(base.openings[0].offset).toBe(2);
  });

  it('redonné avant le premier mouvement : rien ne change', async () => {
    const { base, changed, pointer, redraw, offset } = await openPanel();
    await pointer('pointerdown', 200);
    await redraw(base);
    await pointer('pointermove', 240);
    expect(offset()).toBeGreaterThan(2);
    await pointer('pointerup', 240);
    expect(changed).toHaveBeenCalledOnce();
  });

  it('un autre état du plan arrive : le geste est toujours abandonné, sans rien écrire', async () => {
    const { changed, pointer, redraw, offset } = await openPanel();
    await pointer('pointerdown', 200);
    await pointer('pointermove', 240);
    await redraw({ ...plan(5), revision: 2 });
    expect(offset()).toBe(5);
    await pointer('pointermove', 260);
    await pointer('pointerup', 260);
    expect(offset()).toBe(5);
    expect(changed).not.toHaveBeenCalled();
  });

  it('geste annulé, puis plan redonné : l’ancien essai ne revient pas', async () => {
    const { base, changed, pointer, redraw, offset } = await openPanel();
    await pointer('pointerdown', 200);
    await pointer('pointermove', 240);
    await pointer('pointercancel', 240);
    expect(offset()).toBe(2);
    await redraw(base);
    await pointer('pointerdown', 200);
    await redraw(base);
    expect(offset()).toBe(2);
    await pointer('pointerup', 200);
    expect(changed).not.toHaveBeenCalled();
  });
});
