import { WeddingConfig } from '../types/wedding';

/**
 * Tệp cấu hình trung tâm cho toàn bộ thiệp cưới.
 * Bạn chỉ cần chỉnh sửa thông tin, đường dẫn ảnh, nhạc và số tài khoản tại đây.
 */
export const weddingConfig: WeddingConfig = {
  // Đổi màu chủ đề nhanh tại đây: 'dusty-rose' | 'sage' | 'crimson' | 'emerald' | 'navy' | 'rose-garden'
  theme: 'rose-garden',
  coupleHeadline: 'Ngọc Hà & Hải Yến',
  weddingDateIso: '2027-01-17T11:30:00+07:00',
  weddingDateDisplay: '17 . 01 . 2027',
  lunarDateDisplay: 'Ngày 10 tháng 12 năm Bính Ngọ',
  heroPhotoUrl:
    '/images/img-1-hero-hq.jpg',
  musicEnabled: false,
  musicUrl: '/music.mp3',
  musicTitle: 'Em đồng ý — I Do',
  mapEmbedUrl:
    'https://www.google.com/maps?q=th%C3%B4n+H%E1%BB%93ng+Phong%2C+x%C3%A3+T%C3%A2n+Ti%E1%BA%BFn%2C+t%E1%BB%89nh+H%C6%B0ng+Y%C3%AAn&output=embed',

  groom: {
    fullName: 'Nguyễn Ngọc Hà',
    shortName: 'Ngọc Hà',
    role: 'Út Nam',
    bio: 'Chàng kiến trúc sư thích cà phê sáng, yêu sự chỉn chu và luôn dành sự kiên nhẫn dịu dàng nhất cho cô gái của mình.',
    avatarUrl:
      '/images/groom-avatar-raised.jpg',
    parents: {
      father: 'Ông Nguyễn Ngọc Huỳnh',
      mother: 'Bà Phạm Thị Hường',
      address: 'thôn An Khoái, xã Nguyễn Du, tỉnh Hưng Yên',
    },
  },

  bride: {
    fullName: 'Bùi Thị Hải Yến',
    shortName: 'Hải Yến',
    role: 'Trưởng Nữ',
    bio: 'Cô nàng thiết kế nội thất mê du lịch, thích những buổi chiều nắng nhẹ và tin rằng hạnh phúc đến từ những điều giản dị.',
    avatarUrl:
      '/images/bride-avatar-optimized.jpg?v=5',
    parents: {
      father: 'Ông Bùi Công Trình',
      mother: 'Bà Bùi Thị Hội',
      address: 'thôn Hồng Phong, xã Tân Tiến, tỉnh Hưng Yên',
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
      time: '10:00',
      dateLabel: 'Chủ Nhật, 17/01/2027',
      venueName: 'Tư Gia Nhà Gái',
      address: 'thôn Hồng Phong, xã Tân Tiến, tỉnh Hưng Yên',
      mapUrl: 'https://maps.google.com/?q=th%C3%B4n+H%E1%BB%93ng+Phong%2C+x%C3%A3+T%C3%A2n+Ti%E1%BA%BFn%2C+t%E1%BB%89nh+H%C6%B0ng+Y%C3%AAn',
      dressCode: ['#9D535E', '#FFFAF9', '#CFA859'],
    },
    {
      id: 'thanh-hon',
      title: 'Lễ Thành Hôn',
      subtitle: 'Tư Gia Nhà Trai',
      time: '12:00',
      dateLabel: 'Chủ Nhật, 17/01/2027',
      venueName: 'Tư Gia Nhà Trai',
      address: 'thôn An Khoái, xã Nguyễn Du, tỉnh Hưng Yên',
      mapUrl: 'https://maps.google.com/?q=th%C3%B4n+An+Kho%C3%A1i%2C+x%C3%A3+Nguy%E1%BB%85n+Du%2C+t%E1%BB%89nh+H%C6%B0ng+Y%C3%AAn',
      dressCode: ['#9D535E', '#FFFAF9', '#2E1F22'],
    },
    {
      id: 'tiec-cuoi',
      title: 'Tiệc Báo Hỷ & Chung Vui',
      subtitle: 'Đón Khách & Khai Tiệc',
      time: '18:00 — 21:30',
      dateLabel: 'Chủ Nhật, 27/12/2026',
      venueName: 'GEM Center — Sảnh Saltus',
      address: 'thôn An Khoái, xã Nguyễn Du, tỉnh Hưng Yên',
      mapUrl: 'https://maps.google.com/?q=GEM+Center+8+Nguyen+Binh+Khiem+Quan+1+HCMC',
      dressCode: ['#9D535E', '#EEDCDF', '#552730'],
    },
  ],

  gallery: [
    {
      id: 'g1',
      url: '/images/gallery-1.jpg',
      caption: 'Khoảnh khắc ngọt ngào bên nhau',
      span: 'normal',
    },
    {
      id: 'g2',
      url: '/images/gallery-2.jpg',
      caption: 'Nụ cười rạng rỡ trước ngày cưới',
      span: 'normal',
    },
    {
      id: 'g3',
      url: '/images/gallery-3.jpg',
      caption: 'Cùng nhau trong sắc trắng và hoa tươi',
      span: 'normal',
    },
    {
      id: 'g4',
      url: '/images/gallery-4.jpg',
      caption: 'Một khoảnh khắc dịu dàng bên nhau',
      span: 'normal',
    },
    {
      id: 'g5',
      url: '/images/gallery-5.jpg',
      caption: 'Cùng nhau lưu giữ kỷ niệm ngày cưới',
      span: 'normal',
    },
    {
      id: 'g6',
      url: '/images/gallery-6.jpg',
      caption: 'Nắm tay nhau trên hành trình mới',
      span: 'normal',
    },
    {
      id: 'g7',
      url: '/images/gallery-7.jpg',
      caption: 'Sắc đỏ lãng mạn trong bộ ảnh cưới',
      span: 'normal',
    },
    {
      id: 'g8',
      url: '/images/gallery-8.jpg',
      caption: 'Hạnh phúc trong không gian hoa đỏ',
      span: 'normal',
    },
    {
      id: 'g9',
      url: '/images/gallery-9.jpg',
      caption: 'Khoảnh khắc bên nhau trước ngày chung đôi',
      span: 'normal',
    },
  ],

  bankAccounts: [
    {
      id: 'groom-bank',
      ownerRole: 'Mừng Cưới Nhà Trai',
      ownerName: 'NGUYEN NGOC HA',
      bankId: 'VPB',
      bankName: 'VPBank',
      accountNumber: '9999212001',
      transferNote: 'Mung cuoi Ngoc Ha Hai Yen',
    },
    {
      id: 'bride-bank',
      ownerRole: 'Mừng Cưới Nhà Gái',
      ownerName: 'BUI THI HAI YEN',
      bankId: 'MB',
      bankName: 'MBBank',
      accountNumber: '0328322005',
      transferNote: 'Mung cuoi Hai Yen Ngoc Ha',
    },
  ],

  quickWishSuggestions: [
    'Chúc hai bạn trăm năm hạnh phúc, sớm đón tin vui nhé!',
    'Chúc mừng ngày trọng đại của Ngọc Hà & Hải Yến, mãi ngọt ngào như thuở ban đầu!',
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
