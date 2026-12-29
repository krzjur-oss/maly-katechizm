import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, FileText, Scale } from 'lucide-react';
import { LEGAL_DOC_META, LICENSE_SECTIONS, TERMS_SECTIONS } from '../data/legalDocuments';
import { handleDialogKeyDown, getFocusableElements } from '../hooks/useDialogA11y';
import { LegalSectionsContent } from './LegalDocumentsSection';

interface LegalOnboardingModalProps {
  isOpen: boolean;
  onAccept: () => void;
}

type ReviewTab = 'regulamin' | 'licencja';

const noop = () => {
  // First-launch modal requires explicit confirmation before closing.
};

export function LegalOnboardingModal({ isOpen, onAccept }: LegalOnboardingModalProps) {
  const [activeTab, setActiveTab] = useState<ReviewTab>('regulamin');
  const [viewedTabs, setViewedTabs] = useState<Record<ReviewTab, boolean>>({
    regulamin: true,
    licencja: false,
  });
  const [confirmed, setConfirmed] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement | null>(null);

  const bothViewed = viewedTabs.regulamin && viewedTabs.licencja;
  const canAccept = bothViewed && confirmed;

  // Lock background scroll and keep focus trapped inside the dialog while open
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const dialog = dialogRef.current;
    if (dialog) {
      const focusables = getFocusableElements(dialog);
      if (focusables.length > 0) {
        focusables[0].focus();
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      // Trap Tab/Shift+Tab inside the dialog; Escape intentionally does not bypass review.
      handleDialogKeyDown(e, dialogRef.current, document.activeElement, noop);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const selectTab = (tab: ReviewTab) => {
    setActiveTab(tab);
    setViewedTabs((prev) => (prev[tab] ? prev : { ...prev, [tab]: true }));
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 p-3 sm:p-6 backdrop-blur-xs"
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-onboarding-title"
        aria-describedby="legal-onboarding-desc"
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl"
      >
        {/* Header */}
        <div className="border-b border-stone-100 px-5 py-4 sm:px-6 sm:py-5">
          <p className="text-xs font-medium text-stone-500">
            Pierwsze uruchomienie · Dokumenty v{LEGAL_DOC_META.version}
          </p>
          <h1
            id="legal-onboarding-title"
            className="mt-1 font-display text-xl sm:text-2xl font-semibold text-stone-900"
          >
            Zapoznaj się z Regulaminem i Licencją
          </h1>
          <p
            id="legal-onboarding-desc"
            className="mt-1 text-xs sm:text-sm leading-relaxed text-stone-600"
          >
            Mały Katechizm jest bezpłatną, niekomercyjną aplikacją edukacyjną działającą offline.
            Przed rozpoczęciem nauki otwórz oba dokumenty i potwierdź zapoznanie się z ich treścią.
          </p>

          {/* Document Tabs */}
          <div
            role="tablist"
            aria-label="Dokumenty do zapoznania"
            className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-stone-100 p-1"
          >
            <button
              type="button"
              role="tab"
              id="onboarding-tab-regulamin"
              aria-selected={activeTab === 'regulamin'}
              aria-controls="onboarding-panel-doc"
              onClick={() => selectTab('regulamin')}
              className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                activeTab === 'regulamin'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <FileText className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <span>Regulamin</span>
              {viewedTabs.regulamin && (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-emerald-600"
                  aria-label="otwarto"
                />
              )}
            </button>

            <button
              type="button"
              role="tab"
              id="onboarding-tab-licencja"
              aria-selected={activeTab === 'licencja'}
              aria-controls="onboarding-panel-doc"
              onClick={() => selectTab('licencja')}
              className={`flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                activeTab === 'licencja'
                  ? 'bg-white text-stone-900 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <Scale className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
              <span>Licencja</span>
              {viewedTabs.licencja && (
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-emerald-600"
                  aria-label="otwarto"
                />
              )}
            </button>
          </div>
        </div>

        {/* Scrollable Document Content */}
        <div
          ref={scrollBodyRef}
          id="onboarding-panel-doc"
          role="tabpanel"
          aria-labelledby={
            activeTab === 'regulamin' ? 'onboarding-tab-regulamin' : 'onboarding-tab-licencja'
          }
          className="min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-6"
        >
          <LegalSectionsContent
            sections={activeTab === 'regulamin' ? TERMS_SECTIONS : LICENSE_SECTIONS}
          />
        </div>

        {/* Confirmation Footer */}
        <div className="space-y-3 border-t border-stone-200 bg-stone-50 px-5 py-4 sm:px-6">
          {!bothViewed && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-600">
              <span>Aby kontynuować, otwórz również zakładkę „Licencja”.</span>
              <button
                type="button"
                onClick={() => selectTab('licencja')}
                className="font-semibold text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 rounded"
              >
                Przejdź do Licencji →
              </button>
            </div>
          )}

          <label className="flex cursor-pointer items-start gap-3 text-xs sm:text-sm leading-snug text-stone-800">
            <input
              type="checkbox"
              checked={confirmed}
              disabled={!bothViewed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-stone-300 text-blue-700 accent-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <span className={!bothViewed ? 'text-stone-400' : ''}>
              Zapoznałem/am się z treścią Regulaminu oraz Licencji aplikacji Mały Katechizm.
            </span>
          </label>

          <button
            type="button"
            disabled={!canAccept}
            onClick={onAccept}
            className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:text-stone-500"
          >
            Potwierdzam i przechodzę do aplikacji
          </button>
        </div>
      </div>
    </div>
  );
}
