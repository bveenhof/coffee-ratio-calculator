import { render, h, describe, it, expect } from '@stencil/vitest';
import { userEvent } from 'vitest/browser';
import { methods } from './mock-data';

const getButton = (root: ShadowRoot, ariaLabel: string): HTMLButtonElement => {
  const component = Array.from(root.querySelectorAll('button-component')).find(
    candidate => candidate.shadowRoot?.querySelector('button')?.getAttribute('aria-label') === ariaLabel,
  );
  const button = component?.shadowRoot?.querySelector<HTMLButtonElement>('button');

  if (!button) {
    throw new Error(`Button "${ariaLabel}" was not found`);
  }

  return button;
};

describe('coffee-calculator', () => {
  it('The coffee calculator component loads and renders correctly', async () => {
    const { root } = await render(<coffee-calculator />);

    expect(root.tagName.toLowerCase()).toBe('coffee-calculator');
    expect(root.shadowRoot?.querySelector('h2')?.textContent).toContain('Koffie-waterverhouding');
  });

  it('renders the modal custom element and its content', async () => {
    const { root } = await render(<coffee-calculator />);
    const modal = root.shadowRoot?.querySelector('modal-component');

    expect(modal).not.toBeNull();
    await modal!.componentOnReady();
    expect(modal!.shadowRoot?.querySelector('dialog slot')).not.toBeNull();
    expect(modal!.querySelector('brew-suggestions')).not.toBeNull();
  });

  it.each([
    ['Te zwak', 'weak'],
    ['Acidisch', 'acidic'],
    ['Bitter', 'bitter'],
  ])('passes the "%s" feedback to the suggestions', async (label, feedback) => {
    const { root } = await render(<coffee-calculator />);
    const suggestions = root.shadowRoot!.querySelector('brew-suggestions')!;

    await userEvent.click(getButton(root.shadowRoot!, label));
    await expect.poll(() => suggestions.cupFeedback).toBe(feedback);
  });

  it('closes the feedback modal using its button or Escape', async () => {
    const { root } = await render(<coffee-calculator />);
    const feedbackButton = getButton(root.shadowRoot!, 'Te zwak');
    const modal = root.shadowRoot!.querySelector('modal-component')!;
    await modal.componentOnReady();
    const dialog = modal.shadowRoot!.querySelector('dialog')!;
    const closeButton = dialog.querySelector('button-component')?.shadowRoot?.querySelector('button')!;

    await userEvent.click(feedbackButton);
    await expect.poll(() => dialog.open).toBe(true);
    await userEvent.click(closeButton);
    await expect.poll(() => dialog.open).toBe(false);
    await expect.poll(() => modal.open).toBe(false);

    await userEvent.click(feedbackButton);
    await expect.poll(() => dialog.open).toBe(true);
    await userEvent.keyboard('{Escape}');
    await expect.poll(() => dialog.open).toBe(false);
    await expect.poll(() => modal.open).toBe(false);
  });

  it('shows cup button focus for keyboard but not mouse interaction', async () => {
    const { root, waitForChanges } = await render(<coffee-calculator />);
    const shadow = root.shadowRoot!;
    const increase = getButton(shadow, 'Meer kopjes');

    await userEvent.keyboard('{Tab}{Tab}');
    const increaseShadow = increase.getRootNode() as ShadowRoot;
    expect(shadow.activeElement).toBe(increaseShadow.host);
    expect(increaseShadow.activeElement).toBe(increase);
    expect(increase.matches(':focus-visible')).toBe(true);
    expect(getComputedStyle(increase).outlineWidth).toBe('3px');

    await userEvent.click(shadow.querySelector('h2')!);
    await userEvent.click(increase);
    await waitForChanges();
    expect(shadow.activeElement).toBe(increaseShadow.host);
    expect(increaseShadow.activeElement).toBe(increase);
    expect(increase.matches(':focus-visible')).toBe(false);
    expect(getComputedStyle(increase).outlineStyle).toBe('none');
  });

  it('renders the default filter recipe with controls', async () => {
    const { root } = await render(<coffee-calculator methods={methods} />);
    const shadow = root.shadowRoot!;
    const value = shadow.querySelector('#coffee-calculator__cups-value')!;

    expect(shadow.querySelector('fieldset legend')?.textContent).toContain('bereidingswijze');
    expect(shadow.querySelectorAll('input[name="brew-method"]')).toHaveLength(4);
    expect(shadow.querySelectorAll('input[name="coffee-strength"]')).toHaveLength(3);
    expect(shadow.querySelector<HTMLInputElement>('input[value="filter"]')?.checked).toBe(true);
    expect(shadow.querySelector<HTMLInputElement>('input[name="coffee-strength"][value="normal"]')?.checked).toBe(true);
    expect(shadow.querySelector('#cups-label')?.textContent).toContain('Aantal kopjes');
    expect(value.textContent).toBe('1 kopje');
  });

  it('supports keyboard selection and quantity adjustment', async () => {
    const { root, waitForChanges } = await render(<coffee-calculator methods={methods} />);
    const shadow = root.shadowRoot!;
    const filter = shadow.querySelector<HTMLInputElement>('input[value="filter"]')!;
    const aeropress = shadow.querySelector<HTMLInputElement>('input[value="aeropress"]')!;
    const value = shadow.querySelector('#coffee-calculator__cups-value')!;
    const inc = getButton(shadow, 'Meer kopjes');

    filter.focus();
    await userEvent.keyboard('{ArrowRight}');
    await waitForChanges();
    expect(aeropress.checked).toBe(true);
    expect(shadow.querySelector('.coffee-calculator__results')?.textContent).toContain('230 ml');

    inc.focus();
    await userEvent.keyboard('{Enter}');
    await waitForChanges();
    expect(value.textContent).toBe('2 kopjes');
    expect(shadow.querySelector('.coffee-calculator__results')?.textContent).toContain('460 ml');
  });
});
