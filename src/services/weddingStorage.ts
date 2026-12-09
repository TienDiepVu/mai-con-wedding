import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { weddingConfig } from '../config/weddingConfig';
import { RsvpSubmission, StorageProvider, WeddingWish } from '../types/wedding';

const LOCAL_RSVP_KEY = 'wedding_rsvps_v1';
const LOCAL_WISHES_KEY = 'wedding_wishes_v1';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const googleScriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL as string | undefined;
const configuredProvider = import.meta.env.VITE_STORAGE_PROVIDER as StorageProvider | undefined;

let supabaseClient: SupabaseClient | null = null;

function getSupabaseClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseAnonKey) return null;
  if (!supabaseClient) {
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
  }
  return supabaseClient;
}

/**
 * Xác định nhà cung cấp lưu trữ đang kích hoạt dựa trên biến môi trường.
 * Tự động fallback về 'local' nếu chưa cấu hình khóa API để tránh lỗi khi xem thử.
 */
export function getActiveStorageProvider(): StorageProvider {
  if (configuredProvider === 'supabase' && supabaseUrl && supabaseAnonKey) {
    return 'supabase';
  }
  if (configuredProvider === 'sheets' && googleScriptUrl) {
    return 'sheets';
  }
  if (!configuredProvider) {
    if (supabaseUrl && supabaseAnonKey) return 'supabase';
    if (googleScriptUrl) return 'sheets';
  }
  return 'local';
}

function readLocalWishes(): WeddingWish[] {
  try {
    const raw = localStorage.getItem(LOCAL_WISHES_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(weddingConfig.initialWishes));
      return weddingConfig.initialWishes;
    }
    const parsed = JSON.parse(raw) as WeddingWish[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : weddingConfig.initialWishes;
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

  if (provider === 'supabase') {
    const client = getSupabaseClient();
    if (client) {
      const { error } = await client.from('rsvps').insert({
        guest_name: record.guestName,
        phone: record.phone,
        status: record.status,
        guest_count: record.guestCount,
        attending_events: record.attendingEvents,
        note: record.note,
      });
      if (error) {
        throw new Error(`Không thể lưu xác nhận vào Supabase: ${error.message}`);
      }
      return;
    }
  }

  if (provider === 'sheets' && googleScriptUrl) {
    const res = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type: 'rsvp', data: record }),
    });
    if (!res.ok) {
      throw new Error('Không thể gửi xác nhận tới Google Sheets.');
    }
    return;
  }

  // Lưu cục bộ (Demo / Offline)
  const existing = JSON.parse(localStorage.getItem(LOCAL_RSVP_KEY) || '[]') as RsvpSubmission[];
  existing.unshift({ ...record, id: crypto.randomUUID() });
  localStorage.setItem(LOCAL_RSVP_KEY, JSON.stringify(existing));
}

export async function fetchWishes(): Promise<WeddingWish[]> {
  const provider = getActiveStorageProvider();

  if (provider === 'supabase') {
    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client
        .from('wishes')
        .select('id, author_name, relation, message, created_at')
        .order('created_at', { ascending: false })
        .limit(50);

      if (!error && data) {
        if (data.length === 0) return weddingConfig.initialWishes;
        return data.map((row) => ({
          id: String(row.id),
          authorName: String(row.author_name),
          relation: String(row.relation || 'Khách mời'),
          message: String(row.message),
          createdAt: String(row.created_at),
        }));
      }
    }
  }

  if (provider === 'sheets' && googleScriptUrl) {
    try {
      const res = await fetch(`${googleScriptUrl}?type=wishes`);
      if (res.ok) {
        const json = (await res.json()) as { wishes?: WeddingWish[] };
        if (Array.isArray(json.wishes) && json.wishes.length > 0) {
          return json.wishes;
        }
      }
    } catch {
      // Fallback sang dữ liệu cục bộ nếu mạng lỗi
    }
  }

  return readLocalWishes();
}

export async function submitWish(
  payload: Omit<WeddingWish, 'id' | 'createdAt'>,
): Promise<WeddingWish> {
  const provider = getActiveStorageProvider();
  const newWish: WeddingWish = {
    id: crypto.randomUUID(),
    authorName: payload.authorName.trim(),
    relation: payload.relation.trim() || 'Khách mời',
    message: payload.message.trim(),
    createdAt: new Date().toISOString(),
  };

  if (provider === 'supabase') {
    const client = getSupabaseClient();
    if (client) {
      const { data, error } = await client
        .from('wishes')
        .insert({
          author_name: newWish.authorName,
          relation: newWish.relation,
          message: newWish.message,
        })
        .select('id, author_name, relation, message, created_at')
        .single();

      if (error) {
        throw new Error(`Không thể gửi lời chúc lên Supabase: ${error.message}`);
      }
      if (data) {
        return {
          id: String(data.id),
          authorName: String(data.author_name),
          relation: String(data.relation || 'Khách mời'),
          message: String(data.message),
          createdAt: String(data.created_at),
        };
      }
    }
  }

  if (provider === 'sheets' && googleScriptUrl) {
    const res = await fetch(googleScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type: 'wish', data: newWish }),
    });
    if (!res.ok) {
      throw new Error('Không thể gửi lời chúc tới Google Sheets.');
    }
    return newWish;
  }

  const current = readLocalWishes();
  const updated = [newWish, ...current];
  localStorage.setItem(LOCAL_WISHES_KEY, JSON.stringify(updated));
  return newWish;
}
