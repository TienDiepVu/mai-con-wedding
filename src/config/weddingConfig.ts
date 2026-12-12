import { WeddingConfig } from "../types/wedding";

/**
 * Tệp cấu hình trung tâm cho toàn bộ thiệp cưới.
 * Bạn chỉ cần chỉnh sửa thông tin, đường dẫn ảnh, nhạc và số tài khoản tại đây.
 */
export const weddingConfig: WeddingConfig = {
  // Đổi màu chủ đề nhanh tại đây: 'dusty-rose' | 'sage' | 'crimson' | 'emerald' | 'navy' | 'rose-garden'
  theme: "rose-garden",
  coupleHeadline: "Ngọc Hà & Hải Yến",
  weddingDateIso: "2027-01-17T11:30:00+07:00",
  weddingDateDisplay: "17 . 01 . 2027",
  lunarDateDisplay: "Ngày 10 tháng 12 năm Bính Ngọ",
  heroPhotoUrl: "/images/img-1-hero-hq.jpg",
  musicEnabled: false,
  musicUrl: "/music.mp3",
  musicTitle: "Em đồng ý — I Do",
  mapEmbedUrl:
    "https://www.google.com/maps?q=th%C3%B4n+H%E1%BB%93ng+Phong%2C+x%C3%A3+T%C3%A2n+Ti%E1%BA%BFn%2C+t%E1%BB%89nh+H%C6%B0ng+Y%C3%AAn&output=embed",

  groom: {
    fullName: "Nguyễn Ngọc Hà",
    shortName: "Ngọc Hà",
    role: "Út Nam",
    bio: "Chàng trai kinh tế thích cà phê sáng, yêu sự chỉn chu và luôn dành sự kiên nhẫn dịu dàng nhất cho cô gái của mình.",
    avatarUrl: "/images/groom-avatar-raised.jpg",
    parents: {
      father: "Ông Nguyễn Ngọc Huỳnh",
      mother: "Bà Phạm Thị Hường",
      address: "thôn An Khoái, xã Nguyễn Du, tỉnh Hưng Yên",
    },
  },

  bride: {
    fullName: "Bùi Thị Hải Yến",
    shortName: "Hải Yến",
    role: "Trưởng Nữ",
    bio: "Cô nàng y tế mê du lịch, thích những buổi chiều nắng nhẹ và tin rằng hạnh phúc đến từ những điều giản dị.",
    avatarUrl: "/images/bride-avatar-optimized.jpg?v=5",
    parents: {
      father: "Ông Bùi Công Trình",
      mother: "Bà Bùi Thị Hội",
      address: "thôn Hồng Phong, xã Tân Tiến, tỉnh Hưng Yên",
    },
  },

  loveStory: [
    {
      id: "first-met",
      date: "Tháng 10 . 2025",
      title: "Những Khoảnh Khắc Đầu Tiên",
      description:
        "Từ những cuộc trò chuyện giản dị, hai đứa mình dần trở nên gần gũi hơn. Những khoảnh khắc cùng nhau có mặt là nơi tình yêu bắt đầu.",
      imageUrl: "/images/story-1-optimized.jpg",
    },
    {
      id: "first-trip",
      date: "Tháng 04 . 2026",
      title: "Cùng Nhau Đi Khắp Nơi",
      description:
        "Mỗi chuyến đi là dịp để hiểu nhau hơn, lưu lại nụ cười và những kỷ niệm chỉ hai đứa mới nhớ. Cùng nhau đi, cùng nhau trưởng thành.",
      imageUrl: "/images/story-2-optimized.jpg",
    },
    {
      id: "proposal",
      date: "Tháng 10 . 2026",
      title: "Những Ngày Trở Thành Thói Quen",
      description:
        "Qua những ngày vui buồn, chúng mình càng tin rằng hạnh phúc không ồn ào mà nằm trong sự quan tâm, sẻ chia và luôn có nhau.",
      imageUrl: "/images/story-3-optimized.jpg",
    },
    {
      id: "wedding-day",
      date: "17 . 01 . 2027",
      title: "Về Chung Một Nhà",
      description:
        'Từ hôm nay, hai chữ "của anh" và "của em" chính thức hợp lại thành "của chúng mình" dưới sự chúc phúc của gia đình và bạn bè thân yêu.',
      imageUrl: "/images/story-4-optimized.jpg",
    },
  ],

  events: [
    {
      id: "vu-quy",
      title: "Lễ Vu Quy",
      subtitle: "Tư Gia Nhà Gái",
      time: "10:00",
      dateLabel: "Chủ Nhật, 17/01/2027",
      venueName: "Tư Gia Nhà Gái",
      address: "thôn Hồng Phong, xã Tân Tiến, tỉnh Hưng Yên",
      mapUrl: "https://www.google.com/maps?q=20.5968165,106.4206382",
      dressCode: ["#9D535E", "#FFFAF9", "#CFA859"],
    },
    {
      id: "thanh-hon",
      title: "Lễ Thành Hôn",
      subtitle: "Tư Gia Nhà Trai",
      time: "12:00",
      dateLabel: "Chủ Nhật, 17/01/2027",
      venueName: "Tư Gia Nhà Trai",
      address: "thôn An Khoái, xã Nguyễn Du, tỉnh Hưng Yên",
      mapUrl: "https://www.google.com/maps?q=20.6449813,106.3013985",
      dressCode: ["#9D535E", "#FFFAF9", "#2E1F22"],
    },
    {
      id: "tiec-cuoi",
      title: "Tiệc Báo Hỷ & Chung Vui",
      subtitle: "Đón Khách & Khai Tiệc",
      time: "7:00",
      dateLabel: "Chủ Nhật, 17/01/2027",
      venueName: "Tư gia Nhà Trai",
      address: "thôn An Khoái, xã Nguyễn Du, tỉnh Hưng Yên",
      mapUrl: "https://www.google.com/maps?q=20.6449813,106.3013985",
      dressCode: ["#9D535E", "#EEDCDF", "#552730"],
    },
  ],

  gallery: [
    {
      id: "g1",
      url: "/images/gallery-1.jpg",
      caption: "Khoảnh khắc ngọt ngào bên nhau",
      span: "normal",
    },
    {
      id: "g2",
      url: "/images/gallery-2.jpg",
      caption: "Nụ cười rạng rỡ trước ngày cưới",
      span: "normal",
    },
    {
      id: "g3",
      url: "/images/gallery-3.jpg",
      caption: "Cùng nhau trong sắc trắng và hoa tươi",
      span: "normal",
    },
    {
      id: "g4",
      url: "/images/gallery-4.jpg",
      caption: "Một khoảnh khắc dịu dàng bên nhau",
      span: "normal",
    },
    {
      id: "g5",
      url: "/images/gallery-5.jpg",
      caption: "Cùng nhau lưu giữ kỷ niệm ngày cưới",
      span: "normal",
    },
    {
      id: "g6",
      url: "/images/gallery-6.jpg",
      caption: "Nắm tay nhau trên hành trình mới",
      span: "normal",
    },
    {
      id: "g7",
      url: "/images/gallery-7.jpg",
      caption: "Sắc đỏ lãng mạn trong bộ ảnh cưới",
      span: "normal",
    },
    {
      id: "g8",
      url: "/images/gallery-8.jpg",
      caption: "Hạnh phúc trong không gian hoa đỏ",
      span: "normal",
    },
    {
      id: "g9",
      url: "/images/gallery-9.jpg",
      caption: "Khoảnh khắc bên nhau trước ngày chung đôi",
      span: "normal",
    },
  ],

  bankAccounts: [
    {
      id: "groom-bank",
      ownerRole: "Mừng Cưới Nhà Trai",
      ownerName: "NGUYEN NGOC HA",
      bankId: "VPB",
      bankName: "VPBank",
      accountNumber: "9999212001",
      transferNote: "Mung cuoi Ngoc Ha Hai Yen",
    },
    {
      id: "bride-bank",
      ownerRole: "Mừng Cưới Nhà Gái",
      ownerName: "BUI THI HAI YEN",
      bankId: "MB",
      bankName: "MBBank",
      accountNumber: "0328322005",
      transferNote: "Mung cuoi Hai Yen Ngoc Ha",
    },
  ],

  quickWishSuggestions: [
    "Chúc hai bạn trăm năm hạnh phúc, sớm đón tin vui nhé!",
    "Chúc mừng ngày trọng đại của Ngọc Hà & Hải Yến, mãi ngọt ngào như thuở ban đầu!",
    "Sắt son trọn đời, đồng lòng vượt mọi hành trình mới thật rực rỡ nhé!",
    "Chúc cô dâu chú rể luôn giữ nụ cười rạng rỡ như hôm nay!",
  ],

  initialWishes: [
    {
      id: "seed-1",
      authorName: "Gia Bảo & Minh Thư",
      relation: "Bạn đại học",
      message:
        "Chúc đôi bạn trẻ trăm năm hạnh phúc! Hẹn gặp hai bạn tối 27/12 tại GEM Center để quẩy hết mình nhé.",
      createdAt: "2026-12-08T14:30:00+07:00",
    },
    {
      id: "seed-2",
      authorName: "Chị Hương (Team Design)",
      relation: "Đồng nghiệp cô dâu",
      message:
        "Thiệp cưới chữ Hỉ đỏ sang xịn quá Vy ơi! Chúc em và Khang luôn bình an, yêu thương và đồng hành thật lâu.",
      createdAt: "2026-12-09T09:15:00+07:00",
    },
    {
      id: "seed-3",
      authorName: "Hoàng Nam",
      relation: "Bạn thân chú rể",
      message:
        "Cuối cùng anh bạn kiến trúc sư cũng xây được ngôi nhà hạnh phúc cho riêng mình rồi. Mãi keo sơn nhé!",
      createdAt: "2026-12-09T16:40:00+07:00",
    },
  ],
};
