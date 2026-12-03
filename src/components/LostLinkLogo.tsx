import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  variant?: 'color' | 'light' | 'dark';
}

export const LostLinkLogo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = false,
  variant = 'color',
}) => {
  const iconDimensions = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-12 h-12',
  }[size];

  const titleSize = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl sm:text-3xl',
  }[size];

  return (
    <div className="flex items-center gap-2.5">
      {/* Official Standalone Mark as per Brand Guide */}
      <svg
        viewBox="0 0 100 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
      >
        {/* Left Figure: Person Who Lost It (Red #E53935) */}
        <circle cx="24" cy="22" r="10" fill={variant === 'light' ? '#FFFFFF' : '#E53935'} />
        <path
          d="M10 60C10 42 22 36 34 38C30 46 30 54 32 62C24 64 10 68 10 60Z"
          fill={variant === 'light' ? '#FFFFFF' : '#E53935'}
        />

        {/* Right Figure: Person Who Found It (Green #43A047) */}
        <circle cx="76" cy="22" r="10" fill={variant === 'light' ? '#FFFFFF' : '#43A047'} />
        <path
          d="M90 60C90 42 78 36 66 38C70 46 70 54 68 62C76 64 90 68 90 60Z"
          fill={variant === 'light' ? '#FFFFFF' : '#43A047'}
        />

        {/* Center: Handled Belonging/Bag */}
        <path
          d="M42 32C42 28 45 25 50 25C55 25 58 28 58 32V35H42V32Z"
          stroke={variant === 'dark' ? '#0F172A' : '#F8FAFC'}
          strokeWidth="3.5"
          fill="none"
        />
        <path
          d="M36 35H64C66.5 35 68 37 67.5 39.5L64 62C63.5 64 61.5 66 59 66H41C38.5 66 36.5 64 36 62L32.5 39.5C32 37 33.5 35 36 35Z"
          fill={variant === 'dark' ? '#0F172A' : '#E2E8F0'}
        />

        {/* Bottom Connection Link: Trusted Blue Link */}
        <g stroke={variant === 'light' ? '#93C5FD' : '#3B82F6'} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Left loop of the chain link */}
          <rect x="28" y="70" width="22" height="13" rx="6.5" />
          {/* Right loop of the chain link */}
          <rect x="48" y="70" width="22" height="13" rx="6.5" />
        </g>
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col">
        <span
          className={`font-extrabold tracking-tight leading-none ${titleSize} ${
            variant === 'dark' ? 'text-slate-900' : 'text-slate-100'
          }`}
        >
          LOST<span className="text-blue-400">LINK</span>
        </span>
        {showTagline && (
          <span
            className={`text-[11px] font-medium leading-tight mt-1 text-slate-400`}
          >
            Connecting the people behind lost &amp; found belongings.
          </span>
        )}
      </div>
    </div>
  );
};
