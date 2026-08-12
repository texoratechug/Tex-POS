import React from 'react';

const TEXPOS_LOGO = '/assets/texpos-logo.svg';

interface BrandHeaderProps {
  title: string;
  subtitle?: string;
  compact?: boolean;
  actions?: React.ReactNode;
  className?: string;
}

export const BrandHeader: React.FC<BrandHeaderProps> = ({ title, subtitle, compact = false, actions, className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`.trim()}>
      <img
        alt="TEXPOS logo"
        src={TEXPOS_LOGO}
        className={compact ? 'h-10 w-auto shrink-0' : 'h-12 w-auto shrink-0'}
      />
      <div className="min-w-0">
        <p className="font-label-md text-label-md uppercase tracking-[0.28em] text-on-surface-variant">
          TEXPOS
        </p>
        <h1 className={`font-black text-primary tracking-tight ${compact ? 'font-headline-md text-headline-md' : 'font-headline-lg text-headline-lg'}`}>
          {title}
        </h1>
        {subtitle ? <p className="font-label-md text-label-md text-on-surface-variant">{subtitle}</p> : null}
      </div>
      {actions ? <div className="ml-auto flex items-center gap-2 flex-wrap">{actions}</div> : null}
    </div>
  );
};
