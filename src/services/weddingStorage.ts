import { weddingConfig } from '../config/weddingConfig';
import { RsvpSubmission, StorageProvider, WeddingWish } from '../types/wedding';

const LOCAL_RSVP_KEY = 'wedding_rsvps_v1';
const LOCAL_WISHES_KEY = 'wedding_wishes_v1';

const googleScriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL as string | undefined;
const configuredProvider = import.meta.env.VITE_STORAGE_PROVIDER as
  | StorageProvider
  | undefined;

export function getActiveStorageProvider(): StorageProvider {
  if (configuredProvider === 'sheets' && googleScriptUrl) return 'sheets';
  if (!configuredProvider && googleScriptUrl) return 'sheets';
  return 'local';
}

function readLocalWishes(): WeddingWish[] {
  try {
    const raw = localStorage.getItem(LOCAL_WISHES_KEY);
    if (!raw) {
      localStorage.setItem(
        LOCAL_WISHES_KEY,
        JSON.stringify(weddingConfig.initialWishes),
      );
      return weddingConfig.initialWishes;
    }
    const parsed = JSON.parse(raw) as WeddingWish[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : weddingConfig.initialWishes;
  } catch {
    return weddingConfig.initialWishes;
  }
}

export async function submitRsvp(payload: RsvpSubmission): Promise<void> {
  const provider = getActiveStorageProvider();
  const record: RsvpSubmission = {
    ...payload,
    createdAt: new Date().toISOString(),
  };

  if (provider === 'sheets' && googleScriptUrl) {
    const res = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type: 'rsvp', data: record }),
    });
    if (!res.ok) {
      throw new Error('Không thể gửi xác nhận tới Google Sheets.');
    }
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!json.ok) {
      throw new Error(json.error || 'Không thể gửi xác nhận tới Google Sheets.');
    }
    return;
  }

  const existing = JSON.parse(
    localStorage.getItem(LOCAL_RSVP_KEY) || '[]',
  ) as RsvpSubmission[];
  existing.unshift({ ...record, id: record.id || crypto.randomUUID() });
  localStorage.setItem(LOCAL_RSVP_KEY, JSON.stringify(existing));
}

export async function fetchWishes(): Promise<WeddingWish[]> {
  if (getActiveStorageProvider() === 'sheets' && googleScriptUrl) {
    try {
      const res = await fetch(`${googleScriptUrl}?type=wishes`);
      if (res.ok) {
        const json = (await res.json()) as { wishes?: WeddingWish[] };
        if (Array.isArray(json.wishes)) return json.wishes;
      }
    } catch {
      // Fallback to local data when Sheets is temporarily unavailable.
    }
  }

  return readLocalWishes();
}

export async function submitWish(
  payload: Omit<WeddingWish, 'id' | 'createdAt'>,
): Promise<WeddingWish> {
  const newWish: WeddingWish = {
    id: crypto.randomUUID(),
    authorName: payload.authorName.trim(),
    relation: payload.relation.trim() || 'Khách mời',
    message: payload.message.trim(),
    createdAt: new Date().toISOString(),
  };

  if (getActiveStorageProvider() === 'sheets' && googleScriptUrl) {
    const res = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type: 'wish', data: newWish }),
    });
    if (!res.ok) {
      throw new Error('Không thể gửi lời chúc tới Google Sheets.');
    }
    const json = (await res.json()) as { ok?: boolean; error?: string };
    if (!json.ok) {
      throw new Error(json.error || 'Không thể gửi lời chúc tới Google Sheets.');
    }
    return newWish;
  }

  const current = readLocalWishes();
  const updated = [newWish, ...current];
  localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(updated));
  return newWish;
}
