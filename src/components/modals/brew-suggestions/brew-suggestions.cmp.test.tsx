import { render, h, describe, it, expect } from '@stencil/vitest';

describe('brew-suggestions', () => {
  it.each([
    ['weak', 'slap / waterig', 'Probeer iets minder water te gebruiken'],
    ['acidic', 'zuur', 'Probeer iets heter water'],
    ['bitter', 'bitter', 'Maal iets grover'],
  ] as const)('renders the label and advice for %s coffee', async (feedback, label, advice) => {
    const { root } = await render(<brew-suggestions cupFeedback={feedback} />);
    const shadow = root.shadowRoot!;

    expect(shadow.querySelector('strong')?.textContent).toBe(label);
    expect(shadow.querySelectorAll('ul')).toHaveLength(1);
    expect(shadow.querySelector('ul')?.textContent).toContain(advice);
  });

  it('only renders the advice for the given feedback', async () => {
    const { root } = await render(<brew-suggestions cupFeedback="bitter" />);

    expect(root.shadowRoot!.querySelector('ul')?.textContent).not.toContain('Gebruik iets meer koffie');
  });

  it('renders a fallback message without feedback', async () => {
    const { root } = await render(<brew-suggestions />);
    const shadow = root.shadowRoot!;

    expect(shadow.querySelector('ul')).toBeNull();
    expect(shadow.querySelector('strong')?.textContent).toBe('fout: geen status');
    expect(shadow.textContent).toContain('Er is geen feedback beschikbaar');
  });
});
