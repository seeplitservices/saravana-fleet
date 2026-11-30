import { useEffect, useRef } from 'react';
import { AlertItem, AuthUser } from '../types';
import { api } from '../api/client';

function urlBase64ToUint8Array(base64String: string): Uint8Array<ArrayBuffer> {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const buffer = new ArrayBuffer(rawData.length);
  const outputArray = new Uint8Array(buffer);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

async function registerWebPushSubscription(currentUser?: AuthUser | null) {
  if (
    typeof window === 'undefined' ||
    !('serviceWorker' in navigator) ||
    !('PushManager' in window) ||
    !('Notification' in window) ||
    Notification.permission !== 'granted'
  ) {
    return;
  }

  try {
    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();

    if (!subscription) {
      const publicKey = await api.getVapidPublicKey();
      if (!publicKey) return;
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey),
      });
    }

    const json = subscription.toJSON();
    if (json.endpoint && json.keys?.p256dh && json.keys?.auth) {
      await api.subscribeToPush({
        endpoint: json.endpoint,
        keys: {
          p256dh: json.keys.p256dh,
          auth: json.keys.auth,
        },
        user_id: currentUser?.id,
        role: currentUser?.role,
      });
    }
  } catch (err) {
    console.warn('Web Push subscription setup skipped:', err);
  }
}

export function useAlertNotifications(alerts: AlertItem[], currentUser?: AuthUser | null) {
  const notifiedIds = useRef<Set<string>>(new Set());
  const permissionRequested = useRef(false);
  const subscribedUserKey = useRef<string | null>(null);

  // Request browser notification permission once on load and subscribe to background Web Push
  useEffect(() => {
    if (!('Notification' in window)) return;

    const userKey = currentUser?.id || 'anon';
    if (Notification.permission === 'granted') {
      if (subscribedUserKey.current !== userKey) {
        subscribedUserKey.current = userKey;
        registerWebPushSubscription(currentUser);
      }
      return;
    }

    if (!permissionRequested.current && Notification.permission === 'default') {
      permissionRequested.current = true;
      Notification.requestPermission().then((perm) => {
        if (perm === 'granted') {
          subscribedUserKey.current = userKey;
          registerWebPushSubscription(currentUser);
        }
      });
    }
  }, [currentUser?.id, currentUser?.role]);

  // Fire in-app browser notifications for new critical alerts
  useEffect(() => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;

    const criticalAlerts = alerts.filter(
      a => a.severity === 'critical' && !a.dismissed && !notifiedIds.current.has(a.id)
    );

    criticalAlerts.forEach(alert => {
      notifiedIds.current.add(alert.id);
      const title = `🚨 Fleet Alert — ${alert.vehicle_name}`;
      const options = {
        body: `${alert.title}\n${alert.description}`,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        tag: alert.id,
        data: { url: '/#alerts' },
      };
      try {
        new Notification(title, options);
      } catch {
        // Android Chrome blocks `new Notification()` and requires ServiceWorkerRegistration.showNotification()
        if ('serviceWorker' in navigator) {
          navigator.serviceWorker.ready
            .then((reg) => reg.showNotification(title, options))
            .catch(() => {});
        }
      }
    });
  }, [alerts]);
}
