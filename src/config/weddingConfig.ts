import { WeddingConfig } from '../types/wedding';

/**
 * Tệp cấu hình trung tâm cho toàn bộ thiệp cưới.
 * Bạn chỉ cần chỉnh sửa thông tin, đường dẫn ảnh, nhạc và số tài khoản tại đây.
 */
export const weddingConfig: WeddingConfig = {
  coupleHeadline: 'Minh Khang & Thảo Vy',
  weddingDateIso: '2026-12-27T11:30:00+07:00',
  weddingDateDisplay: '27 . 12 . 2026',
  lunarDateDisplay: 'Ngày 19 tháng 11 năm Bính Ngọ',
  heroPhotoUrl:
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
  // Có thể thay bằng file mp3 trong thư mục public/ (ví dụ: '/music/wedding.mp3')
  musicUrl: '',
  musicTitle: 'Giai Điệu Hạnh Phúc — Piano Acoustic',
  mapEmbedUrl:
    'https://www.google.com/maps?q=GEM+Center+8+Nguyen+Binh+Khiem+Ho+Chi+Minh&output=embed',

  groom: {
    fullName: 'Trần Minh Khang',
    shortName: 'Minh Khang',
    role: 'Trưởng Nam',
    bio: 'Chàng kiến trúc sư thích cà phê sáng, yêu sự chỉn chu và luôn dành sự kiên nhẫn dịu dàng nhất cho cô gái của mình.',
    avatarUrl:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80',
    parents: {
      father: 'Ông Trần Văn Hùng',
      mother: 'Bà Nguyễn Thị Lan',
      address: 'Quận 3, TP. Hồ Chí Minh',
    },
  },

  bride: {
    fullName: 'Lê Thảo Vy',
    shortName: 'Thảo Vy',
    role: 'Thứ Nữ',
    bio: 'Cô nàng thiết kế nội thất mê du lịch, thích những buổi chiều nắng nhẹ và tin rằng hạnh phúc đến từ những điều giản dị.',
    avatarUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80',
    parents: {
      father: 'Ông Lê Quốc Bảo',
      mother: 'Bà Phạm Minh Thu',
      address: 'Quận Phú Nhuận, TP. Hồ Chí Minh',
    },
  },

  loveStory: [
    {
      id: 'first-met',
      date: 'Tháng 09 . 2022',
      title: 'Lần Đầu Gặp Gỡ',
      description:
        'Một buổi chiều mưa Sài Gòn tại quán cà phê nhỏ trên đường Tú Xương, hai người vô tình chung bàn và câu chuyện cứ thế kéo dài đến tối muộn.',
      imageUrl:
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'first-trip',
      date: 'Tháng 04 . 2024',
      title: 'Chuyến Đi Đà Lạt Đầu Tiên',
      description:
        'Cùng nhau đón bình minh trên đồi thông, chia sẻ từng ly sữa đậu nành nóng và nhận ra sự đồng điệu kỳ lạ trong từng khoảnh khắc.',
      imageUrl:
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'proposal',
      date: 'Tháng 05 . 2026',
      title: 'Lời Cầu Hôn Dưới Ánh Hoàng Hôn',
      description:
        'Trên bãi biển Phú Quốc lộng gió, chiếc nhẫn nhỏ được trao cùng câu hỏi giản đơn nhất — và câu trả lời là cái gật đầu rạng rỡ nhất.',
      imageUrl:
        'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'wedding-day',
      date: '27 . 12 . 2026',
      title: 'Về Chung Một Nhà',
      description:
        'Từ hôm nay, hai chữ "của anh" và "của em" chính thức hợp lại thành "của chúng mình" dưới sự chúc phúc của gia đình và bạn bè thân yêu.',
      imageUrl:
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80',
    },
  ],

  events: [
    {
      id: 'vu-quy',
      title: 'Lễ Vu Quy',
      subtitle: 'Tư Gia Nhà Gái',
      time: '08:00 — 10:00',
      dateLabel: 'Chủ Nhật, 27/12/2026',
      venueName: 'Tư Gia Họ Lê',
      address: '128 Phan Xích Long, Phường 2, Phú Nhuận, TP. HCM',
      mapUrl: 'https://maps.google.com/?q=128+Phan+Xich+Long+Phu+Nhuan+HCMC',
      dressCode: ['#B91C1C', '#FFFDF9', '#D4AF37'],
    },
    {
      id: 'thanh-hon',
      title: 'Lễ Thành Hôn',
      subtitle: 'Tư Gia Nhà Trai',
      time: '10:30 — 11:15',
      dateLabel: 'Chủ Nhật, 27/12/2026',
      venueName: 'Tư Gia Họ Trần',
      address: '45 Nguyễn Thị Minh Khai, Quận 3, TP. HCM',
      mapUrl: 'https://maps.google.com/?q=45+Nguyen+Thi+Minh+Khai+Quan+3+HCMC',
      dressCode: ['#B91C1C', '#FFFDF9', '#2B1B1B'],
    },
    {
      id: 'tiec-cuoi',
      title: 'Tiệc Báo Hỷ & Chung Vui',
      subtitle: 'Đón Khách & Khai Tiệc',
      time: '18:00 — 21:30',
      dateLabel: 'Chủ Nhật, 27/12/2026',
      venueName: 'GEM Center — Sảnh Saltus',
      address: '08 Nguyễn Bỉnh Khiêm, Đa Kao, Quận 1, TP. HCM',
      mapUrl: 'https://maps.google.com/?q=GEM+Center+8+Nguyen+Binh+Khiem+Quan+1+HCMC',
      dressCode: ['#B91C1C', '#F3E6D6', '#1F1A1A'],
    },
  ],

  gallery: [
    {
      id: 'g1',
      url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
      caption: 'Khoảnh khắc nắm tay nhau bước vào hành trình mới',
      span: 'tall',
    },
    {
      id: 'g2',
      url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80',
      caption: 'Ánh mắt trao nhau ngày chụp pre-wedding',
      span: 'normal',
    },
    {
      id: 'g3',
      url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80',
      caption: 'Nụ cười rạng rỡ trong nắng chiều',
      span: 'normal',
    },
    {
      id: 'g4',
      url: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=900&q=80',
      caption: 'Phong cách hiện đại pha nét truyền thống Á Đông',
      span: 'wide',
    },
    {
      id: 'g5',
      url: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=80',
      caption: 'Lời hứa trọn đời bên nhau',
      span: 'normal',
    },
    {
      id: 'g6',
      url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80',
      caption: 'Mãi mãi là nhà của nhau',
      span: 'tall',
    },
  ],

  bankAccounts: [
    {
      id: 'groom-bank',
      ownerRole: 'Mừng Cưới Nhà Trai',
      ownerName: 'TRAN MINH KHANG',
      bankId: 'VCB',
      bankName: 'Vietcombank',
      accountNumber: '1029384756',
      transferNote: 'Mung cuoi Minh Khang Thao Vy',
    },
    {
      id: 'bride-bank',
      ownerRole: 'Mừng Cưới Nhà Gái',
      ownerName: 'LE THAO VY',
      bankId: 'TCB',
      bankName: 'Techcombank',
      accountNumber: '19034567891011',
      transferNote: 'Mung cuoi Thao Vy Minh Khang',
    },
  ],

  quickWishSuggestions: [
    'Chúc hai bạn trăm năm hạnh phúc, sớm đón tin vui nhé!',
    'Chúc mừng ngày trọng đại của Minh Khang & Thảo Vy, mãi ngọt ngào như thuở ban đầu!',
    'Sắt son trọn đời, đồng lòng vượt mọi hành trình mới thật rực rỡ nhé!',
    'Chúc cô dâu chú rể luôn giữ nụ cười rạng rỡ như hôm nay!',
  ],

  initialWishes: [
    {
      id: 'seed-1',
      authorName: 'Gia Bảo & Minh Thư',
      relation: 'Bạn đại học',
      message:
        'Chúc đôi bạn trẻ trăm năm hạnh phúc! Hẹn gặp hai bạn tối 27/12 tại GEM Center để quẩy hết mình nhé.',
      createdAt: '2026-12-08T14:30:00+07:00',
    },
    {
      id: 'seed-2',
      authorName: 'Chị Hương (Team Design)',
      relation: 'Đồng nghiệp cô dâu',
      message:
        'Thiệp cưới chữ Hỉ đỏ sang xịn quá Vy ơi! Chúc em và Khang luôn bình an, yêu thương và đồng hành thật lâu.',
      createdAt: '2026-12-09T09:15:00+07:00',
    },
    {
      id: 'seed-3',
      authorName: 'Hoàng Nam',
      relation: 'Bạn thân chú rể',
      message:
        'Cuối cùng anh bạn kiến trúc sư cũng xây được ngôi nhà hạnh phúc cho riêng mình rồi. Mãi keo sơn nhé!',
      createdAt: '2026-12-09T16:40:00+07:00',
    },
  ],
};
