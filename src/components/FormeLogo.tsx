import React from 'react';

interface FormeLogoProps {
  className?: string;
  showTagline?: boolean;
}

export const FormeLogo: React.FC<FormeLogoProps> = ({
  className = '',
  showTagline = false,
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0B0B0B]">
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5"
          fill="none"
          aria-hidden="true"
        >
          <path d="M7 6H25V11H13V14.5H22V19.5H13V26H7V6Z" fill="#C6F135" />
          <rect x="21" y="21" width="5" height="5" fill="#F5F5F0" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-[0.18em] text-[#F5F5F0] uppercase">
          FORME<span className="text-[#C6F135]">.</span>
        </span>
        <span className="text-[10px] font-medium tracking-[0.28em] text-[#929292] uppercase">
          {showTagline ? 'FITNESS STUDIO' : 'FITNESS'}
        </span>
      </div>
    </div>
  );
};
