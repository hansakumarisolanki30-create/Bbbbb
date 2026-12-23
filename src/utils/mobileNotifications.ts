// Mobile OS / Browser Notification utilities for BharatGyanPath
// Displays native top-bar notifications via Service Worker registration.showNotification()
// (required for Android Chrome notification tray banners) with desktop Notification fallback.

export type NotificationPermissionState = NotificationPermission | 'unsupported';

export const NOTIF_STORAGE_KEYS = {
  NOTIFIED_ANN_IDS: 'bgp_os_notified_ann_v1',
  NOTIFIED_DIGEST_DATE: 'bgp_os_notified_digest_v1',
  NOTIF_OPT_IN_ACK: 'bgp_os_notif_ack_v1',
};

export interface MobileNotificationPayload {
  title: string;
  body: string;
  tag?: string;
  url?: string;
  image?: string;
  silent?: boolean;
}

export function isNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function isRunningInIframe(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export function isIOSDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

export function isStandalonePWA(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    Boolean(nav.standalone) ||
    window.matchMedia?.('(display-mode: standalone)').matches === true
  );
}

export function getNotificationPermission(): NotificationPermissionState {
  if (!isNotificationSupported()) return 'unsupported';
  try {
    return Notification.permission;
  } catch {
    return 'unsupported';
  }
}

export async function requestNotificationPermission(): Promise<NotificationPermissionState> {
  if (!isNotificationSupported()) return 'unsupported';
  try {
    // Support both Promise-based and legacy callback-based requestPermission
    const result = await new Promise<NotificationPermission>((resolve) => {
      try {
        const maybePromise = Notification.requestPermission((perm) => {
          resolve(perm);
        });
        if (maybePromise && typeof maybePromise.then === 'function') {
          maybePromise.then(resolve).catch(() => resolve(Notification.permission));
        }
      } catch {
        resolve(Notification.permission);
      }
    });
    return result;
  } catch {
    return getNotificationPermission();
  }
}

export async function showMobileNotification(
  payload: MobileNotificationPayload,
): Promise<boolean> {
  if (!isNotificationSupported() || Notification.permission !== 'granted') {
    return false;
  }

  const options: NotificationOptions & {
    vibrate?: number[];
    renotify?: boolean;
    image?: string;
  } = {
    body: payload.body,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag: payload.tag || 'bgp-alert',
    renotify: true,
    silent: payload.silent ?? false,
    vibrate: [200, 100, 200],
    requireInteraction: false,
    data: {
      url: payload.url || '/',
    },
    ...(payload.image ? { image: payload.image } : {}),
  };

  // Prefer Service Worker showNotification — mandatory on Android Chrome to appear in the top tray.
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const registration = await Promise.race([
        navigator.serviceWorker.ready,
        new Promise<ServiceWorkerRegistration | null>((resolve) =>
          window.setTimeout(() => resolve(null), 3500),
        ),
      ]);
      if (registration && typeof registration.showNotification === 'function') {
        await registration.showNotification(payload.title, options);
        return true;
      }
    } catch {
      // Fall through to standard Notification constructor
    }
  }

  try {
    const notif = new Notification(payload.title, options);
    notif.onclick = () => {
      try {
        window.focus();
        if (payload.url && payload.url !== '/' && payload.url.startsWith('/')) {
          window.location.href = payload.url;
        }
        notif.close();
      } catch {
        // Ignore click handler errors
      }
    };
    return true;
  } catch {
    return false;
  }
}

export function readNotifiedAnnouncementIds(): string[] {
  try {
    const raw = window.localStorage.getItem(NOTIF_STORAGE_KEYS.NOTIFIED_ANN_IDS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveNotifiedAnnouncementIds(ids: string[]): void {
  try {
    const unique = Array.from(new Set(ids)).slice(-150);
    window.localStorage.setItem(NOTIF_STORAGE_KEYS.NOTIFIED_ANN_IDS, JSON.stringify(unique));
  } catch {
    // Ignore storage errors
  }
}

export function readNotifiedDigestDate(): string | null {
  try {
    return window.localStorage.getItem(NOTIF_STORAGE_KEYS.NOTIFIED_DIGEST_DATE);
  } catch {
    return null;
  }
}

export function saveNotifiedDigestDate(date: string): void {
  try {
    window.localStorage.setItem(NOTIF_STORAGE_KEYS.NOTIFIED_DIGEST_DATE, date);
  } catch {
    // Ignore storage errors
  }
}
