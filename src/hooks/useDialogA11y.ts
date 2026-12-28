import { RefObject, useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Returns visible focusable elements inside `container`, excluding any element
 * that is itself inside an ancestor (or self) marked with `aria-hidden="true"`.
 */
export function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (el) => !el.closest('[aria-hidden="true"]') && el.getClientRects().length > 0
  );
}

export function handleDialogKeyDown(
  e: Pick<KeyboardEvent, 'key' | 'shiftKey' | 'preventDefault' | 'stopPropagation'>,
  container: HTMLElement | null,
  activeElement: Element | null,
  onClose: () => void
): void {
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    onClose();
    return;
  }

  if (e.key === 'Tab') {
    if (!container) return;

    const focusables = getFocusableElements(container);
    if (focusables.length === 0) {
      e.preventDefault();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey) {
      if (activeElement === first || !container.contains(activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else if (activeElement === last || !container.contains(activeElement)) {
      e.preventDefault();
      first.focus();
    }
  }
}

export function restoreOpenerFocus(opener: HTMLElement | null): void {
  if (opener && opener.isConnected) {
    opener.focus();
  }
}

/**
 * Accessible modal behavior:
 * - closes on Escape
 * - traps Tab / Shift+Tab focus inside the dialog
 * - restores focus to the element that opened the dialog on close
 */
export function useDialogA11y(
  isOpen: boolean,
  dialogRef: RefObject<HTMLElement | null>,
  onClose: () => void,
  initialFocusRef?: RefObject<HTMLElement | null>
) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const dialog = dialogRef.current;

    if (initialFocusRef?.current) {
      initialFocusRef.current.focus();
    } else if (dialog) {
      const focusables = getFocusableElements(dialog);
      if (focusables.length > 0) {
        focusables[0].focus();
      }
    }

    const listener = (e: KeyboardEvent) => {
      handleDialogKeyDown(e, dialogRef.current, document.activeElement, () =>
        onCloseRef.current()
      );
    };

    document.addEventListener('keydown', listener);

    return () => {
      document.removeEventListener('keydown', listener);
      restoreOpenerFocus(opener);
    };
  }, [isOpen, dialogRef, initialFocusRef]);
}
