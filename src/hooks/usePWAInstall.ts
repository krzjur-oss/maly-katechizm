import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

let deferredPrompt: BeforeInstallPromptEvent | null = null;
let isInstalledState = false;
let isIOSState = false;
let listenersInitialized = false;

const subscribers = new Set<() => void>();

function notifySubscribers() {
  subscribers.forEach((listener) => listener());
}

export function initPWAInstall() {
  if (listenersInitialized || typeof window === 'undefined') return;
  listenersInitialized = true;

  isInstalledState =
    window.matchMedia('(display-mode: standalone)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;

  const userAgent = window.navigator.userAgent.toLowerCase();
  isIOSState = /iphone|ipad|ipod/.test(userAgent);

  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    deferredPrompt = e as BeforeInstallPromptEvent;
    notifySubscribers();
  });

  window.addEventListener('appinstalled', () => {
    isInstalledState = true;
    deferredPrompt = null;
    notifySubscribers();
  });
}

// Capture beforeinstallprompt immediately once per app load
initPWAInstall();

async function triggerInstallPrompt(): Promise<boolean> {
  const promptEvent = deferredPrompt;
  if (!promptEvent) return false;

  try {
    await promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;
    if (outcome === 'accepted') {
      isInstalledState = true;
      return true;
    }
    return false;
  } finally {
    deferredPrompt = null;
    notifySubscribers();
  }
}

export function usePWAInstall() {
  const [, setVersion] = useState(0);

  useEffect(() => {
    initPWAInstall();
    const handleChange = () => setVersion((v) => v + 1);
    subscribers.add(handleChange);
    return () => {
      subscribers.delete(handleChange);
    };
  }, []);

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled: isInstalledState,
    isIOS: isIOSState,
    install: triggerInstallPrompt,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}
