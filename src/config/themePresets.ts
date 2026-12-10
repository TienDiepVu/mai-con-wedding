import { ThemeName } from '../types/wedding';

export interface ThemeMeta {
  label: string;
  confettiColors: string[];
}

export const themePresets: Record<ThemeName, ThemeMeta> = {
  'dusty-rose': {
    label: 'Hồng Đất & Kem Ấm',
    confettiColors: ['#9D535E', '#C4858F', '#CFA859', '#FFFAF9'],
  },
  sage: {
    label: 'Xanh Sage & Trắng Kem',
    confettiColors: ['#4F6D54', '#6B8E73', '#C9A962', '#FAFBF7'],
  },
  crimson: {
    label: 'Đỏ Chữ Hỉ & Vàng Kim',
    confettiColors: ['#B91C1C', '#E11D48', '#D4AF37', '#FFFDF9'],
  },
  emerald: {
    label: 'Xanh Lục Bảo & Vàng Champagne',
    confettiColors: ['#114B44', '#2A7A6F', '#D4AF37', '#FCFBF7'],
  },
  navy: {
    label: 'Xanh Navy & Bạc Champagne',
    confettiColors: ['#1B365D', '#3B629B', '#D4AF37', '#F8FAFC'],
  },
  'rose-garden': {
    label: 'Vườn Hoa Hồng',
    confettiColors: ['#F5D4DF', '#E7A8BC', '#D7839E', '#A74666'],
  },
};
