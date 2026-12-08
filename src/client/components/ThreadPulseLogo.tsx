import { useState } from 'react';

type ThreadPulseLogoProps = {
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  title?: string;
};

const SIZE_MAP = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-16 h-16',
};

export const ThreadPulseLogo = ({
  size = 'sm',
  onClick,
  title = 'ThreadPulse',
}: ThreadPulseLogoProps) => {
  const [pulsing, setPulsing] = useState(false);

  const handleTrigger = () => {
    setPulsing(true);
    setTimeout(() => setPulsing(false), 600);
    onClick?.();
  };

  return (
    <button
      type="button"
      onClick={handleTrigger}
      title={title}
      aria-label={title}
      className={`group relative inline-flex items-center justify-center ${SIZE_MAP[size]} rounded-xl cursor-pointer focus:outline-none transition-transform duration-200 hover:scale-105 active:scale-95`}
    >
      {/* Interactive outer pulse ring */}
      <span
        className={`absolute inset-0 rounded-xl bg-[#e85d2f]/35 transition-all duration-500 pointer-events-none ${
          pulsing
            ? 'scale-125 opacity-0'
            : 'scale-100 opacity-0 group-hover:scale-110 group-hover:opacity-60'
        }`}
      />
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-md"
      >
        <defs>
          <linearGradient
            id="tp-bg-grad"
            x1="0"
            y1="0"
            x2="64"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E85D2F" />
            <stop offset="100%" stopColor="#C4441D" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#tp-bg-grad)" />
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="13"
          stroke="#F5EFE6"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />
        <circle
          cx="32"
          cy="32"
          r="20"
          stroke="#F5EFE6"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className="origin-center transition-transform duration-700 group-hover:rotate-45"
        />
        <path
          d="M12 33H20.5L25.5 20L31.5 44L37 25.5L41 33H52"
          stroke="#F5EFE6"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-all duration-300 ${
            pulsing ? 'stroke-[#FFE4C4]' : 'group-hover:stroke-white'
          }`}
        />
        <circle
          cx="48"
          cy="17"
          r="4.2"
          fill="#DDA13B"
          className="transition-transform duration-300 origin-[48px_17px] group-hover:scale-125"
        />
      </svg>
    </button>
  );
};
