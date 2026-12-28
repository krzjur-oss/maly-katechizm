import { useRef, useState } from 'react';
import { AlertCircle, Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { CATECHISM_TOPICS } from '../data/catechismData';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const iosDialogRef = useRef<HTMLDivElement>(null);

  useDialogA11y(showIOSGuide, iosDialogRef, () => setShowIOSGuide(false));

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-800 transition-colors hover:bg-blue-100 whitespace-nowrap"
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Zainstaluj na telefonie</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50 whitespace-nowrap"
        >
          <Smartphone className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
          <span>Dodaj do ekranu iPhone</span>
        </button>

        {showIOSGuide && (
          <div
            ref={iosDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
          >
            <div className="w-full max-w-sm rounded-3xl border border-stone-200 bg-white p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3
                  id="ios-install-title"
                  className="font-display text-xl font-semibold text-stone-900"
                >
                  Zainstaluj na iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Zamknij instrukcję"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-stone-500 hover:bg-stone-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <ol className="space-y-2.5 text-sm text-stone-700 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-blue-700 tabular-nums">1.</span>
                  <span>
                    Naciśnij przycisk <strong>Udostępnij</strong>{' '}
                    <Share className="inline h-4 w-4 text-blue-700 align-text-bottom" aria-hidden="true" />{' '}
                    na dolnym pasku przeglądarki Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-blue-700 tabular-nums">2.</span>
                  <span>
                    Przewiń w dół i wybierz <strong>Do ekranu początkowego</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-blue-700 tabular-nums">3.</span>
                  <span>Aplikacja uruchomi się na pełnym ekranie i będzie działać offline.</span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-xl bg-stone-900 py-2.5 text-sm font-semibold text-white hover:bg-stone-800"
              >
                Rozumiem
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}

export function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="mb-5 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs sm:text-sm font-medium text-amber-950"
    >
      <WifiOff className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
      <span>
        Tryb offline — wszystkie {CATECHISM_TOPICS.length} modlitw i prawd, podświetlanie tekstu, gry i quizy działają bez dostępu do internetu.
      </span>
    </div>
  );
}

interface StorageWarningBannerProps {
  visible: boolean;
}

export function StorageWarningBanner({ visible }: StorageWarningBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (!visible || dismissed) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-stone-300 bg-stone-100 px-4 py-3 text-xs sm:text-sm font-medium text-stone-800"
    >
      <div className="flex items-center gap-2.5">
        <AlertCircle className="h-4 w-4 shrink-0 text-stone-600" aria-hidden="true" />
        <span>
          Przeglądarka nie pozwala zapisać postępów na stałe. Możesz dalej korzystać z nauki i gier w tej sesji.
        </span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Ukryj komunikat o zapisie danych"
        className="inline-flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-xl text-stone-600 transition-colors hover:bg-stone-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
