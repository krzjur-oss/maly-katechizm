import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppErrorBoundary } from './AppErrorBoundary';

describe('AppErrorBoundary', () => {
  it('przechwytuje błąd przez getDerivedStateFromError', () => {
    const nextState = AppErrorBoundary.getDerivedStateFromError(new Error('Testowy błąd renderowania'));
    expect(nextState).toEqual({
      hasError: true,
      errorMessage: 'Testowy błąd renderowania',
    });
  });

  it('renderuje dzieci gdy nie ma błędu', () => {
    const html = renderToStaticMarkup(
      createElement(AppErrorBoundary, null, createElement('p', null, 'Treść aplikacji'))
    );
    expect(html).toContain('Treść aplikacji');
  });

  it('renderuje czytelny komunikat po polsku i przycisk odświeżenia w stanie błędu', () => {
    const instance = new AppErrorBoundary({ children: null });
    instance.state = { hasError: true, errorMessage: 'Awaria testowa' };
    const html = renderToStaticMarkup(instance.render());
    expect(html).toContain('Wystąpił nieoczekiwany błąd');
    expect(html).toContain('Odśwież stronę');
  });
});
