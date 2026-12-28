import { describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const mockUpdateSW = vi.fn(async () => {});
vi.mock('virtual:pwa-register', () => ({
  registerSW: vi.fn(() => mockUpdateSW),
}));

import { SWUpdateBanner } from './SWUpdateBanner';

describe('SWUpdateBanner', () => {
  it('nie wyświetla komunikatu przed pojawieniem się nowej wersji (brak automatycznego odświeżania)', () => {
    const html = renderToStaticMarkup(createElement(SWUpdateBanner));
    expect(html).toBe('');
    expect(mockUpdateSW).not.toHaveBeenCalled();
  });
});
