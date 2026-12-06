import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
  showText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', showText = true }) => {
  const dim = size === 'sm' ? 'w-8 h-8' : 'w-10 h-10';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <div className="flex items-center gap-3">
      <div className={`${dim} shrink-0 flex items-center justify-center`}>
        <img
          src="/build/assets/gadmicon.png"
          alt="Logo GADMICON"
          width={size === 'sm' ? 32 : 40}
          height={size === 'sm' ? 32 : 40}
          className="w-full h-full object-contain"
        />
      </div>
      {showText && (
        <span className={`${textSize} font-bold tracking-wider text-slate-900`}>
          GADMICON
        </span>
      )}
    </div>
  );
};

