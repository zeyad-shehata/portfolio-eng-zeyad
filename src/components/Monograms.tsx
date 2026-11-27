import React from 'react';

interface MarkProps {
  className?: string;
}

/** Distinctive geometric ZS monogram for ENG. ZEYAD */
export const ZSMonogram: React.FC<MarkProps> = ({ className = 'w-9 h-9' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="100" height="100" rx="22" fill="#0B0E17" />
    <rect x="2" y="2" width="96" height="96" rx="20" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="2.5" />
    <path
      d="M18 28H50L22 72H50"
      stroke="#F4F6FA"
      strokeWidth="7.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    <path
      d="M82 32C82 28 76 26 69 26C61 26 56 30 56 36C56 42 62 45 70 47C78 49 84 53 84 60C84 68 77 73 68 73C60 73 55 70 53 66"
      stroke="#38BDF8"
      strokeWidth="7.5"
      strokeLinecap="round"
    />
    <circle cx="82" cy="24" r="3.5" fill="#E5B869" />
  </svg>
);

/** Authentic NOVAIR N monogram preserved from NOVAIR brand assets */
export const NovairMonogram: React.FC<MarkProps & { variant?: 'badge' | 'lime' }> = ({
  className = 'w-9 h-9',
  variant = 'badge',
}) => {
  if (variant === 'lime') {
    return (
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect x="16" y="16" width="15" height="68" rx="3" fill="#C8F135" />
        <path d="M16 16H31L84 84H69L16 16Z" fill="#C8F135" />
        <rect x="69" y="16" width="15" height="68" rx="3" fill="#C8F135" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="100" height="100" rx="22" fill="#191B1F" />
      <rect x="20" y="20" width="13" height="60" rx="3" fill="#F7F7F5" />
      <path d="M20 20H33L80 80H67L20 20Z" fill="#B0697A" />
      <rect x="67" y="20" width="13" height="60" rx="3" fill="#F7F7F5" />
    </svg>
  );
};
