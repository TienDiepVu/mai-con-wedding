interface DoubleHappinessIconProps {
  className?: string;
  variant?: 'plain' | 'seal' | 'medallion';
}

/**
 * Biểu tượng Song Hỉ (囍) dạng SVG vector hình học tối giản hiện đại,
 * đảm bảo hiển thị sắc nét và đồng nhất trên mọi thiết bị.
 */
export function DoubleHappinessIcon({
  className = 'w-12 h-12 text-primary-600',
  variant = 'plain',
}: DoubleHappinessIconProps) {
  const glyph = (
    <g fill="currentColor">
      {/* Trục dọc chính hai bên */}
      <rect x="26" y="10" width="6" height="40" rx="1" />
      <rect x="68" y="10" width="6" height="40" rx="1" />

      {/* Tầng Sĩ (士) trên trái & phải */}
      <rect x="13" y="16" width="32" height="5.5" rx="1" />
      <rect x="55" y="16" width="32" height="5.5" rx="1" />
      <rect x="17" y="25" width="24" height="5" rx="1" />
      <rect x="59" y="25" width="24" height="5" rx="1" />

      {/* Khẩu (口) tầng trên */}
      <path d="M17 34h24v12H17V34zm5 4.2v3.6h14v-3.6H22z" />
      <path d="M59 34h24v12H59V34zm5 4.2v3.6h14v-3.6H64z" />

      {/* Nhịp nối giữa đặc trưng của Song Hỉ */}
      <rect x="20" y="48" width="5" height="6" rx="0.8" />
      <rect x="34" y="48" width="5" height="6" rx="0.8" />
      <rect x="61" y="48" width="5" height="6" rx="0.8" />
      <rect x="75" y="48" width="5" height="6" rx="0.8" />

      {/* Thanh ngang nối liền đôi */}
      <rect x="10" y="53" width="80" height="5.5" rx="1" />
      <rect x="14" y="62.5" width="72" height="5" rx="1" />

      {/* Khẩu (口) tầng dưới */}
      <path d="M17 72h24v17H17V72zm5.2 4.8v7.4h13.6v-7.4H22.2z" />
      <path d="M59 72h24v17H59V72zm5.2 4.8v7.4h13.6v-7.4H64.2z" />
    </g>
  );

  if (variant === 'seal') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-label="Chữ Song Hỉ">
        <rect
          x="6"
          y="6"
          width="108"
          height="108"
          rx="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <rect
          x="13"
          y="13"
          width="94"
          height="94"
          rx="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.45"
        />
        <g transform="translate(10, 10)">{glyph}</g>
      </svg>
    );
  }

  if (variant === 'medallion') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-label="Huy hiệu Song Hỉ">
        <circle
          cx="60"
          cy="60"
          r="55"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle
          cx="60"
          cy="60"
          r="49"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.6"
        />
        <g transform="translate(20, 20) scale(0.8)">{glyph}</g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" className={className} aria-label="Chữ Song Hỉ">
      {glyph}
    </svg>
  );
}
