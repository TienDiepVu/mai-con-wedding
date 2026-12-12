export interface ParentInfo {
  father: string;
  mother: string;
  address: string;
}

export interface PersonInfo {
  fullName: string;
  shortName: string;
  role: string;
  bio: string;
  avatarUrl: string;
  parents: ParentInfo;
}

export interface LoveStoryItem {
  id: string;
  date: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  dateLabel: string;
  venueName: string;
  address: string;
  mapUrl: string;
  dressCode: string[];
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  span?: 'tall' | 'wide' | 'normal';
}

export interface BankAccount {
  id: string;
  ownerRole: string;
  ownerName: string;
  bankId: string;
  bankName: string;
  accountNumber: string;
  transferNote: string;
}

export type ThemeName =
  | 'dusty-rose'
  | 'sage'
  | 'crimson'
  | 'emerald'
  | 'navy'
  | 'rose-garden';

export interface WeddingConfig {
  theme: ThemeName;
  coupleHeadline: string;
  weddingDateIso: string;
  weddingDateDisplay: string;
  lunarDateDisplay: string;
  heroPhotoUrl: string;
  musicEnabled: boolean;
  musicUrl: string;
  musicTitle: string;
  mapEmbedUrl: string;
  groom: PersonInfo;
  bride: PersonInfo;
  loveStory: LoveStoryItem[];
  events: WeddingEvent[];
  gallery: GalleryPhoto[];
  bankAccounts: BankAccount[];
  quickWishSuggestions: string[];
  initialWishes: WeddingWish[];
}

export type AttendanceStatus = 'attending' | 'declined';

export interface RsvpSubmission {
  id?: string;
  guestName: string;
  invitationSide: 'bride' | 'groom';
  phone: string;
  status: AttendanceStatus;
  guestCount: number;
  attendingEvents: string[];
  note: string;
  createdAt?: string;
}

export interface WeddingWish {
  id: string;
  authorName: string;
  relation: string;
  message: string;
  createdAt: string;
}

export type StorageProvider = 'sheets' | 'local';
