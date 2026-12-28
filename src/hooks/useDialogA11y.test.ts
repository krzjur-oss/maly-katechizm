import { describe, expect, it, vi } from 'vitest';
import {
  getFocusableElements,
  handleDialogKeyDown,
  restoreOpenerFocus,
} from './useDialogA11y';

function createFakeElement(opts: {
  visible?: boolean;
  insideAriaHidden?: boolean;
}): HTMLElement {
  const focus = vi.fn();
  return {
    focus,
    getClientRects: () => (opts.visible === false ? [] : [{}]),
    closest: (selector: string) =>
      selector === '[aria-hidden="true"]' && opts.insideAriaHidden ? {} : null,
  } as unknown as HTMLElement;
}

function createFakeContainer(elements: HTMLElement[]): HTMLElement {
  return {
    querySelectorAll: () => elements,
    contains: (target: Element | null) => elements.includes(target as HTMLElement),
  } as unknown as HTMLElement;
}

function createKeyEvent(key: string, shiftKey = false) {
  return {
    key,
    shiftKey,
    preventDefault: vi.fn(),
    stopPropagation: vi.fn(),
  };
}

describe('useDialogA11y (pomocniki fokusu i klawiatury)', () => {
  it('wyklucza elementy ukryte przez przodka aria-hidden="true" i niewidoczne', () => {
    const visibleBtn = createFakeElement({ visible: true, insideAriaHidden: false });
    const hiddenAncestorBtn = createFakeElement({ visible: true, insideAriaHidden: true });
    const zeroRectBtn = createFakeElement({ visible: false, insideAriaHidden: false });

    const container = createFakeContainer([visibleBtn, hiddenAncestorBtn, zeroRectBtn]);
    expect(getFocusableElements(container)).toEqual([visibleBtn]);
  });

  it('zamyka okno dialogowe klawiszem Escape', () => {
    const onClose = vi.fn();
    const e = createKeyEvent('Escape');
    handleDialogKeyDown(e, null, null, onClose);
    expect(e.preventDefault).toHaveBeenCalledTimes(1);
    expect(e.stopPropagation).toHaveBeenCalledTimes(1);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('utrzymuje pułapkę fokusu dla Tab i Shift+Tab', () => {
    const first = createFakeElement({});
    const last = createFakeElement({});
    const container = createFakeContainer([first, last]);
    const onClose = vi.fn();

    // Tab na ostatnim -> wraca na pierwszy
    const tabLast = createKeyEvent('Tab', false);
    handleDialogKeyDown(tabLast, container, last, onClose);
    expect(tabLast.preventDefault).toHaveBeenCalledTimes(1);
    expect(first.focus).toHaveBeenCalledTimes(1);

    // Shift+Tab na pierwszym -> skacze na ostatni
    const shiftTabFirst = createKeyEvent('Tab', true);
    handleDialogKeyDown(shiftTabFirst, container, first, onClose);
    expect(shiftTabFirst.preventDefault).toHaveBeenCalledTimes(1);
    expect(last.focus).toHaveBeenCalledTimes(1);

    // Brak elementów fokusowalnych -> blokuje Tab
    const emptyContainer = createFakeContainer([]);
    const tabEmpty = createKeyEvent('Tab', false);
    handleDialogKeyDown(tabEmpty, emptyContainer, null, onClose);
    expect(tabEmpty.preventDefault).toHaveBeenCalledTimes(1);
  });

  it('przywraca fokus na przycisk otwierający tylko gdy nadal jest w DOM', () => {
    const connectedBtn = { isConnected: true, focus: vi.fn() } as unknown as HTMLElement;
    restoreOpenerFocus(connectedBtn);
    expect(connectedBtn.focus).toHaveBeenCalledTimes(1);

    const detachedBtn = { isConnected: false, focus: vi.fn() } as unknown as HTMLElement;
    restoreOpenerFocus(detachedBtn);
    expect(detachedBtn.focus).not.toHaveBeenCalled();

    restoreOpenerFocus(null);
  });
});
