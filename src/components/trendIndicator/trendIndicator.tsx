'use client';

import classnames from 'classnames';

interface TrendIndicatorProps {
  value: number;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const TrendIndicator = ({ value, showIcon = true, size = 'md' }: TrendIndicatorProps) => {
  const isPositive = value >= 0;

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <span
      className={classnames(
        'inline-flex items-center gap-1 font-medium',
        sizeClasses[size],
        isPositive ? 'text-emerald-400' : 'text-red-400',
      )}
    >
      {showIcon && (
        <svg
          className={classnames('w-3.5 h-3.5', !isPositive && 'rotate-180')}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M10 17a.75.75 0 01-.75-.75V5.612L5.29 9.77a.75.75 0 01-1.08-1.04l5.25-5.5a.75.75 0 011.08 0l5.25 5.5a.75.75 0 11-1.08 1.04l-3.96-4.158V16.25A.75.75 0 0110 17z"
            clipRule="evenodd"
          />
        </svg>
      )}
      {isPositive ? '+' : ''}{value.toFixed(2)}%
    </span>
  );
};
