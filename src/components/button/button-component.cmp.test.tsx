import { render, h, describe, it, expect, vi } from '@stencil/vitest';
import { userEvent } from 'vitest/browser';

describe('button-component', () => {
  it('renders the provided label, text, type, and round style', async () => {
    const { root } = await render(
      <button-component ariaLabel="Save changes" text="Save" type="submit" isRound />,
    );
    const button = root.shadowRoot!.querySelector<HTMLButtonElement>('button')!;

    expect(button.getAttribute('aria-label')).toBe('Save changes');
    expect(button.textContent).toBe('Save');
    expect(button.type).toBe('submit');
    expect(button.classList.contains('button--round')).toBe(true);
  });

  it('uses its text as the accessible name when no aria label is provided', async () => {
    const { root } = await render(<button-component text="Save" />);
    const button = root.shadowRoot!.querySelector<HTMLButtonElement>('button')!;

    expect(button.hasAttribute('aria-label')).toBe(false);
    expect(button.textContent).toBe('Save');
  });

  it('defaults to a regular button and disables interaction when disabled', async () => {
    const { root } = await render(<button-component text="Save" disabled />);
    const button = root.shadowRoot!.querySelector<HTMLButtonElement>('button')!;

    expect(button.type).toBe('button');
    expect(button.disabled).toBe(true);
  });

  it('invokes the provided click handler', async () => {
    const onButtonClick = vi.fn();
    const { root } = await render(<button-component ariaLabel="Save" text="Save" onButtonClick={onButtonClick} />);
    const button = root.shadowRoot!.querySelector<HTMLButtonElement>('button')!;

    await userEvent.click(button);

    expect(onButtonClick).toHaveBeenCalledOnce();
  });
});
