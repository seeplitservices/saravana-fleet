import * as webpush from 'web-push';

export interface PushSubscriptionRecord {
  endpoint: string;
  keys: {
    p256dh: string;
    auth: string;
  };
  user_id?: string;
  role?: string;
  created_at?: string;
  row_index?: number;
}

export interface PushPayload {
  title: string;
  body: string;
  url?: string;
  tag?: string;
  data?: Record<string, unknown>;
}

let vapidConfigured = false;

function ensureVapidConfigured(): boolean {
  if (vapidConfigured) return true;
  const publicKey = (process.env.VAPID_PUBLIC_KEY || '').trim();
  const privateKey = (process.env.VAPID_PRIVATE_KEY || '').trim();
  const subject = (process.env.VAPID_SUBJECT || 'mailto:admin@saravanan.com').trim();

  if (!publicKey || !privateKey) {
    return false;
  }

  webpush.setVapidDetails(subject, publicKey, privateKey);
  vapidConfigured = true;
  return true;
}

export function isWebPushConfigured(): boolean {
  return Boolean((process.env.VAPID_PUBLIC_KEY || '').trim() && (process.env.VAPID_PRIVATE_KEY || '').trim());
}

export function getVapidPublicKey(): string {
  return (process.env.VAPID_PUBLIC_KEY || '').trim();
}

export async function sendPushNotification(
  subscriptions: PushSubscriptionRecord[],
  payload: PushPayload,
  onExpired?: (endpoint: string) => Promise<void>
): Promise<{ sentCount: number; failedCount: number }> {
  if (!subscriptions.length || !ensureVapidConfigured()) {
    return { sentCount: 0, failedCount: 0 };
  }

  const serializedPayload = JSON.stringify(payload);
  let sentCount = 0;
  let failedCount = 0;

  await Promise.all(
    subscriptions.map(async (sub) => {
      try {
        await webpush.sendNotification(
          {
            endpoint: sub.endpoint,
            keys: sub.keys,
          },
          serializedPayload
        );
        sentCount += 1;
      } catch (err: any) {
        failedCount += 1;
        const statusCode = err?.statusCode;
        if ((statusCode === 404 || statusCode === 410) && onExpired) {
          await onExpired(sub.endpoint).catch(() => {});
        } else {
          console.warn(`[WebPush] Failed to notify ${sub.endpoint}:`, err?.message || err);
        }
      }
    })
  );

  return { sentCount, failedCount };
}
