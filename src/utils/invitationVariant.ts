import { weddingConfig } from '../config/weddingConfig';

export type InvitationSide = 'bride' | 'groom';

export function getInvitationSide(): InvitationSide {
  if (typeof window === 'undefined') return 'groom';
  const value = new URLSearchParams(window.location.search).get('for')?.toLowerCase();
  return value === 'bride' || value === 'co-dau' ? 'bride' : 'groom';
}

export function getCoupleHeadline(side: InvitationSide): string {
  return side === 'bride'
    ? `${weddingConfig.bride.shortName} & ${weddingConfig.groom.shortName}`
    : `${weddingConfig.groom.shortName} & ${weddingConfig.bride.shortName}`;
}

export function getPrimaryFamily(side: InvitationSide) {
  return side === 'bride' ? weddingConfig.bride : weddingConfig.groom;
}

export function getPrimaryAddress(side: InvitationSide): string {
  return getPrimaryFamily(side).parents.address;
}

export function getPrimaryMapEmbedUrl(side: InvitationSide): string {
  const event = side === 'bride'
    ? weddingConfig.events.find((item) => item.id === 'vu-quy')
    : weddingConfig.events.find((item) => item.id === 'thanh-hon');
  const mapUrl = event?.mapUrl ?? weddingConfig.mapEmbedUrl;
  const separator = mapUrl.includes('?') ? '&' : '?';
  return `${mapUrl}${separator}output=embed`;
}

export function getGuestResponseId(side: InvitationSide): string {
  if (typeof window === 'undefined') return '';
  const key = `mai-con-guest-id-${side}`;
  const existing = window.localStorage.getItem(key)?.trim();
  if (existing) return existing;
  const id = crypto.randomUUID();
  window.localStorage.setItem(key, id);
  return id;
}
