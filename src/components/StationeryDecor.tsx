import React, { useEffect, useRef } from 'react';

export function PinkPencilIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 46 360"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="pencilBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F5B8D2" />
          <stop offset="38%" stopColor="#FCE0EC" />
          <stop offset="72%" stopColor="#E88BB5" />
          <stop offset="100%" stopColor="#C96492" />
        </linearGradient>
        <linearGradient id="goldFerrule" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#B88E52" />
          <stop offset="42%" stopColor="#F2DCB1" />
          <stop offset="75%" stopColor="#D4AF77" />
          <stop offset="100%" stopColor="#9A723A" />
        </linearGradient>
        <linearGradient id="woodTip" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E6C59E" />
          <stop offset="50%" stopColor="#F6DFC2" />
          <stop offset="100%" stopColor="#C89F73" />
        </linearGradient>
      </defs>
      {/* Drop shadow */}
      <ellipse cx="26" cy="184" rx="14" ry="166" fill="rgba(85,45,65,0.16)" />
      {/* Eraser */}
      <rect x="11" y="10" width="24" height="26" rx="7" fill="#F29BBF" stroke="#D1749C" strokeWidth="1" />
      <rect x="14" y="13" width="6" height="20" rx="3" fill="rgba(255,255,255,0.35)" />
      {/* Gold ferrule */}
      <rect x="10" y="34" width="26" height="22" rx="2" fill="url(#goldFerrule)" />
      <line x1="10" y1="40" x2="36" y2="40" stroke="#9A723A" strokeWidth="1" opacity="0.6" />
      <line x1="10" y1="45" x2="36" y2="45" stroke="#FFF4DB" strokeWidth="1" opacity="0.7" />
      <line x1="10" y1="50" x2="36" y2="50" stroke="#9A723A" strokeWidth="1" opacity="0.6" />
      {/* Hexagonal pencil body */}
      <rect x="10" y="56" width="26" height="242" fill="url(#pencilBody)" />
      <line x1="18" y1="56" x2="18" y2="298" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
      <line x1="28" y1="56" x2="28" y2="298" stroke="rgba(166,70,115,0.28)" strokeWidth="1.2" />
      {/* Gold foil stamp */}
      <text
        x="23"
        y="185"
        textAnchor="middle"
        fill="#9C7338"
        fontSize="8.5"
        fontFamily="DM Sans, sans-serif"
        fontWeight="700"
        letterSpacing="1.6"
        transform="rotate(-90 23 185)"
      >
        PROMPT COUTURE · HB
      </text>
      {/* Sharpened wood collar */}
      <polygon points="10,298 36,298 23,344" fill="url(#woodTip)" />
      {/* Graphite tip */}
      <polygon points="19,330 27,330 23,345" fill="#4B474E" />
    </svg>
  );
}

export function GoldPaperClip({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 96" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="clipGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5E2B8" />
          <stop offset="45%" stopColor="#D4AF77" />
          <stop offset="100%" stopColor="#9A7139" />
        </linearGradient>
      </defs>
      <path
        d="M14 26 V68 C14 78 30 78 30 68 V20 C30 8 10 8 10 20 V74 C10 87 34 87 34 74 V28"
        stroke="rgba(75,45,35,0.22)"
        strokeWidth="4.2"
        strokeLinecap="round"
        transform="translate(2, 2)"
      />
      <path
        d="M14 26 V68 C14 78 30 78 30 68 V20 C30 8 10 8 10 20 V74 C10 87 34 87 34 74 V28"
        stroke="url(#clipGold)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SatinRibbonBookmark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 110" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="satinPink" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D85B91" />
          <stop offset="35%" stopColor="#F4A5C7" />
          <stop offset="65%" stopColor="#E88BB5" />
          <stop offset="100%" stopColor="#BC4579" />
        </linearGradient>
      </defs>
      <path d="M5 0 H33 V104 L19 88 L5 104 Z" fill="rgba(85,35,58,0.18)" transform="translate(2, 3)" />
      <path d="M4 0 H32 V102 L18 86 L4 102 Z" fill="url(#satinPink)" />
      <line x1="9" y1="0" x2="9" y2="95" stroke="rgba(255,255,255,0.32)" strokeWidth="1" />
    </svg>
  );
}

interface AutoTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  value: string;
}

export function AutoTextarea({ value, className = '', ...rest }: AutoTextareaProps) {
  const ref = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(el.scrollHeight, 76)}px`;
  }, [value]);

  return (
    <textarea
      ref={ref}
      value={value}
      rows={3}
      className={`w-full resize-none overflow-hidden rounded-md border border-[#E8C5D6] bg-[#FFFDF8] px-3.5 py-2.5 text-[15px] leading-relaxed text-[#3D3840] placeholder:text-[#A3969D] focus:border-[#D85B91] focus:outline-none focus:ring-2 focus:ring-[#F8C8DC]/60 ${className}`}
      {...rest}
    />
  );
}
